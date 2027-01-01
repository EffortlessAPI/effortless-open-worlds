# 📘 Effortless Open Worlds, with a rulebook underneath — Dokümantasyon

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Kural kitabından üretilmiş bildirimsel iş kuralları. Aşağıdaki her ifade
> iş bağlamındaki bir doğruyu dile getirir; ne bir prosedürdür ne de bir buyruk.
> Kural kitabındaki formüller tek doğruluk kaynağıdır;
> bu belge onların yalın dildeki okunuşudur.

## 1 İş Terimleri Sözlüğü

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Öncelik sırasına göre belirlenir: “label” alanı boş ise “individual ID”; diğer tüm durumlarda “label” alanı. | _The individual's label, or its id when it has none._ |
| Label | Tanımlı bir öznitelik. | _Its rdfs:label._ |
| Is Stated Bandstand | Tanımlı bir öznitelik. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Tanımlı bir öznitelik. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | Tanımlı bir öznitelik. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | Tanımlı bir öznitelik. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | Tanımlı bir öznitelik. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | Tanımlı bir öznitelik. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Tanımlı bir öznitelik. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Tanımlı bir öznitelik. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Tanımlı bir öznitelik. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Tanımlı bir öznitelik. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | Tanımlı bir öznitelik. | _hasFavoriteColor._ |
| Has Grade Level | Tanımlı bir öznitelik. | _hasGradeLevel._ |
| Has Role | Tanımlı bir öznitelik. | _hasRole._ |
| House Number | Tanımlı bir öznitelik. | _houseNumber._ |
| Is Juggler | Tanımlı bir öznitelik. | _isJuggler._ |
| On Street | Tanımlı bir öznitelik. | _onStreet._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Doğru olma koşulu: “bandstand class is in” bayrağı etkin ve “stated bandstand” bayrağı etkin. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve “attends as object count” alanı 0 değerinden büyük. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class School is part of the ontology._ |
| Is School | Doğru olma koşulu: “school class is in” bayrağı etkin ve (“stated school” bayrağı etkin veya “school by domain” bayrağı etkin). | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve (“attends as subject count” alanı 0 değerinden büyük, “has grade level” alanı boş değil veya “has role” alanı boş değil). | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class Student is part of the ontology._ |
| Is Student | Doğru olma koşulu: “student class is in” bayrağı etkin ve (“stated student” bayrağı etkin veya “student by domain” bayrağı etkin). | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | “reasoning” alanı üzerinden bağlı kayıttan alınır. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “subject is student” olarak işaretli olan “attends links” kayıtlarının sayısı. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Doğru olma koşulu: “big school class is in” bayrağı etkin ve “school” bayrağı etkin ve “big school count” alanı en az “big school min size” alanı değerinde. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “object is big school” olarak işaretli olan “attends links” kayıtlarının sayısı. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Doğru olma koşulu: “big school student class is in” bayrağı etkin ve “big school student count” alanı 0 değerinden büyük. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve “school” bayrağı etkin. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class Building is part of the ontology._ |
| Is Building | Doğru olma koşulu: “building class is in” bayrağı etkin ve (“stated building” bayrağı etkin veya “building by subclass” bayrağı etkin). | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | Doğru olma koşulu: “child at home class is in” bayrağı etkin ve “stated child at home” bayrağı etkin. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve “child at home itself” bayrağı etkin. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | “reasoning” alanı üzerinden bağlı kayıt “no home stated class is in” sahibi ise doğru. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | Doğru olma koşulu: “no home stated class is in” bayrağı etkin ve (“stated has no home stated” bayrağı etkin veya “has no home stated by subclass” bayrağı etkin). | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | “individual” kaydıyla ilişkili, “home holds” sahibi olan “has home links” kayıtlarının sayısı. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | “individual” kaydıyla ilişkili, “ancestor of holds” olan “is ancestor of links” kayıtlarının sayısı. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | “individual” kaydıyla ilişkili, “friend of holds” olan “is friend of links” kayıtlarının sayısı. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | “individual” kaydıyla ilişkili, “parent of holds” olan “is parent of links” kayıtlarının sayısı. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | “individual” kaydıyla ilişkili, “sibling of holds” olan “is sibling of links” kayıtlarının sayısı. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | “individual” kaydıyla ilişkili, “spouse of holds” olan “is spouse of links” kayıtlarının sayısı. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | “individual” kaydıyla ilişkili, “ancestor of holds” olan “is ancestor of links” kayıtlarının sayısı. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | “individual” kaydıyla ilişkili, “friend of holds” olan “is friend of links” kayıtlarının sayısı. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | “individual” kaydıyla ilişkili, “parent of holds” olan “is parent of links” kayıtlarının sayısı. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve (“has home as subject count” alanı 0 değerinden büyük; “is ancestor of as subject count” alanı 0 değerinden büyük; “is friend of as subject count” alanı 0 değerinden büyük; “is parent of as subject count” alanı 0 değerinden büyük; “is sibling of as subject count” alanı 0 değerinden büyük; “is spouse of as subject count” alanı 0 değerinden büyük; “is ancestor of as object count” alanı 0 değerinden büyük; “is friend of as object count” alanı 0 değerinden büyük; “is parent of as object count” alanı 0 değerinden büyük; “has favorite color” alanı boş değil veya “is juggler” alanı, ardından boş metin boş değil). | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve “child at home itself” bayrağı etkin. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | Doğru olma koşulu: “not a parent class is in” bayrağı etkin ve “not a parent by subclass” bayrağı etkin. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | Doğru olma koşulu: “subclass is on” bayrağı etkin ve (“has no home stated itself” bayrağı etkin, “not a parent itself” bayrağı etkin veya “student” bayrağı etkin). | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class Person is part of the ontology._ |
| Is Person | Doğru olma koşulu: “person class is in” bayrağı etkin ve (“stated person” bayrağı etkin, “person by domain” bayrağı etkin veya “person by subclass” bayrağı etkin). | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | “individual” kaydıyla ilişkili, “home holds” sahibi olan “has home links” kayıtlarının sayısı. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | Doğru olma koşulu: “person” bayrağı etkin ve “has no home stated count” alanı 0 değerine eşit. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | Doğru olma koşulu: “no home stated class is in” bayrağı etkin ve (“has no home stated itself” bayrağı etkin veya “has no home stated by definition” bayrağı etkin). | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | “individual” kaydıyla ilişkili, “parent of holds” olan “is parent of links” kayıtlarının sayısı. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | Doğru olma koşulu: “person” bayrağı etkin ve “not a parent count” alanı 0 değerine eşit. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | Doğru olma koşulu: “not a parent class is in” bayrağı etkin ve (“not a parent itself” bayrağı etkin veya “not a parent by definition” bayrağı etkin). | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | Doğru olma koşulu: “has no home stated” bayrağı etkin ve “not a parent” bayrağı etkin. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | Doğru olma koşulu: “child at home class is in” bayrağı etkin ve (“child at home itself” bayrağı etkin veya “child at home by definition” bayrağı etkin). | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Doğru olma koşulu: “empty building class is in” bayrağı etkin ve “building” bayrağı etkin ve “empty building count” alanı 0 değerine eşit. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | “individual” kaydıyla ilişkili, “home holds” sahibi olan “has home links” kayıtlarının sayısı. | _How many hasHome facts hold with this individual as their object._ |
| Keeps House At As Object Count | “individual” kaydıyla ilişkili, “keeps house at holds” koşulunu sağlayan “keeps house at links” kayıtlarının sayısı. | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | “individual” kaydıyla ilişkili, “lives at holds” koşulunu sağlayan “lives at links” kayıtlarının sayısı. | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | “individual” kaydıyla ilişkili, “parent home holds” olarak işaretli olan “parent home links” kayıtlarının sayısı. | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | “individual” kaydıyla ilişkili, “spouse home holds” olarak işaretli olan “spouse home links” kayıtlarının sayısı. | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | Doğru olma koşulu: “domain range is on” bayrağı etkin ve (“has home as object count” alanı 0 değerinden büyük, “keeps house at as object count” alanı 0 değerinden büyük, “lives at as object count” alanı 0 değerinden büyük, “parent home as object count” alanı 0 değerinden büyük, “spouse home as object count” alanı 0 değerinden büyük, “house number” alanı boş değil veya “on street” alanı boş değil). | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class House is part of the ontology._ |
| Is House | Doğru olma koşulu: “house class is in” bayrağı etkin ve (“stated house” bayrağı etkin veya “house by domain” bayrağı etkin). | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | Doğru olma koşulu: “juggles class is in” bayrağı etkin ve “is juggler” alanı, ardından boş metin boş değil ve “is juggler” alanı doğru değerine eşit. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Doğru olma koşulu: “teacher class is in” bayrağı etkin ve “stated teacher” bayrağı etkin. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Doğru olma koşulu: “bandstand” bayrağı etkin ve “stated bandstand” bayrağı etkin değil. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Doğru olma koşulu: “building” bayrağı etkin ve “stated building” bayrağı etkin değil. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | Doğru olma koşulu: “child at home” bayrağı etkin ve “stated child at home” bayrağı etkin değil. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | Doğru olma koşulu: “has no home stated” bayrağı etkin ve “stated has no home stated” bayrağı etkin değil. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | Doğru olma koşulu: “house” bayrağı etkin ve “stated house” bayrağı etkin değil. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | Doğru olma koşulu: “person” bayrağı etkin ve “stated person” bayrağı etkin değil. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Doğru olma koşulu: “school” bayrağı etkin ve “stated school” bayrağı etkin değil. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Doğru olma koşulu: “student” bayrağı etkin ve “stated student” bayrağı etkin değil. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Doğru olma koşulu: “teacher” bayrağı etkin ve “stated teacher” bayrağı etkin değil. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | Doğru olma koşulu: “disjoint is on” bayrağı etkin, “house” bayrağı etkin ve “person” bayrağı etkin. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | Doğru olma koşulu: “stated bandstand” bayrağı etkin ve “bandstand class is in” bayrağı etkin. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Doğru olma koşulu: “stated building” bayrağı etkin ve “building class is in” bayrağı etkin. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | Doğru olma koşulu: “stated child at home” bayrağı etkin ve “child at home class is in” bayrağı etkin. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | Doğru olma koşulu: “stated has no home stated” bayrağı etkin ve “no home stated class is in” bayrağı etkin. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | Doğru olma koşulu: “stated house” bayrağı etkin ve “house class is in” bayrağı etkin. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | Doğru olma koşulu: “stated person” bayrağı etkin ve “person class is in” bayrağı etkin. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Doğru olma koşulu: “stated school” bayrağı etkin ve “school class is in” bayrağı etkin. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Doğru olma koşulu: “stated student” bayrağı etkin ve “student class is in” bayrağı etkin. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Doğru olma koşulu: “stated teacher” bayrağı etkin ve “teacher class is in” bayrağı etkin. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Hesaplanan değer: (“bandstand concluded” bayrağı etkin, “big school” bayrağı etkin, “big school student” bayrağı etkin, “building concluded” bayrağı etkin, “child at home concluded” bayrağı etkin, “empty building” bayrağı etkin, “has no home stated concluded” bayrağı etkin, “house concluded” bayrağı etkin, “juggles” bayrağı etkin, “not a parent” bayrağı etkin, “person concluded” bayrağı etkin, “school concluded” bayrağı etkin, “student concluded” bayrağı etkin ve “teacher concluded” bayrağı etkin) koşullarından sağlananların sayısı. | _How many conclusions are counted on this row._ |
| Contradiction Count | Öncelik sırasına göre belirlenir: “house and person” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many contradictions this row shows._ |
| Stated Count | Hesaplanan değer: (“stated bandstand and in” bayrağı etkin; “stated building and in” bayrağı etkin; “stated child at home and in” bayrağı etkin; “stated has no home stated and in” bayrağı etkin; “stated house and in” bayrağı etkin; “stated person and in” bayrağı etkin; “stated school and in” bayrağı etkin; “stated student and in” bayrağı etkin; “stated teacher and in” bayrağı etkin; “has favorite color” alanı boş değil; “has grade level” alanı boş değil; “has role” alanı boş değil; “house number” alanı boş değil; “is juggler” alanı, ardından boş metin boş değil ve “on street” alanı boş değil) koşullarından sağlananların sayısı. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is parent of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Is Stated As Inverse | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | “reasoning” alanı üzerinden bağlı kayıt “child of is in” ise doğru. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | “reasoning” alanı üzerinden bağlı kayıt “parent of is in” ise doğru. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Doğru olma koşulu: (“stated” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin). | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Doğru olma koşulu: (“stated” bayrağı etkin ve “parent of is in” bayrağı etkin) veya (“stated as inverse” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil). | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğru. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Doğru olma koşulu: (“stated” bayrağı etkin, “ancestor of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin, “ancestor of is in” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil). | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Doğru olma koşulu: “child of holds reversed” bayrağı etkin ve “stated as inverse” bayrağı etkin değil. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Doğru olma koşulu: “parent of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | “is parent of links” kaydıyla ilişkili “is spouse of links” kayıtlarının sayısı. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Doğru olma koşulu: “disjoint is on” bayrağı etkin, “parent of holds” bayrağı etkin ve “is parent of meets is spouse of count” alanı 0 değerinden büyük. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Doğru olma koşulu: “stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “parent of is in” bayrağı etkin. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Hesaplanan değer: (“child of is concluded reversed” bayrağı etkin ve “parent of is concluded” bayrağı etkin) koşullarından sağlananların sayısı. | _How many conclusions are counted on this row._ |
| Contradiction Count | Öncelik sırasına göre belirlenir: “parent of clashes is spouse of” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many contradictions this row shows._ |
| Stated Count | Hesaplanan değer: (“child of is stated and in” bayrağı etkin ve “parent of is stated and in” bayrağı etkin) koşullarından sağlananların sayısı. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is friend of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | “reasoning” alanı üzerinden bağlı kayıt “friend of is in” ise doğru. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “friend of is in” bayrağı etkin. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “friend of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | “is friend of links” kaydıyla ilişkili “is friend of links” kayıtlarının sayısı. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Doğru olma koşulu: “friend of stated here” bayrağı etkin veya “is friend of from is friend of links reversed count” alanı 0 değerinden büyük. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Doğru olma koşulu: “friend of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “friend of is in” bayrağı etkin. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “friend of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “friend of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ has home ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | “reasoning” alanı üzerinden bağlı kayıt “home is in” sahibi ise doğru. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “home is in” bayrağı etkin. | _TRUE when this row states hasHome from Subject to Object._ |
| Keeps House At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Doğru olma koşulu: “stated” bayrağı etkin, “home is in” bayrağı etkin, “keeps house at is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Doğru olma koşulu: “stated” bayrağı etkin, “home is in” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | Doğru olma koşulu: “home holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “home is in” bayrağı etkin. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “home is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “home is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is spouse of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | “reasoning” alanı üzerinden bağlı kayıt “spouse of is in” ise doğru. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “spouse of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | “is spouse of links” kaydıyla ilişkili “is spouse of links” kayıtlarının sayısı. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Doğru olma koşulu: “spouse of stated here” bayrağı etkin veya “is spouse of from is spouse of links reversed count” alanı 0 değerinden büyük. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Doğru olma koşulu: “spouse of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “spouse of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “spouse of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ lives at a parent's home ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “parent home is in” bayrağı etkin. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | “parent home link” kaydıyla ilişkili “parent home paths” kayıtlarının sayısı. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | Doğru olma koşulu: “parent home stated here” bayrağı etkin veya “parent home from parent home paths count” alanı 0 değerinden büyük. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Doğru olma koşulu: “stated” bayrağı etkin, “lives at is in” bayrağı etkin, “parent home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | Doğru olma koşulu: “parent home holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “parent home is in” bayrağı etkin. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “parent home is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “parent home is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ lives at their spouse's home ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “spouse home is in” bayrağı etkin. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | “spouse home link” kaydıyla ilişkili “spouse home paths” kayıtlarının sayısı. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | Doğru olma koşulu: “spouse home stated here” bayrağı etkin veya “spouse home from spouse home paths count” alanı 0 değerinden büyük. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Doğru olma koşulu: “stated” bayrağı etkin, “keeps house at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Doğru olma koşulu: “stated” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | Doğru olma koşulu: “spouse home holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “spouse home is in” bayrağı etkin. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “spouse home is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “spouse home is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ attends ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether attends is part of the ontology._ |
| Attends Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “attends is in” bayrağı etkin. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | “subject” alanı üzerinden bağlı kayıt “student” ise doğru. | _Whether the individual at Subject is a Student._ |
| Object is Big School | “object” alanı üzerinden bağlı kayıt “big school” ise doğru. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Doğru olma koşulu: “attends holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “attends is in” bayrağı etkin. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “attends is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “attends is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is ancestor of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğru. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | “is ancestor of links” kaydıyla ilişkili “is parent of links” kayıtlarının sayısı. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Doğru olma koşulu: “ancestor of stated here” bayrağı etkin veya “is ancestor of from is parent of links count” alanı 0 değerinden büyük. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Tanımlı bir öznitelik. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | “is ancestor of links” kaydıyla ilişkili “vw is ancestor of links closure where holds directly” kayıtlarının sayısı. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Doğru olma koşulu: “holds directly” bayrağı etkin veya (“transitive is on” bayrağı etkin ve “is ancestor of reach count” alanı 0 değerinden büyük). | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Doğru olma koşulu: “ancestor of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “ancestor of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “ancestor of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ keeps house at ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “keeps house at is in” bayrağı etkin. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | “keeps house at link” kaydıyla ilişkili “has home links” kayıtlarının sayısı. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | “keeps house at link” kaydıyla ilişkili “spouse home links” kayıtlarının sayısı. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | “keeps house at link” kaydıyla ilişkili “spouse home paths” kayıtlarının sayısı. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | Doğru olma koşulu: “keeps house at stated here” bayrağı etkin, “keeps house at from has home links count” alanı 0 değerinden büyük, “keeps house at from spouse home links count” alanı 0 değerinden büyük veya “keeps house at from spouse home paths count” alanı 0 değerinden büyük. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Doğru olma koşulu: “stated” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | Doğru olma koşulu: “keeps house at holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “keeps house at is in” bayrağı etkin. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “keeps house at is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “keeps house at is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is grandparent of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğru. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | “is grandparent of links” kaydıyla ilişkili “is grandparent of paths” kayıtlarının sayısı. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Doğru olma koşulu: “grandparent of stated here” bayrağı etkin veya “is grandparent of from is grandparent of paths count” alanı 0 değerinden büyük. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Doğru olma koşulu: “grandparent of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “grandparent of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “grandparent of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is sibling of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | “reasoning” alanı üzerinden bağlı kayıt “sibling of is in” ise doğru. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “sibling of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | “is sibling of links” kaydıyla ilişkili “is sibling of links” kayıtlarının sayısı. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Doğru olma koşulu: “sibling of stated here” bayrağı etkin veya “is sibling of from is sibling of links reversed count” alanı 0 değerinden büyük. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Doğru olma koşulu: “sibling of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “sibling of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “sibling of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ lives at ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “lives at is in” bayrağı etkin. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | “lives at link” kaydıyla ilişkili “has home links” kayıtlarının sayısı. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | “lives at link” kaydıyla ilişkili “keeps house at links” kayıtlarının sayısı. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | “lives at link” kaydıyla ilişkili “parent home links” kayıtlarının sayısı. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | “lives at link” kaydıyla ilişkili “parent home paths” kayıtlarının sayısı. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | “lives at link” kaydıyla ilişkili “spouse home links” kayıtlarının sayısı. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | “lives at link” kaydıyla ilişkili “spouse home paths” kayıtlarının sayısı. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | Doğru olma koşulu: “lives at stated here” bayrağı etkin, “lives at from has home links count” alanı 0 değerinden büyük, “lives at from keeps house at links count” alanı 0 değerinden büyük, “lives at from parent home links count” alanı 0 değerinden büyük, “lives at from parent home paths count” alanı 0 değerinden büyük, “lives at from spouse home links count” alanı 0 değerinden büyük veya “lives at from spouse home paths count” alanı 0 değerinden büyük. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | Doğru olma koşulu: “lives at holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “lives at is in” bayrağı etkin. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “lives at is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “lives at is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ teaches at ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “teaches at is in” bayrağı etkin. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | “teaches at link” kaydıyla ilişkili “teaches at paths” kayıtlarının sayısı. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | Doğru olma koşulu: “teaches at stated here” bayrağı etkin veya “teaches at from teaches at paths count” alanı 0 değerinden büyük. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | Doğru olma koşulu: “teaches at holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “teaches at is in” bayrağı etkin. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “teaches at is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “teaches at is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ is classmate of ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | “reasoning” alanı üzerinden bağlı kayıt “classmate of is in” ise doğru. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Doğru olma koşulu: “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Doğru olma koşulu: “stated” bayrağı etkin, “classmate of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | “is classmate of links” kaydıyla ilişkili “is classmate of links” kayıtlarının sayısı. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Doğru olma koşulu: “classmate of stated here” bayrağı etkin veya “is classmate of from is classmate of links reversed count” alanı 0 değerinden büyük. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Doğru olma koşulu: “classmate of holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “classmate of is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “classmate of is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ plays at ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “plays at is in” bayrağı etkin. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Doğru olma koşulu: “plays at holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “plays at is in” bayrağı etkin. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “plays at is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “plays at is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Hesaplanan değer: “subject label” alanı, ardından “ teaches ”, ardından “object label” alanı. | _The row in words._ |
| Subject | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Is Stated | Tanımlı bir öznitelik. | — |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Doğru olma koşulu: “stated” bayrağı etkin ve “teaches is in” bayrağı etkin. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Doğru olma koşulu: “teaches holds” bayrağı etkin ve “stated” bayrağı etkin değil. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | “subject” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row begins at._ |
| Object Label | “object” alanı üzerinden bağlı kaydın “name” alanı. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Doğru olma koşulu: “stated” bayrağı etkin ve “teaches is in” bayrağı etkin. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Öncelik sırasına göre belirlenir: “teaches is concluded” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many conclusions are counted on this row._ |
| Stated Count | Öncelik sırasına göre belirlenir: “teaches is stated and in” bayrağı etkin ise 1; diğer tüm durumlarda 0. | _How many facts this row states._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Table** | “ERB table” kaydı “table name” alanı ile tanımlanır. | — |
| Table Name | Tanımlı bir öznitelik. | — |
| Ontology Role | Tanımlı bir öznitelik. | — |
| Ontology Label | Tanımlı bir öznitelik. | — |
| Rdfs Label | Tanımlı bir öznitelik. | — |
| Subject Field | Tanımlı bir öznitelik. | — |
| Object Field | Tanımlı bir öznitelik. | — |
| Value Field | Tanımlı bir öznitelik. | — |
| Stated Field | Tanımlı bir öznitelik. | — |
| Inverse Label | Tanımlı bir öznitelik. | — |
| Inverse Rdfs Label | Tanımlı bir öznitelik. | — |
| Inverse Stated Field | Tanımlı bir öznitelik. | — |
| Is Symmetric | Tanımlı bir öznitelik. | — |
| Is Transitive | Tanımlı bir öznitelik. | — |
| Is Functional | Tanımlı bir öznitelik. | — |
| Is Irreflexive | Tanımlı bir öznitelik. | — |
| Is Asymmetric | Tanımlı bir öznitelik. | — |
| Sub Property of | Tanımlı bir öznitelik. | — |
| Disjoint With | Tanımlı bir öznitelik. | — |
| Chain of | Tanımlı bir öznitelik. | — |
| Chain From | Tanımlı bir öznitelik. | — |
| Domain Class | Tanımlı bir öznitelik. | — |
| Range Class | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Field** | “ERB field” kaydı “ERB table” alanı ile tanımlanır. | — |
| ERB Table | Tanımlı bir öznitelik. | — |
| Field Name | Tanımlı bir öznitelik. | — |
| Ontology Role | Tanımlı bir öznitelik. | — |
| Ontology Label | Tanımlı bir öznitelik. | — |
| Type of | Tanımlı bir öznitelik. | — |
| Rdfs Label | Tanımlı bir öznitelik. | — |
| Disjoint Classes | Tanımlı bir öznitelik. | — |
| Rows are Distinct | Tanımlı bir öznitelik. | — |
| Is Functional | Tanımlı bir öznitelik. | — |
| Is Symmetric | Tanımlı bir öznitelik. | — |
| Is Transitive | Tanımlı bir öznitelik. | — |
| Is Irreflexive | Tanımlı bir öznitelik. | — |
| Is Asymmetric | Tanımlı bir öznitelik. | — |
| Sub Property of | Tanımlı bir öznitelik. | — |
| Disjoint With | Tanımlı bir öznitelik. | — |
| Domain Class | Tanımlı bir öznitelik. | — |
| Range Class | Tanımlı bir öznitelik. | — |
| Intersection of | Tanımlı bir öznitelik. | — |
| On Property | Tanımlı bir öznitelik. | — |
| On Inverse | Tanımlı bir öznitelik. | — |
| Has Value | Tanımlı bir öznitelik. | — |
| Some Values From | Tanımlı bir öznitelik. | — |
| Min Count | Tanımlı bir öznitelik. | — |
| On Class | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Tanımlı bir öznitelik. | — |
| Predicate | Tanımlı bir öznitelik. | — |
| Object | Tanımlı bir öznitelik. | — |
| Object is Literal | Tanımlı bir öznitelik. | — |
| Datatype | Tanımlı bir öznitelik. | — |
| Turtle | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary** | “vocabulary” kaydı “label” alanı ile tanımlanır. | — |
| Label | Tanımlı bir öznitelik. | — |
| Namespace | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Vocabulary Link** | “vocabulary link” kaydı “thing” alanı ile tanımlanır. | — |
| Thing | Tanımlı bir öznitelik. | — |
| Property | Tanımlı bir öznitelik. | — |
| Relation | Tanımlı bir öznitelik. | — |
| Vocabulary | Tanımlı bir öznitelik. | — |
| Local Name | Tanımlı bir öznitelik. | — |
| Outside Label | Tanımlı bir öznitelik. | — |

<details open>
<summary>Örnek veri</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Tanımlı bir öznitelik. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Tanımlı bir öznitelik. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Tanımlı bir öznitelik. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Tanımlı bir öznitelik. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Tanımlı bir öznitelik. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Tanımlı bir öznitelik. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Tanımlı bir öznitelik. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Tanımlı bir öznitelik. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Tanımlı bir öznitelik. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | Tanımlı bir öznitelik. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Tanımlı bir öznitelik. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Tanımlı bir öznitelik. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Tanımlı bir öznitelik. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Tanımlı bir öznitelik. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Tanımlı bir öznitelik. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Tanımlı bir öznitelik. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Tanımlı bir öznitelik. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Tanımlı bir öznitelik. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | Tanımlı bir öznitelik. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | Tanımlı bir öznitelik. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | Tanımlı bir öznitelik. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Tanımlı bir öznitelik. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | Tanımlı bir öznitelik. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Tanımlı bir öznitelik. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | Tanımlı bir öznitelik. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Tanımlı bir öznitelik. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Tanımlı bir öznitelik. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Tanımlı bir öznitelik. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Tanımlı bir öznitelik. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | Tanımlı bir öznitelik. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | Tanımlı bir öznitelik. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | Tanımlı bir öznitelik. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | Tanımlı bir öznitelik. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | Tanımlı bir öznitelik. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | Tanımlı bir öznitelik. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | Tanımlı bir öznitelik. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Tanımlı bir öznitelik. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Tanımlı bir öznitelik. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Tanımlı bir öznitelik. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Tanımlı bir öznitelik. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Tanımlı bir öznitelik. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Tanımlı bir öznitelik. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Tanımlı bir öznitelik. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Hesaplanan değer: “clock instant” alanı boş değil ise “clock is running” bayrağı etkin ve “clock set at” alanı boş değil ise “clock instant” alanı değerinden 0 ondalık basamağa yuvarlanmış “clock set at” alanı ile geçerli tarih ve saat arasındaki saniye sayısı çarpı “clock speed” alanı saniye sonrası, diğer tüm durumlarda “clock instant” alanı, diğer tüm durumlarda boş değer. ⚠︎ mekanik <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Tanımlı bir öznitelik. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | “reasoning” kaydıyla ilişkili “has home links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | “reasoning” kaydıyla ilişkili “has home links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “contradiction count” değeri. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “contradiction count” değeri. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | “reasoning” kaydıyla ilişkili “keeps house at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | “reasoning” kaydıyla ilişkili “keeps house at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | “reasoning” kaydıyla ilişkili “lives at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | “reasoning” kaydıyla ilişkili “lives at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | “reasoning” kaydıyla ilişkili “parent home links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | “reasoning” kaydıyla ilişkili “parent home links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | “reasoning” kaydıyla ilişkili “spouse home links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | “reasoning” kaydıyla ilişkili “spouse home links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of SpouseHomeLinks._ |
| Teaches At Links Conclusion Count | “reasoning” kaydıyla ilişkili “teaches at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | “reasoning” kaydıyla ilişkili “teaches at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “stated count” değeri. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | “reasoning” kaydıyla ilişkili, “bandstand” olan “individuals” kayıtlarının sayısı. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | “reasoning” kaydıyla ilişkili, “big school” olan “individuals” kayıtlarının sayısı. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | “reasoning” kaydıyla ilişkili, “big school student” olan “individuals” kayıtlarının sayısı. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | “reasoning” kaydıyla ilişkili, “building” olan “individuals” kayıtlarının sayısı. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | “reasoning” kaydıyla ilişkili, “child at home” olan “individuals” kayıtlarının sayısı. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | “reasoning” kaydıyla ilişkili, “empty building” olan “individuals” kayıtlarının sayısı. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | “reasoning” kaydıyla ilişkili, “has no home stated” olan “individuals” kayıtlarının sayısı. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | “reasoning” kaydıyla ilişkili, “house” olan “individuals” kayıtlarının sayısı. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | “reasoning” kaydıyla ilişkili, “juggles” olan “individuals” kayıtlarının sayısı. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | “reasoning” kaydıyla ilişkili, “not a parent” olan “individuals” kayıtlarının sayısı. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | “reasoning” kaydıyla ilişkili, “person” olan “individuals” kayıtlarının sayısı. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | “reasoning” kaydıyla ilişkili, “school” olan “individuals” kayıtlarının sayısı. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | “reasoning” kaydıyla ilişkili, “student” olan “individuals” kayıtlarının sayısı. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | “reasoning” kaydıyla ilişkili, “teacher” olan “individuals” kayıtlarının sayısı. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Hesaplanan değer: “attends links stated count” alanı artı “has home links stated count” alanı artı “individuals stated count” alanı artı “is ancestor of links stated count” alanı artı “is classmate of links stated count” alanı artı “is friend of links stated count” alanı artı “is grandparent of links stated count” alanı artı “is parent of links stated count” alanı artı “is sibling of links stated count” alanı artı “is spouse of links stated count” alanı artı “keeps house at links stated count” alanı artı “lives at links stated count” alanı artı “parent home links stated count” alanı artı “plays at links stated count” alanı artı “spouse home links stated count” alanı artı “teaches at links stated count” alanı artı “teaches links stated count” alanı. | _How many facts are stated._ |
| Count of Conclusions | Hesaplanan değer: “attends links conclusion count” alanı artı “has home links conclusion count” alanı artı “individuals conclusion count” alanı artı “is ancestor of links conclusion count” alanı artı “is classmate of links conclusion count” alanı artı “is friend of links conclusion count” alanı artı “is grandparent of links conclusion count” alanı artı “is parent of links conclusion count” alanı artı “is sibling of links conclusion count” alanı artı “is spouse of links conclusion count” alanı artı “keeps house at links conclusion count” alanı artı “lives at links conclusion count” alanı artı “parent home links conclusion count” alanı artı “plays at links conclusion count” alanı artı “spouse home links conclusion count” alanı artı “teaches at links conclusion count” alanı artı “teaches links conclusion count” alanı. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Hesaplanan değer: “individuals contradiction count” alanı artı “is parent of links contradiction count” alanı. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Hesaplanan değer: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Doğru olma koşulu: “count of contradictions” alanı 0 değerine eşit ve “count of violations” alanı 0 değerine eşit. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | Hesaplanan değer: 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>Örnek veri</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2027-01-01T00:45:37+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Hesaplanan değer: “path start label” alanı, ardından “ is grandparent of ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı. | _The row in words._ |
| Upper | Tanımlı bir öznitelik. | _The row that makes isParentOf true._ |
| Lower | Tanımlı bir öznitelik. | _The row that makes isParentOf true._ |
| Path Start | “upper” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | “upper” alanı üzerinden bağlı kaydın “object” alanı. | _Where the isParentOf fact ends._ |
| Lower Start | “lower” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the isParentOf fact begins._ |
| Path End | “lower” alanı üzerinden bağlı kaydın “object” alanı. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | “upper” alanı üzerinden bağlı kayıt “parent of holds” ise doğru. | _Whether the isParentOf fact holds._ |
| Lower Holds | “lower” alanı üzerinden bağlı kayıt “parent of holds” ise doğru. | _Whether the isParentOf fact holds._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Meets | Doğru olma koşulu: “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Doğru olma koşulu: “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğru. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Doğru olma koşulu: “holds” bayrağı etkin ve “grandparent of is in” bayrağı etkin. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | “upper” alanı üzerinden bağlı kaydın “subject label” alanı. | _The name of the individual the path begins at._ |
| Middle Label | “upper” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path passes through._ |
| Path End Label | “lower” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path ends at._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | Hesaplanan değer: “path start label” alanı, ardından “ lives at their spouse's home ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı. | _The row in words._ |
| Upper | Tanımlı bir öznitelik. | _The row that makes isSpouseOf true._ |
| Lower | Tanımlı bir öznitelik. | _The row that makes hasHome true._ |
| Path Start | “upper” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | “upper” alanı üzerinden bağlı kaydın “object” alanı. | _Where the isSpouseOf fact ends._ |
| Lower Start | “lower” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the hasHome fact begins._ |
| Path End | “lower” alanı üzerinden bağlı kaydın “object” alanı. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | “upper” alanı üzerinden bağlı kayıt “spouse of holds” ise doğru. | _Whether the isSpouseOf fact holds._ |
| Lower Holds | “lower” alanı üzerinden bağlı kayıt “home holds” sahibi ise doğru. | _Whether the hasHome fact holds._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Meets | Doğru olma koşulu: “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | “path start” alanı üzerinden bağlı kayıt “has no home stated” ise doğru. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | Doğru olma koşulu: “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin, “lower holds” bayrağı etkin ve “start is has no home stated” bayrağı etkin. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | Doğru olma koşulu: “holds” bayrağı etkin ve “spouse home is in” bayrağı etkin. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | Doğru olma koşulu: “holds” bayrağı etkin, “keeps house at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “path start” alanı “path end” alanı değerine eşit değil. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | Doğru olma koşulu: “holds” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “path start” alanı “path end” alanı değerine eşit değil. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | “upper” alanı üzerinden bağlı kaydın “subject label” alanı. | _The name of the individual the path begins at._ |
| Middle Label | “upper” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path passes through._ |
| Path End Label | “lower” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path ends at._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | Hesaplanan değer: “path start label” alanı, ardından “ lives at a parent's home ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı. | _The row in words._ |
| Upper | Tanımlı bir öznitelik. | _The row that makes isChildOf true._ |
| Lower | Tanımlı bir öznitelik. | _The row that makes keepsHouseAt true._ |
| Path Start | “upper” alanı üzerinden bağlı kaydın “object” alanı. | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | “upper” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the isChildOf fact ends._ |
| Lower Start | “lower” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the keepsHouseAt fact begins._ |
| Path End | “lower” alanı üzerinden bağlı kaydın “object” alanı. | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | “upper” alanı üzerinden bağlı kayıt “child of holds reversed” ise doğru. | _Whether the isChildOf fact holds._ |
| Lower Holds | “lower” alanı üzerinden bağlı kayıt “keeps house at holds” olarak işaretli ise doğru. | _Whether the keepsHouseAt fact holds._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Meets | Doğru olma koşulu: “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | “path start” alanı üzerinden bağlı kayıt “child at home” ise doğru. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | Doğru olma koşulu: “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin, “lower holds” bayrağı etkin ve “start is child at home” bayrağı etkin. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | Doğru olma koşulu: “holds” bayrağı etkin ve “parent home is in” bayrağı etkin. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | Doğru olma koşulu: “holds” bayrağı etkin, “lives at is in” bayrağı etkin, “parent home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “path start” alanı “path end” alanı değerine eşit değil. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | “upper” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path begins at._ |
| Middle Label | “upper” alanı üzerinden bağlı kaydın “subject label” alanı. | _The name of the individual the path passes through._ |
| Path End Label | “lower” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path ends at._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | Hesaplanan değer: “path start label” alanı, ardından “ teaches at ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı. | _The row in words._ |
| Upper | Tanımlı bir öznitelik. | _The row that makes teaches true._ |
| Lower | Tanımlı bir öznitelik. | _The row that makes attends true._ |
| Path Start | “upper” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the path begins: who the teaches fact is said of._ |
| Middle | “upper” alanı üzerinden bağlı kaydın “object” alanı. | _Where the teaches fact ends._ |
| Lower Start | “lower” alanı üzerinden bağlı kaydın “subject” alanı. | _Where the attends fact begins._ |
| Path End | “lower” alanı üzerinden bağlı kaydın “object” alanı. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | “upper” alanı üzerinden bağlı kayıt “teaches holds” olarak işaretli ise doğru. | _Whether the teaches fact holds._ |
| Lower Holds | “lower” alanı üzerinden bağlı kayıt “attends holds” olarak işaretli ise doğru. | _Whether the attends fact holds._ |
| Reasoning | Tanımlı bir öznitelik. | _The row of Reasoning this row reads its switches from._ |
| Meets | Doğru olma koşulu: “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | “reasoning” alanı üzerinden bağlı kayıt “on” ise doğru. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Doğru olma koşulu: “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | “reasoning” alanı üzerinden bağlı kayıt “in” ise doğru. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | Doğru olma koşulu: “holds” bayrağı etkin ve “teaches at is in” bayrağı etkin. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | “upper” alanı üzerinden bağlı kaydın “subject label” alanı. | _The name of the individual the path begins at._ |
| Middle Label | “upper” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path passes through._ |
| Path End Label | “lower” alanı üzerinden bağlı kaydın “object label” alanı. | _The name of the individual the path ends at._ |

<details open>
<summary>Örnek veri</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ, hesaplanan bir sütunu gösterir._

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Tanımlı bir öznitelik. | _link (a property's fact) or class (a membership)._ |
| Term | Tanımlı bir öznitelik. | _The property or the class._ |
| Words | Tanımlı bir öznitelik. | _The term in words: its label where the ontology gives one._ |
| Table Name | Tanımlı bir öznitelik. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Tanımlı bir öznitelik. | _The field holding who the fact is said of._ |
| Object Field | Tanımlı bir öznitelik. | _The field holding what it links to; none for a class._ |
| Holds Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Tanımlı bir öznitelik. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Tanımlı bir öznitelik. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Örnek veri</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Tanımlı bir öznitelik. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
| Terms | Tanımlı bir öznitelik. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Tanımlı bir öznitelik. | _The table whose rows can fail it._ |
| Subject Field | Tanımlı bir öznitelik. | _The field holding the first individual._ |
| Object Field | Tanımlı bir öznitelik. | _The field holding the second; none for classes._ |
| Flag Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Örnek veri</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | Tanımlı bir öznitelik. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | Tanımlı bir öznitelik. | _The class._ |
| Terms | Tanımlı bir öznitelik. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | Tanımlı bir öznitelik. | _The table whose rows say it._ |
| Flag Field | Tanımlı bir öznitelik. | _The yes/no field that is TRUE on a row that says it._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Tanımlı bir öznitelik. | _What it says._ |
| Why | Tanımlı bir öznitelik. | _Why no formula reads it._ |

| Terim | Açıklama | Açıklayıcı Not |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Tanımlı bir öznitelik. | _The class in words._ |
| Intersection of | Tanımlı bir öznitelik. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Tanımlı bir öznitelik. | _The property the definition asks about._ |
| On Inverse | Tanımlı bir öznitelik. | _TRUE when the property is read backwards._ |
| Has Value | Tanımlı bir öznitelik. | _The value, or the individual, the property must have._ |
| Some Values From | Tanımlı bir öznitelik. | _The class at least one of the property's values must be of._ |
| Min Count | Tanımlı bir öznitelik. | _The least number of the property's values._ |
| Min Count From | Tanımlı bir öznitelik. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Tanımlı bir öznitelik. | _The class the counted values must be of._ |
| Max Count | Tanımlı bir öznitelik. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Tanımlı bir öznitelik. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Tanımlı bir öznitelik. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Tanımlı bir öznitelik. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Tanımlı bir öznitelik. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Tanımlı bir öznitelik. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | Tanımlı bir öznitelik. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | Tanımlı bir öznitelik. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>Örnek veri</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 Olgu Türleri

- Her **is parent of links** kaydı bir **individual** kaydına referans verebilir
- Her **is friend of links** kaydı bir **individual** kaydına referans verebilir
- Her **has home link** kaydı bir **individual** kaydına referans verebilir
- Her **is spouse of links** kaydı bir **individual** kaydına referans verebilir
- Her **parent home link** kaydı bir **individual** kaydına referans verebilir
- Her **spouse home link** kaydı bir **individual** kaydına referans verebilir
- Her **attends link** kaydı bir **individual** kaydına referans verebilir
- Her **is ancestor of links** kaydı bir **individual** kaydına referans verebilir
- Her **keeps house at link** kaydı bir **individual** kaydına referans verebilir
- Her **is grandparent of links** kaydı bir **individual** kaydına referans verebilir
- Her **is sibling of links** kaydı bir **individual** kaydına referans verebilir
- Her **lives at link** kaydı bir **individual** kaydına referans verebilir
- Her **teaches at link** kaydı bir **individual** kaydına referans verebilir
- Her **is classmate of links** kaydı bir **individual** kaydına referans verebilir
- Her **plays at link** kaydı bir **individual** kaydına referans verebilir
- Her **teaches link** kaydı bir **individual** kaydına referans verebilir
- Her **is grandparent of paths** kaydı bir **is parent of links** kaydına referans verebilir
- Her **spouse home path** kaydı bir **is spouse of links** kaydına referans verebilir
- Her **spouse home path** kaydı bir **has home link** kaydına referans verebilir
- Her **parent home path** kaydı bir **is parent of links** kaydına referans verebilir
- Her **parent home path** kaydı bir **keeps house at link** kaydına referans verebilir
- Her **teaches at path** kaydı bir **teaches link** kaydına referans verebilir
- Her **teaches at path** kaydı bir **attends link** kaydına referans verebilir

## 2b Erişilebilirlik Kuralları

_Erişilebilirlik kuralı bir geçişli kapanıştır: yalnızca doğrudan değil, aynı ilişkinin
herhangi bir zinciri üzerinden de geçerli olan ilişkileri kapsar. Beyan edilen kenarlar tek
doğruluk kaynağıdır; çıkarsanan kenarlar bunların zorunlu sonuçlarıdır._

- **Is Ancestor of Closure** — bir “is ancestor of links” kaydı, bir başkasından **is ancestor of** ilişkisi yoluyla şu durumda erişilebilir sayılır:
  ikincisine birincisinden bir veya daha fazla **is ancestor of** kenarı izlenerek ulaşılabiliyorsa
  (her kenarda “subject” alanından “object” alanına doğru); kenarın doğrudan beyan edilmiş ya da geçişli olarak elde edilmiş olması fark etmez.
  - Bir kenar, “is ancestor of links” kayıtları arasında doğrudan yer alıyorsa **beyan edilmiş**;
    doğrudan bir kenarla belirtilmemiş ancak beyan edilmiş kenarlar zincirinden çıkıyorsa **çıkarsanmış** sayılır.
  - Erişilebilir bir çiftin **adım uzaklığı**, bu tür en kısa zincirin uzunluğudur
    (doğrudan beyan edilmiş bir kenar için 1).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 İşletimsel Kurallar

_Henüz işletimsel kural yok. Zorunlu alanlar ve yabancı anahtarlar yapısal
`zorundadır` kurallarını kendiliğinden doğurur; anlamsal yükümlülükler (`zorundadır` / `oluşmamalıdır` / `önerilir`) bildirmek için, satırları
hesaplanan mantıksal alanlara işaret eden bir **Constraints** tablosu ekleyin. Sütun sözleşmesi için aracın README dosyasına bakın._

## 4 Tanımsal Kurallar

_Tüm ifadeler iş bağlamındaki bir doğruyu dile getirir; ne prosedürdür ne de buyruk.
Tek yönlü bir gereklilik denklik sanılmasın diye “ancak ve ancak” yerine
“yalnızca … ise” kullanılır. **⚠︎ mekanik** etiketi, belirlenimci ifadesi aslına sadık
ama hantal olan bir kuralı gösterir — isteğe bağlı bir yeniden yazım turu için
bir işarettir, kusur değildir._

| Kural No | Bildirimsel kural |
|----|------------------|
| **DR-1 Name** | “individual” kaydının “name” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “label” alanı boş ise “individual ID”;<br>2. diğer tüm durumlarda “label” alanı. |
| **DR-2 Bandstand Class is in** | “individual” kaydının “bandstand class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-3 Is Bandstand** | “individual” kaydı, “bandstand class is in” bayrağı etkin ve “stated bandstand” bayrağı etkin ise “bandstand” sayılır. |
| **DR-4 Attends As Object Count** | “individual” kaydının “attends as object count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-5 Domain Range is on** | “individual” kaydının “domain range is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-6 Is School by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve “attends as object count” alanı 0 değerinden büyük ise “school by domain” sayılır. |
| **DR-7 School Class is in** | “individual” kaydının “school class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-8 Is School** | “individual” kaydı, “school class is in” bayrağı etkin ve (“stated school” bayrağı etkin veya “school by domain” bayrağı etkin) ise “school” sayılır. |
| **DR-9 Attends As Subject Count** | “individual” kaydının “attends as subject count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-10 Is Student by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve (“attends as subject count” alanı 0 değerinden büyük, “has grade level” alanı boş değil veya “has role” alanı boş değil) ise “student by domain” sayılır. |
| **DR-11 Student Class is in** | “individual” kaydının “student class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-12 Is Student** | “individual” kaydı, “student class is in” bayrağı etkin ve (“stated student” bayrağı etkin veya “student by domain” bayrağı etkin) ise “student” sayılır. |
| **DR-13 Big School Min Size** | “individual” kaydının “big school min size” alanı, “reasoning” alanı üzerinden bağlı kayıttan alınır. |
| **DR-14 Big School Count** | “individual” kaydının “big school count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “subject is student” olarak işaretli olan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-15 Big School Class is in** | “individual” kaydının “big school class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-16 Is Big School** | “individual” kaydı, “big school class is in” bayrağı etkin ve “school” bayrağı etkin ve “big school count” alanı en az “big school min size” alanı değerinde ise “big school” sayılır. |
| **DR-17 Big School Student Count** | “individual” kaydının “big school student count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan ve “object is big school” olarak işaretli olan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-18 Big School Student Class is in** | “individual” kaydının “big school student class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-19 Is Big School Student** | “individual” kaydı, “big school student class is in” bayrağı etkin ve “big school student count” alanı 0 değerinden büyük ise “big school student” sayılır. |
| **DR-20 Subclass is on** | “individual” kaydının “subclass is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-21 Is Building by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve “school” bayrağı etkin ise “building by subclass” sayılır. |
| **DR-22 Building Class is in** | “individual” kaydının “building class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-23 Is Building** | “individual” kaydı, “building class is in” bayrağı etkin ve (“stated building” bayrağı etkin veya “building by subclass” bayrağı etkin) ise “building” sayılır. |
| **DR-24 Child At Home Class is in** | “individual” kaydının “child at home class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-25 Is Child At Home Itself** | “individual” kaydı, “child at home class is in” bayrağı etkin ve “stated child at home” bayrağı etkin ise “child at home itself” sayılır. |
| **DR-26 Is Has No Home Stated by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve “child at home itself” bayrağı etkin ise “has no home stated by subclass” sayılır. |
| **DR-27 Has No Home Stated Class is in** | “individual” kaydının “has no home stated class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “no home stated class is in” sahibi ise doğrudur. |
| **DR-28 Is Has No Home Stated Itself** | “individual” kaydı, “no home stated class is in” bayrağı etkin ve (“stated has no home stated” bayrağı etkin veya “has no home stated by subclass” bayrağı etkin) ise “has no home stated itself” sayılır. |
| **DR-29 Has Home As Subject Count** | “individual” kaydının “has home as subject count” alanı, “individual” kaydıyla ilişkili, “home holds” sahibi olan “has home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-30 Is Ancestor of As Subject Count** | “individual” kaydının “is ancestor of as subject count” alanı, “individual” kaydıyla ilişkili, “ancestor of holds” olan “is ancestor of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-31 Is Friend of As Subject Count** | “individual” kaydının “is friend of as subject count” alanı, “individual” kaydıyla ilişkili, “friend of holds” olan “is friend of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-32 Is Parent of As Subject Count** | “individual” kaydının “is parent of as subject count” alanı, “individual” kaydıyla ilişkili, “parent of holds” olan “is parent of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-33 Is Sibling of As Subject Count** | “individual” kaydının “is sibling of as subject count” alanı, “individual” kaydıyla ilişkili, “sibling of holds” olan “is sibling of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-34 Is Spouse of As Subject Count** | “individual” kaydının “is spouse of as subject count” alanı, “individual” kaydıyla ilişkili, “spouse of holds” olan “is spouse of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-35 Is Ancestor of As Object Count** | “individual” kaydının “is ancestor of as object count” alanı, “individual” kaydıyla ilişkili, “ancestor of holds” olan “is ancestor of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-36 Is Friend of As Object Count** | “individual” kaydının “is friend of as object count” alanı, “individual” kaydıyla ilişkili, “friend of holds” olan “is friend of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-37 Is Parent of As Object Count** | “individual” kaydının “is parent of as object count” alanı, “individual” kaydıyla ilişkili, “parent of holds” olan “is parent of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-38 Is Person by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve (“has home as subject count” alanı 0 değerinden büyük; “is ancestor of as subject count” alanı 0 değerinden büyük; “is friend of as subject count” alanı 0 değerinden büyük; “is parent of as subject count” alanı 0 değerinden büyük; “is sibling of as subject count” alanı 0 değerinden büyük; “is spouse of as subject count” alanı 0 değerinden büyük; “is ancestor of as object count” alanı 0 değerinden büyük; “is friend of as object count” alanı 0 değerinden büyük; “is parent of as object count” alanı 0 değerinden büyük; “has favorite color” alanı boş değil veya “is juggler” alanı, ardından boş metin boş değil) ise “person by domain” sayılır. |
| **DR-39 Is Not a Parent by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve “child at home itself” bayrağı etkin ise “not a parent by subclass” sayılır. |
| **DR-40 Not a Parent Class is in** | “individual” kaydının “not a parent class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-41 Is Not a Parent Itself** | “individual” kaydı, “not a parent class is in” bayrağı etkin ve “not a parent by subclass” bayrağı etkin ise “not a parent itself” sayılır. |
| **DR-42 Is Person by Subclass** | “individual” kaydı, “subclass is on” bayrağı etkin ve (“has no home stated itself” bayrağı etkin, “not a parent itself” bayrağı etkin veya “student” bayrağı etkin) ise “person by subclass” sayılır. |
| **DR-43 Person Class is in** | “individual” kaydının “person class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-44 Is Person** | “individual” kaydı, “person class is in” bayrağı etkin ve (“stated person” bayrağı etkin, “person by domain” bayrağı etkin veya “person by subclass” bayrağı etkin) ise “person” sayılır. |
| **DR-45 Has No Home Stated Count** | “individual” kaydının “has no home stated count” alanı, “individual” kaydıyla ilişkili, “home holds” sahibi olan “has home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-46 Is Has No Home Stated by Definition** | “individual” kaydı, “person” bayrağı etkin ve “has no home stated count” alanı 0 değerine eşit ise “has no home stated by definition” sayılır. |
| **DR-47 Is Has No Home Stated** | “individual” kaydı, “no home stated class is in” bayrağı etkin ve (“has no home stated itself” bayrağı etkin veya “has no home stated by definition” bayrağı etkin) ise “has no home stated” sayılır. |
| **DR-48 Not a Parent Count** | “individual” kaydının “not a parent count” alanı, “individual” kaydıyla ilişkili, “parent of holds” olan “is parent of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-49 Is Not a Parent by Definition** | “individual” kaydı, “person” bayrağı etkin ve “not a parent count” alanı 0 değerine eşit ise “not a parent by definition” sayılır. |
| **DR-50 Is Not a Parent** | “individual” kaydı, “not a parent class is in” bayrağı etkin ve (“not a parent itself” bayrağı etkin veya “not a parent by definition” bayrağı etkin) ise “not a parent” sayılır. |
| **DR-51 Is Child At Home by Definition** | “individual” kaydı, “has no home stated” bayrağı etkin ve “not a parent” bayrağı etkin ise “child at home by definition” sayılır. |
| **DR-52 Is Child At Home** | “individual” kaydı, “child at home class is in” bayrağı etkin ve (“child at home itself” bayrağı etkin veya “child at home by definition” bayrağı etkin) ise “child at home” sayılır. |
| **DR-53 Empty Building Count** | “individual” kaydının “empty building count” alanı, “individual” kaydıyla ilişkili, “attends holds” koşulunu sağlayan “attends links” kayıtlarının sayısı olarak belirlenir. |
| **DR-54 Empty Building Class is in** | “individual” kaydının “empty building class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-55 Is Empty Building** | “individual” kaydı, “empty building class is in” bayrağı etkin ve “building” bayrağı etkin ve “empty building count” alanı 0 değerine eşit ise “empty building” sayılır. |
| **DR-56 Has Home As Object Count** | “individual” kaydının “has home as object count” alanı, “individual” kaydıyla ilişkili, “home holds” sahibi olan “has home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-57 Keeps House At As Object Count** | “individual” kaydının “keeps house at as object count” alanı, “individual” kaydıyla ilişkili, “keeps house at holds” koşulunu sağlayan “keeps house at links” kayıtlarının sayısı olarak belirlenir. |
| **DR-58 Lives At As Object Count** | “individual” kaydının “lives at as object count” alanı, “individual” kaydıyla ilişkili, “lives at holds” koşulunu sağlayan “lives at links” kayıtlarının sayısı olarak belirlenir. |
| **DR-59 Parent Home As Object Count** | “individual” kaydının “parent home as object count” alanı, “individual” kaydıyla ilişkili, “parent home holds” olarak işaretli olan “parent home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-60 Spouse Home As Object Count** | “individual” kaydının “spouse home as object count” alanı, “individual” kaydıyla ilişkili, “spouse home holds” olarak işaretli olan “spouse home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-61 Is House by Domain** | “individual” kaydı, “domain range is on” bayrağı etkin ve (“has home as object count” alanı 0 değerinden büyük, “keeps house at as object count” alanı 0 değerinden büyük, “lives at as object count” alanı 0 değerinden büyük, “parent home as object count” alanı 0 değerinden büyük, “spouse home as object count” alanı 0 değerinden büyük, “house number” alanı boş değil veya “on street” alanı boş değil) ise “house by domain” sayılır. |
| **DR-62 House Class is in** | “individual” kaydının “house class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-63 Is House** | “individual” kaydı, “house class is in” bayrağı etkin ve (“stated house” bayrağı etkin veya “house by domain” bayrağı etkin) ise “house” sayılır. |
| **DR-64 Juggles Class is in** | “individual” kaydının “juggles class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-65 Is Juggles** | “individual” kaydı, “juggles class is in” bayrağı etkin ve “is juggler” alanı, ardından boş metin boş değil ve “is juggler” alanı doğru değerine eşit ise “juggles” sayılır. |
| **DR-66 Teacher Class is in** | “individual” kaydının “teacher class is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-67 Is Teacher** | “individual” kaydı, “teacher class is in” bayrağı etkin ve “stated teacher” bayrağı etkin ise “teacher” sayılır. |
| **DR-68 Is Bandstand Concluded** | “individual” kaydı, “bandstand” bayrağı etkin ve “stated bandstand” bayrağı etkin değil ise “bandstand concluded” sayılır. |
| **DR-69 Is Building Concluded** | “individual” kaydı, “building” bayrağı etkin ve “stated building” bayrağı etkin değil ise “building concluded” sayılır. |
| **DR-70 Is Child At Home Concluded** | “individual” kaydı, “child at home” bayrağı etkin ve “stated child at home” bayrağı etkin değil ise “child at home concluded” sayılır. |
| **DR-71 Is Has No Home Stated Concluded** | “individual” kaydı, “has no home stated” bayrağı etkin ve “stated has no home stated” bayrağı etkin değil ise “has no home stated concluded” sayılır. |
| **DR-72 Is House Concluded** | “individual” kaydı, “house” bayrağı etkin ve “stated house” bayrağı etkin değil ise “house concluded” sayılır. |
| **DR-73 Is Person Concluded** | “individual” kaydı, “person” bayrağı etkin ve “stated person” bayrağı etkin değil ise “person concluded” sayılır. |
| **DR-74 Is School Concluded** | “individual” kaydı, “school” bayrağı etkin ve “stated school” bayrağı etkin değil ise “school concluded” sayılır. |
| **DR-75 Is Student Concluded** | “individual” kaydı, “student” bayrağı etkin ve “stated student” bayrağı etkin değil ise “student concluded” sayılır. |
| **DR-76 Is Teacher Concluded** | “individual” kaydı, “teacher” bayrağı etkin ve “stated teacher” bayrağı etkin değil ise “teacher concluded” sayılır. |
| **DR-77 Disjoint is on** | “individual” kaydının “disjoint is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-78 Is House and Person** | “individual” kaydı, “disjoint is on” bayrağı etkin, “house” bayrağı etkin ve “person” bayrağı etkin ise “house and person” sayılır. |
| **DR-79 Is Stated Bandstand and in** | “individual” kaydı, “stated bandstand” bayrağı etkin ve “bandstand class is in” bayrağı etkin ise “stated bandstand and in” sayılır. |
| **DR-80 Is Stated Building and in** | “individual” kaydı, “stated building” bayrağı etkin ve “building class is in” bayrağı etkin ise “stated building and in” sayılır. |
| **DR-81 Is Stated Child At Home and in** | “individual” kaydı, “stated child at home” bayrağı etkin ve “child at home class is in” bayrağı etkin ise “stated child at home and in” sayılır. |
| **DR-82 Is Stated Has No Home Stated and in** | “individual” kaydı, “stated has no home stated” bayrağı etkin ve “no home stated class is in” bayrağı etkin ise “stated has no home stated and in” sayılır. |
| **DR-83 Is Stated House and in** | “individual” kaydı, “stated house” bayrağı etkin ve “house class is in” bayrağı etkin ise “stated house and in” sayılır. |
| **DR-84 Is Stated Person and in** | “individual” kaydı, “stated person” bayrağı etkin ve “person class is in” bayrağı etkin ise “stated person and in” sayılır. |
| **DR-85 Is Stated School and in** | “individual” kaydı, “stated school” bayrağı etkin ve “school class is in” bayrağı etkin ise “stated school and in” sayılır. |
| **DR-86 Is Stated Student and in** | “individual” kaydı, “stated student” bayrağı etkin ve “student class is in” bayrağı etkin ise “stated student and in” sayılır. |
| **DR-87 Is Stated Teacher and in** | “individual” kaydı, “stated teacher” bayrağı etkin ve “teacher class is in” bayrağı etkin ise “stated teacher and in” sayılır. |
| **DR-88 Conclusion Count** | “individual” kaydının “conclusion count” alanı, (“bandstand concluded” bayrağı etkin, “big school” bayrağı etkin, “big school student” bayrağı etkin, “building concluded” bayrağı etkin, “child at home concluded” bayrağı etkin, “empty building” bayrağı etkin, “has no home stated concluded” bayrağı etkin, “house concluded” bayrağı etkin, “juggles” bayrağı etkin, “not a parent” bayrağı etkin, “person concluded” bayrağı etkin, “school concluded” bayrağı etkin, “student concluded” bayrağı etkin ve “teacher concluded” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-89 Contradiction Count** | “individual” kaydının “contradiction count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “house and person” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-90 Stated Count** | “individual” kaydının “stated count” alanı, (“stated bandstand and in” bayrağı etkin; “stated building and in” bayrağı etkin; “stated child at home and in” bayrağı etkin; “stated has no home stated and in” bayrağı etkin; “stated house and in” bayrağı etkin; “stated person and in” bayrağı etkin; “stated school and in” bayrağı etkin; “stated student and in” bayrağı etkin; “stated teacher and in” bayrağı etkin; “has favorite color” alanı boş değil; “has grade level” alanı boş değil; “has role” alanı boş değil; “house number” alanı boş değil; “is juggler” alanı, ardından boş metin boş değil ve “on street” alanı boş değil) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-91 Name** | “is parent of links” kaydının “name” alanı, “subject label” alanı, ardından “ is parent of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-92 Is Child of is in** | “is parent of links” kaydının “is child of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “child of is in” ise doğrudur. |
| **DR-93 Is Parent of is in** | “is parent of links” kaydının “is parent of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “parent of is in” ise doğrudur. |
| **DR-94 Inverse is on** | “is parent of links” kaydının “inverse is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-95 Is Child of Holds Reversed** | “is parent of links” kaydı, (“stated” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin) ise “child of holds reversed” sayılır. |
| **DR-96 Is Parent of Holds** | “is parent of links” kaydı, (“stated” bayrağı etkin ve “parent of is in” bayrağı etkin) veya (“stated as inverse” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) ise “parent of holds” sayılır. |
| **DR-97 Is Ancestor of is in** | “is parent of links” kaydının “is ancestor of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğrudur. |
| **DR-98 Subproperty is on** | “is parent of links” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-99 Is Ancestor of Holds** | “is parent of links” kaydı, (“stated” bayrağı etkin, “ancestor of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) veya (“stated as inverse” bayrağı etkin, “ancestor of is in” bayrağı etkin, “child of is in” bayrağı etkin, “parent of is in” bayrağı etkin, “inverse is on” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil) ise “ancestor of holds” sayılır. |
| **DR-100 Is Child of is Concluded Reversed** | “is parent of links” kaydı, “child of holds reversed” bayrağı etkin ve “stated as inverse” bayrağı etkin değil ise “child of is concluded reversed” sayılır. |
| **DR-101 Is Parent of is Concluded** | “is parent of links” kaydı, “parent of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “parent of is concluded” sayılır. |
| **DR-102 Is Parent of Meets is Spouse of Count** | “is parent of links” kaydının “is parent of meets is spouse of count” alanı, “is parent of links” kaydıyla ilişkili “is spouse of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-103 Disjoint is on** | “is parent of links” kaydının “disjoint is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-104 Is Parent of Clashes is Spouse of** | “is parent of links” kaydı, “disjoint is on” bayrağı etkin, “parent of holds” bayrağı etkin ve “is parent of meets is spouse of count” alanı 0 değerinden büyük ise “parent of clashes is spouse of” sayılır. |
| **DR-105 Subject Label** | “is parent of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-106 Object Label** | “is parent of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-107 Is Child of is Stated and in** | “is parent of links” kaydı, “stated as inverse” bayrağı etkin ve “child of is in” bayrağı etkin ise “child of is stated and in” sayılır. |
| **DR-108 Is Parent of is Stated and in** | “is parent of links” kaydı, “stated” bayrağı etkin ve “parent of is in” bayrağı etkin ise “parent of is stated and in” sayılır. |
| **DR-109 Conclusion Count** | “is parent of links” kaydının “conclusion count” alanı, (“child of is concluded reversed” bayrağı etkin ve “parent of is concluded” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-110 Contradiction Count** | “is parent of links” kaydının “contradiction count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “parent of clashes is spouse of” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-111 Stated Count** | “is parent of links” kaydının “stated count” alanı, (“child of is stated and in” bayrağı etkin ve “parent of is stated and in” bayrağı etkin) koşullarından sağlananların sayısı olarak hesaplanır. |
| **DR-112 Name** | “is friend of links” kaydının “name” alanı, “subject label” alanı, ardından “ is friend of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-113 Is Friend of is in** | “is friend of links” kaydının “is friend of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “friend of is in” ise doğrudur. |
| **DR-114 Is Friend of Stated Here** | “is friend of links” kaydı, “stated” bayrağı etkin ve “friend of is in” bayrağı etkin ise “friend of stated here” sayılır. |
| **DR-115 Symmetric is on** | “is friend of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-116 Is Friend of Holds Reversed** | “is friend of links” kaydı, “stated” bayrağı etkin, “friend of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “friend of holds reversed” sayılır. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | “is friend of links” kaydının “is friend of from is friend of links reversed count” alanı, “is friend of links” kaydıyla ilişkili “is friend of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-118 Is Friend of Holds** | “is friend of links” kaydı, “friend of stated here” bayrağı etkin veya “is friend of from is friend of links reversed count” alanı 0 değerinden büyük ise “friend of holds” sayılır. |
| **DR-119 Is Friend of is Concluded** | “is friend of links” kaydı, “friend of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “friend of is concluded” sayılır. |
| **DR-120 Subject Label** | “is friend of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-121 Object Label** | “is friend of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-122 Is Friend of is Stated and in** | “is friend of links” kaydı, “stated” bayrağı etkin ve “friend of is in” bayrağı etkin ise “friend of is stated and in” sayılır. |
| **DR-123 Conclusion Count** | “is friend of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “friend of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-124 Stated Count** | “is friend of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “friend of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-125 Name** | “has home link” kaydının “name” alanı, “subject label” alanı, ardından “ has home ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-126 Has Home is in** | “has home link” kaydının “has home is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “home is in” sahibi ise doğrudur. |
| **DR-127 Has Home Holds** | “has home link” kaydı, “stated” bayrağı etkin ve “home is in” bayrağı etkin ise “home holds” sahibi sayılır. |
| **DR-128 Keeps House At is in** | “has home link” kaydının “keeps house at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-129 Subproperty is on** | “has home link” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-130 Keeps House At Holds** | “has home link” kaydı, “stated” bayrağı etkin, “home is in” bayrağı etkin, “keeps house at is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “keeps house at holds” koşulunu sağlamış sayılır. |
| **DR-131 Lives At is in** | “has home link” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-132 Lives At Holds** | “has home link” kaydı, “stated” bayrağı etkin, “home is in” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-133 Has Home is Concluded** | “has home link” kaydı, “home holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “home is concluded” sahibi sayılır. |
| **DR-134 Subject Label** | “has home link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-135 Object Label** | “has home link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-136 Has Home is Stated and in** | “has home link” kaydı, “stated” bayrağı etkin ve “home is in” bayrağı etkin ise “home is stated and in” sahibi sayılır. |
| **DR-137 Conclusion Count** | “has home link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “home is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-138 Stated Count** | “has home link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “home is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-139 Name** | “is spouse of links” kaydının “name” alanı, “subject label” alanı, ardından “ is spouse of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-140 Is Spouse of is in** | “is spouse of links” kaydının “is spouse of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “spouse of is in” ise doğrudur. |
| **DR-141 Is Spouse of Stated Here** | “is spouse of links” kaydı, “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin ise “spouse of stated here” sayılır. |
| **DR-142 Symmetric is on** | “is spouse of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-143 Is Spouse of Holds Reversed** | “is spouse of links” kaydı, “stated” bayrağı etkin, “spouse of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “spouse of holds reversed” sayılır. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | “is spouse of links” kaydının “is spouse of from is spouse of links reversed count” alanı, “is spouse of links” kaydıyla ilişkili “is spouse of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-145 Is Spouse of Holds** | “is spouse of links” kaydı, “spouse of stated here” bayrağı etkin veya “is spouse of from is spouse of links reversed count” alanı 0 değerinden büyük ise “spouse of holds” sayılır. |
| **DR-146 Is Spouse of is Concluded** | “is spouse of links” kaydı, “spouse of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “spouse of is concluded” sayılır. |
| **DR-147 Subject Label** | “is spouse of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-148 Object Label** | “is spouse of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-149 Is Spouse of is Stated and in** | “is spouse of links” kaydı, “stated” bayrağı etkin ve “spouse of is in” bayrağı etkin ise “spouse of is stated and in” sayılır. |
| **DR-150 Conclusion Count** | “is spouse of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “spouse of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-151 Stated Count** | “is spouse of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “spouse of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-152 Name** | “parent home link” kaydının “name” alanı, “subject label” alanı, ardından “ lives at a parent's home ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-153 Parent Home is in** | “parent home link” kaydının “parent home is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-154 Parent Home Stated Here** | “parent home link” kaydı, “stated” bayrağı etkin ve “parent home is in” bayrağı etkin ise “parent home stated here” olarak işaretlenir. |
| **DR-155 Parent Home From Parent Home Paths Count** | “parent home link” kaydının “parent home from parent home paths count” alanı, “parent home link” kaydıyla ilişkili “parent home paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-156 Parent Home Holds** | “parent home link” kaydı, “parent home stated here” bayrağı etkin veya “parent home from parent home paths count” alanı 0 değerinden büyük ise “parent home holds” olarak işaretlenir. |
| **DR-157 Lives At is in** | “parent home link” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-158 Subproperty is on** | “parent home link” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-159 Lives At Holds** | “parent home link” kaydı, “stated” bayrağı etkin, “lives at is in” bayrağı etkin, “parent home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-160 Parent Home is Concluded** | “parent home link” kaydı, “parent home holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “parent home is concluded” olarak işaretlenir. |
| **DR-161 Subject Label** | “parent home link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-162 Object Label** | “parent home link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-163 Parent Home is Stated and in** | “parent home link” kaydı, “stated” bayrağı etkin ve “parent home is in” bayrağı etkin ise “parent home is stated and in” olarak işaretlenir. |
| **DR-164 Conclusion Count** | “parent home link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “parent home is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-165 Stated Count** | “parent home link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “parent home is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-166 Name** | “spouse home link” kaydının “name” alanı, “subject label” alanı, ardından “ lives at their spouse's home ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-167 Spouse Home is in** | “spouse home link” kaydının “spouse home is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-168 Spouse Home Stated Here** | “spouse home link” kaydı, “stated” bayrağı etkin ve “spouse home is in” bayrağı etkin ise “spouse home stated here” olarak işaretlenir. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | “spouse home link” kaydının “spouse home from spouse home paths count” alanı, “spouse home link” kaydıyla ilişkili “spouse home paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-170 Spouse Home Holds** | “spouse home link” kaydı, “spouse home stated here” bayrağı etkin veya “spouse home from spouse home paths count” alanı 0 değerinden büyük ise “spouse home holds” olarak işaretlenir. |
| **DR-171 Keeps House At is in** | “spouse home link” kaydının “keeps house at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-172 Subproperty is on** | “spouse home link” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-173 Keeps House At Holds** | “spouse home link” kaydı, “stated” bayrağı etkin, “keeps house at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “keeps house at holds” koşulunu sağlamış sayılır. |
| **DR-174 Lives At is in** | “spouse home link” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-175 Lives At Holds** | “spouse home link” kaydı, “stated” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-176 Spouse Home is Concluded** | “spouse home link” kaydı, “spouse home holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “spouse home is concluded” olarak işaretlenir. |
| **DR-177 Subject Label** | “spouse home link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-178 Object Label** | “spouse home link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-179 Spouse Home is Stated and in** | “spouse home link” kaydı, “stated” bayrağı etkin ve “spouse home is in” bayrağı etkin ise “spouse home is stated and in” olarak işaretlenir. |
| **DR-180 Conclusion Count** | “spouse home link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “spouse home is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-181 Stated Count** | “spouse home link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “spouse home is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-182 Name** | “attends link” kaydının “name” alanı, “subject label” alanı, ardından “ attends ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-183 Attends is in** | “attends link” kaydının “attends is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-184 Attends Holds** | “attends link” kaydı, “stated” bayrağı etkin ve “attends is in” bayrağı etkin ise “attends holds” koşulunu sağlamış sayılır. |
| **DR-185 Subject is Student** | “attends link” kaydının “subject is student” alanı, “subject” alanı üzerinden bağlı kayıt “student” ise doğrudur. |
| **DR-186 Object is Big School** | “attends link” kaydının “object is big school” alanı, “object” alanı üzerinden bağlı kayıt “big school” ise doğrudur. |
| **DR-187 Attends is Concluded** | “attends link” kaydı, “attends holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “attends is concluded” koşulunu sağlamış sayılır. |
| **DR-188 Subject Label** | “attends link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-189 Object Label** | “attends link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-190 Attends is Stated and in** | “attends link” kaydı, “stated” bayrağı etkin ve “attends is in” bayrağı etkin ise “attends is stated and in” koşulunu sağlamış sayılır. |
| **DR-191 Conclusion Count** | “attends link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “attends is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-192 Stated Count** | “attends link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “attends is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-193 Name** | “is ancestor of links” kaydının “name” alanı, “subject label” alanı, ardından “ is ancestor of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-194 Is Ancestor of is in** | “is ancestor of links” kaydının “is ancestor of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “ancestor of is in” ise doğrudur. |
| **DR-195 Is Ancestor of Stated Here** | “is ancestor of links” kaydı, “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin ise “ancestor of stated here” sayılır. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | “is ancestor of links” kaydının “is ancestor of from is parent of links count” alanı, “is ancestor of links” kaydıyla ilişkili “is parent of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-197 Holds Directly** | “is ancestor of links” kaydı, “ancestor of stated here” bayrağı etkin veya “is ancestor of from is parent of links count” alanı 0 değerinden büyük ise “holds directly” koşulunu sağlamış sayılır. |
| **DR-198 Is Ancestor of Reach Count** | “is ancestor of links” kaydının “is ancestor of reach count” alanı, “is ancestor of links” kaydıyla ilişkili “vw is ancestor of links closure where holds directly” kayıtlarının sayısı olarak belirlenir. |
| **DR-199 Transitive is on** | “is ancestor of links” kaydının “transitive is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-200 Is Ancestor of Holds** | “is ancestor of links” kaydı, “holds directly” bayrağı etkin veya (“transitive is on” bayrağı etkin ve “is ancestor of reach count” alanı 0 değerinden büyük) ise “ancestor of holds” sayılır. |
| **DR-201 Is Ancestor of is Concluded** | “is ancestor of links” kaydı, “ancestor of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “ancestor of is concluded” sayılır. |
| **DR-202 Subject Label** | “is ancestor of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-203 Object Label** | “is ancestor of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-204 Is Ancestor of is Stated and in** | “is ancestor of links” kaydı, “stated” bayrağı etkin ve “ancestor of is in” bayrağı etkin ise “ancestor of is stated and in” sayılır. |
| **DR-205 Conclusion Count** | “is ancestor of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “ancestor of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-206 Stated Count** | “is ancestor of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “ancestor of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-207 Name** | “keeps house at link” kaydının “name” alanı, “subject label” alanı, ardından “ keeps house at ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-208 Keeps House At is in** | “keeps house at link” kaydının “keeps house at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-209 Keeps House At Stated Here** | “keeps house at link” kaydı, “stated” bayrağı etkin ve “keeps house at is in” bayrağı etkin ise “keeps house at stated here” koşulunu sağlamış sayılır. |
| **DR-210 Keeps House At From Has Home Links Count** | “keeps house at link” kaydının “keeps house at from has home links count” alanı, “keeps house at link” kaydıyla ilişkili “has home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-211 Keeps House At From Spouse Home Links Count** | “keeps house at link” kaydının “keeps house at from spouse home links count” alanı, “keeps house at link” kaydıyla ilişkili “spouse home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | “keeps house at link” kaydının “keeps house at from spouse home paths count” alanı, “keeps house at link” kaydıyla ilişkili “spouse home paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-213 Keeps House At Holds** | “keeps house at link” kaydı, “keeps house at stated here” bayrağı etkin, “keeps house at from has home links count” alanı 0 değerinden büyük, “keeps house at from spouse home links count” alanı 0 değerinden büyük veya “keeps house at from spouse home paths count” alanı 0 değerinden büyük ise “keeps house at holds” koşulunu sağlamış sayılır. |
| **DR-214 Lives At is in** | “keeps house at link” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-215 Subproperty is on** | “keeps house at link” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-216 Lives At Holds** | “keeps house at link” kaydı, “stated” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-217 Keeps House At is Concluded** | “keeps house at link” kaydı, “keeps house at holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “keeps house at is concluded” koşulunu sağlamış sayılır. |
| **DR-218 Subject Label** | “keeps house at link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-219 Object Label** | “keeps house at link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-220 Keeps House At is Stated and in** | “keeps house at link” kaydı, “stated” bayrağı etkin ve “keeps house at is in” bayrağı etkin ise “keeps house at is stated and in” koşulunu sağlamış sayılır. |
| **DR-221 Conclusion Count** | “keeps house at link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “keeps house at is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-222 Stated Count** | “keeps house at link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “keeps house at is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-223 Name** | “is grandparent of links” kaydının “name” alanı, “subject label” alanı, ardından “ is grandparent of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-224 Is Grandparent of is in** | “is grandparent of links” kaydının “is grandparent of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğrudur. |
| **DR-225 Is Grandparent of Stated Here** | “is grandparent of links” kaydı, “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin ise “grandparent of stated here” sayılır. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | “is grandparent of links” kaydının “is grandparent of from is grandparent of paths count” alanı, “is grandparent of links” kaydıyla ilişkili “is grandparent of paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-227 Is Grandparent of Holds** | “is grandparent of links” kaydı, “grandparent of stated here” bayrağı etkin veya “is grandparent of from is grandparent of paths count” alanı 0 değerinden büyük ise “grandparent of holds” sayılır. |
| **DR-228 Is Grandparent of is Concluded** | “is grandparent of links” kaydı, “grandparent of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “grandparent of is concluded” sayılır. |
| **DR-229 Subject Label** | “is grandparent of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-230 Object Label** | “is grandparent of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-231 Is Grandparent of is Stated and in** | “is grandparent of links” kaydı, “stated” bayrağı etkin ve “grandparent of is in” bayrağı etkin ise “grandparent of is stated and in” sayılır. |
| **DR-232 Conclusion Count** | “is grandparent of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “grandparent of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-233 Stated Count** | “is grandparent of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “grandparent of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-234 Name** | “is sibling of links” kaydının “name” alanı, “subject label” alanı, ardından “ is sibling of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-235 Is Sibling of is in** | “is sibling of links” kaydının “is sibling of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “sibling of is in” ise doğrudur. |
| **DR-236 Is Sibling of Stated Here** | “is sibling of links” kaydı, “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin ise “sibling of stated here” sayılır. |
| **DR-237 Symmetric is on** | “is sibling of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-238 Is Sibling of Holds Reversed** | “is sibling of links” kaydı, “stated” bayrağı etkin, “sibling of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “sibling of holds reversed” sayılır. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | “is sibling of links” kaydının “is sibling of from is sibling of links reversed count” alanı, “is sibling of links” kaydıyla ilişkili “is sibling of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-240 Is Sibling of Holds** | “is sibling of links” kaydı, “sibling of stated here” bayrağı etkin veya “is sibling of from is sibling of links reversed count” alanı 0 değerinden büyük ise “sibling of holds” sayılır. |
| **DR-241 Is Sibling of is Concluded** | “is sibling of links” kaydı, “sibling of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “sibling of is concluded” sayılır. |
| **DR-242 Subject Label** | “is sibling of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-243 Object Label** | “is sibling of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-244 Is Sibling of is Stated and in** | “is sibling of links” kaydı, “stated” bayrağı etkin ve “sibling of is in” bayrağı etkin ise “sibling of is stated and in” sayılır. |
| **DR-245 Conclusion Count** | “is sibling of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “sibling of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-246 Stated Count** | “is sibling of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “sibling of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-247 Name** | “lives at link” kaydının “name” alanı, “subject label” alanı, ardından “ lives at ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-248 Lives At is in** | “lives at link” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-249 Lives At Stated Here** | “lives at link” kaydı, “stated” bayrağı etkin ve “lives at is in” bayrağı etkin ise “lives at stated here” koşulunu sağlamış sayılır. |
| **DR-250 Lives At From Has Home Links Count** | “lives at link” kaydının “lives at from has home links count” alanı, “lives at link” kaydıyla ilişkili “has home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-251 Lives At From Keeps House At Links Count** | “lives at link” kaydının “lives at from keeps house at links count” alanı, “lives at link” kaydıyla ilişkili “keeps house at links” kayıtlarının sayısı olarak belirlenir. |
| **DR-252 Lives At From Parent Home Links Count** | “lives at link” kaydının “lives at from parent home links count” alanı, “lives at link” kaydıyla ilişkili “parent home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-253 Lives At From Parent Home Paths Count** | “lives at link” kaydının “lives at from parent home paths count” alanı, “lives at link” kaydıyla ilişkili “parent home paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-254 Lives At From Spouse Home Links Count** | “lives at link” kaydının “lives at from spouse home links count” alanı, “lives at link” kaydıyla ilişkili “spouse home links” kayıtlarının sayısı olarak belirlenir. |
| **DR-255 Lives At From Spouse Home Paths Count** | “lives at link” kaydının “lives at from spouse home paths count” alanı, “lives at link” kaydıyla ilişkili “spouse home paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-256 Lives At Holds** | “lives at link” kaydı, “lives at stated here” bayrağı etkin, “lives at from has home links count” alanı 0 değerinden büyük, “lives at from keeps house at links count” alanı 0 değerinden büyük, “lives at from parent home links count” alanı 0 değerinden büyük, “lives at from parent home paths count” alanı 0 değerinden büyük, “lives at from spouse home links count” alanı 0 değerinden büyük veya “lives at from spouse home paths count” alanı 0 değerinden büyük ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-257 Lives At is Concluded** | “lives at link” kaydı, “lives at holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “lives at is concluded” koşulunu sağlamış sayılır. |
| **DR-258 Subject Label** | “lives at link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-259 Object Label** | “lives at link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-260 Lives At is Stated and in** | “lives at link” kaydı, “stated” bayrağı etkin ve “lives at is in” bayrağı etkin ise “lives at is stated and in” koşulunu sağlamış sayılır. |
| **DR-261 Conclusion Count** | “lives at link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “lives at is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-262 Stated Count** | “lives at link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “lives at is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-263 Name** | “teaches at link” kaydının “name” alanı, “subject label” alanı, ardından “ teaches at ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-264 Teaches At is in** | “teaches at link” kaydının “teaches at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-265 Teaches At Stated Here** | “teaches at link” kaydı, “stated” bayrağı etkin ve “teaches at is in” bayrağı etkin ise “teaches at stated here” koşulunu sağlamış sayılır. |
| **DR-266 Teaches At From Teaches At Paths Count** | “teaches at link” kaydının “teaches at from teaches at paths count” alanı, “teaches at link” kaydıyla ilişkili “teaches at paths” kayıtlarının sayısı olarak belirlenir. |
| **DR-267 Teaches At Holds** | “teaches at link” kaydı, “teaches at stated here” bayrağı etkin veya “teaches at from teaches at paths count” alanı 0 değerinden büyük ise “teaches at holds” koşulunu sağlamış sayılır. |
| **DR-268 Teaches At is Concluded** | “teaches at link” kaydı, “teaches at holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “teaches at is concluded” koşulunu sağlamış sayılır. |
| **DR-269 Subject Label** | “teaches at link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-270 Object Label** | “teaches at link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-271 Teaches At is Stated and in** | “teaches at link” kaydı, “stated” bayrağı etkin ve “teaches at is in” bayrağı etkin ise “teaches at is stated and in” koşulunu sağlamış sayılır. |
| **DR-272 Conclusion Count** | “teaches at link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “teaches at is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-273 Stated Count** | “teaches at link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “teaches at is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-274 Name** | “is classmate of links” kaydının “name” alanı, “subject label” alanı, ardından “ is classmate of ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-275 Is Classmate of is in** | “is classmate of links” kaydının “is classmate of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “classmate of is in” ise doğrudur. |
| **DR-276 Is Classmate of Stated Here** | “is classmate of links” kaydı, “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin ise “classmate of stated here” sayılır. |
| **DR-277 Symmetric is on** | “is classmate of links” kaydının “symmetric is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-278 Is Classmate of Holds Reversed** | “is classmate of links” kaydı, “stated” bayrağı etkin, “classmate of is in” bayrağı etkin, “symmetric is on” bayrağı etkin ve “subject” alanı “object” alanı değerine eşit değil ise “classmate of holds reversed” sayılır. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | “is classmate of links” kaydının “is classmate of from is classmate of links reversed count” alanı, “is classmate of links” kaydıyla ilişkili “is classmate of links” kayıtlarının sayısı olarak belirlenir. |
| **DR-280 Is Classmate of Holds** | “is classmate of links” kaydı, “classmate of stated here” bayrağı etkin veya “is classmate of from is classmate of links reversed count” alanı 0 değerinden büyük ise “classmate of holds” sayılır. |
| **DR-281 Is Classmate of is Concluded** | “is classmate of links” kaydı, “classmate of holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “classmate of is concluded” sayılır. |
| **DR-282 Subject Label** | “is classmate of links” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-283 Object Label** | “is classmate of links” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-284 Is Classmate of is Stated and in** | “is classmate of links” kaydı, “stated” bayrağı etkin ve “classmate of is in” bayrağı etkin ise “classmate of is stated and in” sayılır. |
| **DR-285 Conclusion Count** | “is classmate of links” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “classmate of is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-286 Stated Count** | “is classmate of links” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “classmate of is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-287 Name** | “plays at link” kaydının “name” alanı, “subject label” alanı, ardından “ plays at ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-288 Plays At is in** | “plays at link” kaydının “plays at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-289 Plays At Holds** | “plays at link” kaydı, “stated” bayrağı etkin ve “plays at is in” bayrağı etkin ise “plays at holds” koşulunu sağlamış sayılır. |
| **DR-290 Plays At is Concluded** | “plays at link” kaydı, “plays at holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “plays at is concluded” koşulunu sağlamış sayılır. |
| **DR-291 Subject Label** | “plays at link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-292 Object Label** | “plays at link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-293 Plays At is Stated and in** | “plays at link” kaydı, “stated” bayrağı etkin ve “plays at is in” bayrağı etkin ise “plays at is stated and in” koşulunu sağlamış sayılır. |
| **DR-294 Conclusion Count** | “plays at link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “plays at is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-295 Stated Count** | “plays at link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “plays at is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-296 Name** | “teaches link” kaydının “name” alanı, “subject label” alanı, ardından “ teaches ”, ardından “object label” alanı olarak hesaplanır. |
| **DR-297 Teaches is in** | “teaches link” kaydının “teaches is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-298 Teaches Holds** | “teaches link” kaydı, “stated” bayrağı etkin ve “teaches is in” bayrağı etkin ise “teaches holds” koşulunu sağlamış sayılır. |
| **DR-299 Teaches is Concluded** | “teaches link” kaydı, “teaches holds” bayrağı etkin ve “stated” bayrağı etkin değil ise “teaches is concluded” koşulunu sağlamış sayılır. |
| **DR-300 Subject Label** | “teaches link” kaydının “subject label” alanı, “subject” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-301 Object Label** | “teaches link” kaydının “object label” alanı, “object” alanı üzerinden bağlı kaydın “name” alanından alınır. |
| **DR-302 Teaches is Stated and in** | “teaches link” kaydı, “stated” bayrağı etkin ve “teaches is in” bayrağı etkin ise “teaches is stated and in” koşulunu sağlamış sayılır. |
| **DR-303 Conclusion Count** | “teaches link” kaydının “conclusion count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “teaches is concluded” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-304 Stated Count** | “teaches link” kaydının “stated count” alanı, aşağıdaki öncelik sırasına göre belirlenir:<br>1. “teaches is stated and in” bayrağı etkin ise 1;<br>2. diğer tüm durumlarda 0. |
| **DR-305 World Now** | “reasoning” kaydının “world now” alanı, “clock instant” alanı boş değil ise “clock is running” bayrağı etkin ve “clock set at” alanı boş değil ise “clock instant” alanı değerinden 0 ondalık basamağa yuvarlanmış “clock set at” alanı ile geçerli tarih ve saat arasındaki saniye sayısı çarpı “clock speed” alanı saniye sonrası, diğer tüm durumlarda “clock instant” alanı, diğer tüm durumlarda boş değer olarak hesaplanır. ⚠︎ mekanik <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | “reasoning” kaydının “attends links conclusion count” alanı, “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-307 Attends Links Stated Count** | “reasoning” kaydının “attends links stated count” alanı, “reasoning” kaydıyla ilişkili “attends links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-308 Has Home Links Conclusion Count** | “reasoning” kaydının “has home links conclusion count” alanı, “reasoning” kaydıyla ilişkili “has home links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-309 Has Home Links Stated Count** | “reasoning” kaydının “has home links stated count” alanı, “reasoning” kaydıyla ilişkili “has home links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-310 Individuals Conclusion Count** | “reasoning” kaydının “individuals conclusion count” alanı, “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-311 Individuals Contradiction Count** | “reasoning” kaydının “individuals contradiction count” alanı, “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “contradiction count” değeri olarak belirlenir. |
| **DR-312 Individuals Stated Count** | “reasoning” kaydının “individuals stated count” alanı, “reasoning” kaydıyla ilişkili “individuals” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-313 Is Ancestor of Links Conclusion Count** | “reasoning” kaydının “is ancestor of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-314 Is Ancestor of Links Stated Count** | “reasoning” kaydının “is ancestor of links stated count” alanı, “reasoning” kaydıyla ilişkili “is ancestor of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-315 Is Classmate of Links Conclusion Count** | “reasoning” kaydının “is classmate of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-316 Is Classmate of Links Stated Count** | “reasoning” kaydının “is classmate of links stated count” alanı, “reasoning” kaydıyla ilişkili “is classmate of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-317 Is Friend of Links Conclusion Count** | “reasoning” kaydının “is friend of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-318 Is Friend of Links Stated Count** | “reasoning” kaydının “is friend of links stated count” alanı, “reasoning” kaydıyla ilişkili “is friend of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-319 Is Grandparent of Links Conclusion Count** | “reasoning” kaydının “is grandparent of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-320 Is Grandparent of Links Stated Count** | “reasoning” kaydının “is grandparent of links stated count” alanı, “reasoning” kaydıyla ilişkili “is grandparent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-321 Is Parent of Links Conclusion Count** | “reasoning” kaydının “is parent of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-322 Is Parent of Links Contradiction Count** | “reasoning” kaydının “is parent of links contradiction count” alanı, “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “contradiction count” değeri olarak belirlenir. |
| **DR-323 Is Parent of Links Stated Count** | “reasoning” kaydının “is parent of links stated count” alanı, “reasoning” kaydıyla ilişkili “is parent of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-324 Is Sibling of Links Conclusion Count** | “reasoning” kaydının “is sibling of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-325 Is Sibling of Links Stated Count** | “reasoning” kaydının “is sibling of links stated count” alanı, “reasoning” kaydıyla ilişkili “is sibling of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-326 Is Spouse of Links Conclusion Count** | “reasoning” kaydının “is spouse of links conclusion count” alanı, “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-327 Is Spouse of Links Stated Count** | “reasoning” kaydının “is spouse of links stated count” alanı, “reasoning” kaydıyla ilişkili “is spouse of links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-328 Keeps House At Links Conclusion Count** | “reasoning” kaydının “keeps house at links conclusion count” alanı, “reasoning” kaydıyla ilişkili “keeps house at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-329 Keeps House At Links Stated Count** | “reasoning” kaydının “keeps house at links stated count” alanı, “reasoning” kaydıyla ilişkili “keeps house at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-330 Lives At Links Conclusion Count** | “reasoning” kaydının “lives at links conclusion count” alanı, “reasoning” kaydıyla ilişkili “lives at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-331 Lives At Links Stated Count** | “reasoning” kaydının “lives at links stated count” alanı, “reasoning” kaydıyla ilişkili “lives at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-332 Parent Home Links Conclusion Count** | “reasoning” kaydının “parent home links conclusion count” alanı, “reasoning” kaydıyla ilişkili “parent home links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-333 Parent Home Links Stated Count** | “reasoning” kaydının “parent home links stated count” alanı, “reasoning” kaydıyla ilişkili “parent home links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-334 Plays At Links Conclusion Count** | “reasoning” kaydının “plays at links conclusion count” alanı, “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-335 Plays At Links Stated Count** | “reasoning” kaydının “plays at links stated count” alanı, “reasoning” kaydıyla ilişkili “plays at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-336 Spouse Home Links Conclusion Count** | “reasoning” kaydının “spouse home links conclusion count” alanı, “reasoning” kaydıyla ilişkili “spouse home links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-337 Spouse Home Links Stated Count** | “reasoning” kaydının “spouse home links stated count” alanı, “reasoning” kaydıyla ilişkili “spouse home links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-338 Teaches At Links Conclusion Count** | “reasoning” kaydının “teaches at links conclusion count” alanı, “reasoning” kaydıyla ilişkili “teaches at links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-339 Teaches At Links Stated Count** | “reasoning” kaydının “teaches at links stated count” alanı, “reasoning” kaydıyla ilişkili “teaches at links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-340 Teaches Links Conclusion Count** | “reasoning” kaydının “teaches links conclusion count” alanı, “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “conclusion count” değeri olarak belirlenir. |
| **DR-341 Teaches Links Stated Count** | “reasoning” kaydının “teaches links stated count” alanı, “reasoning” kaydıyla ilişkili “teaches links” kayıtları üzerinden hesaplanan toplam “stated count” değeri olarak belirlenir. |
| **DR-342 Bandstand Member Count** | “reasoning” kaydının “bandstand member count” alanı, “reasoning” kaydıyla ilişkili, “bandstand” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-343 Big School Member Count** | “reasoning” kaydının “big school member count” alanı, “reasoning” kaydıyla ilişkili, “big school” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-344 Big School Student Member Count** | “reasoning” kaydının “big school student member count” alanı, “reasoning” kaydıyla ilişkili, “big school student” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-345 Building Member Count** | “reasoning” kaydının “building member count” alanı, “reasoning” kaydıyla ilişkili, “building” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-346 Child At Home Member Count** | “reasoning” kaydının “child at home member count” alanı, “reasoning” kaydıyla ilişkili, “child at home” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-347 Empty Building Member Count** | “reasoning” kaydının “empty building member count” alanı, “reasoning” kaydıyla ilişkili, “empty building” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-348 Has No Home Stated Member Count** | “reasoning” kaydının “has no home stated member count” alanı, “reasoning” kaydıyla ilişkili, “has no home stated” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-349 House Member Count** | “reasoning” kaydının “house member count” alanı, “reasoning” kaydıyla ilişkili, “house” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-350 Juggles Member Count** | “reasoning” kaydının “juggles member count” alanı, “reasoning” kaydıyla ilişkili, “juggles” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-351 Not a Parent Member Count** | “reasoning” kaydının “not a parent member count” alanı, “reasoning” kaydıyla ilişkili, “not a parent” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-352 Person Member Count** | “reasoning” kaydının “person member count” alanı, “reasoning” kaydıyla ilişkili, “person” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-353 School Member Count** | “reasoning” kaydının “school member count” alanı, “reasoning” kaydıyla ilişkili, “school” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-354 Student Member Count** | “reasoning” kaydının “student member count” alanı, “reasoning” kaydıyla ilişkili, “student” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-355 Teacher Member Count** | “reasoning” kaydının “teacher member count” alanı, “reasoning” kaydıyla ilişkili, “teacher” olan “individuals” kayıtlarının sayısı olarak belirlenir. |
| **DR-356 Count of Stated Facts** | “reasoning” kaydının “count of stated facts” alanı, “attends links stated count” alanı artı “has home links stated count” alanı artı “individuals stated count” alanı artı “is ancestor of links stated count” alanı artı “is classmate of links stated count” alanı artı “is friend of links stated count” alanı artı “is grandparent of links stated count” alanı artı “is parent of links stated count” alanı artı “is sibling of links stated count” alanı artı “is spouse of links stated count” alanı artı “keeps house at links stated count” alanı artı “lives at links stated count” alanı artı “parent home links stated count” alanı artı “plays at links stated count” alanı artı “spouse home links stated count” alanı artı “teaches at links stated count” alanı artı “teaches links stated count” alanı olarak hesaplanır. |
| **DR-357 Count of Conclusions** | “reasoning” kaydının “count of conclusions” alanı, “attends links conclusion count” alanı artı “has home links conclusion count” alanı artı “individuals conclusion count” alanı artı “is ancestor of links conclusion count” alanı artı “is classmate of links conclusion count” alanı artı “is friend of links conclusion count” alanı artı “is grandparent of links conclusion count” alanı artı “is parent of links conclusion count” alanı artı “is sibling of links conclusion count” alanı artı “is spouse of links conclusion count” alanı artı “keeps house at links conclusion count” alanı artı “lives at links conclusion count” alanı artı “parent home links conclusion count” alanı artı “plays at links conclusion count” alanı artı “spouse home links conclusion count” alanı artı “teaches at links conclusion count” alanı artı “teaches links conclusion count” alanı olarak hesaplanır. |
| **DR-358 Count of Contradictions** | “reasoning” kaydının “count of contradictions” alanı, “individuals contradiction count” alanı artı “is parent of links contradiction count” alanı olarak hesaplanır. |
| **DR-359 Count of Violations** | “reasoning” kaydının “count of violations” alanı, 0 olarak hesaplanır. |
| **DR-360 Is Consistent** | “reasoning” kaydı, “count of contradictions” alanı 0 değerine eşit ve “count of violations” alanı 0 değerine eşit ise “consistent” sayılır. |
| **DR-361 Count of Unsatisfiable Classes** | “reasoning” kaydının “count of unsatisfiable classes” alanı, 0 olarak hesaplanır. |
| **DR-362 Name** | “is grandparent of paths” kaydının “name” alanı, “path start label” alanı, ardından “ is grandparent of ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı olarak hesaplanır. |
| **DR-363 Path Start** | “is grandparent of paths” kaydının “path start” alanı, “upper” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-364 Middle** | “is grandparent of paths” kaydının “middle” alanı, “upper” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-365 Lower Start** | “is grandparent of paths” kaydının “lower start” alanı, “lower” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-366 Path End** | “is grandparent of paths” kaydının “path end” alanı, “lower” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-367 Upper Holds** | “is grandparent of paths” kaydının “upper holds” alanı, “upper” alanı üzerinden bağlı kayıt “parent of holds” ise doğrudur. |
| **DR-368 Lower Holds** | “is grandparent of paths” kaydının “lower holds” alanı, “lower” alanı üzerinden bağlı kayıt “parent of holds” ise doğrudur. |
| **DR-369 Meets** | “is grandparent of paths” kaydı, “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil ise “meets” koşulunu sağlamış sayılır. |
| **DR-370 Chain is on** | “is grandparent of paths” kaydının “chain is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-371 Holds** | “is grandparent of paths” kaydı, “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin ise “holds” koşulunu sağlamış sayılır. |
| **DR-372 Is Grandparent of is in** | “is grandparent of paths” kaydının “is grandparent of is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “grandparent of is in” ise doğrudur. |
| **DR-373 Is Grandparent of Holds** | “is grandparent of paths” kaydı, “holds” bayrağı etkin ve “grandparent of is in” bayrağı etkin ise “grandparent of holds” sayılır. |
| **DR-374 Path Start Label** | “is grandparent of paths” kaydının “path start label” alanı, “upper” alanı üzerinden bağlı kaydın “subject label” alanından alınır. |
| **DR-375 Middle Label** | “is grandparent of paths” kaydının “middle label” alanı, “upper” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-376 Path End Label** | “is grandparent of paths” kaydının “path end label” alanı, “lower” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-377 Name** | “spouse home path” kaydının “name” alanı, “path start label” alanı, ardından “ lives at their spouse's home ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı olarak hesaplanır. |
| **DR-378 Path Start** | “spouse home path” kaydının “path start” alanı, “upper” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-379 Middle** | “spouse home path” kaydının “middle” alanı, “upper” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-380 Lower Start** | “spouse home path” kaydının “lower start” alanı, “lower” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-381 Path End** | “spouse home path” kaydının “path end” alanı, “lower” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-382 Upper Holds** | “spouse home path” kaydının “upper holds” alanı, “upper” alanı üzerinden bağlı kayıt “spouse of holds” ise doğrudur. |
| **DR-383 Lower Holds** | “spouse home path” kaydının “lower holds” alanı, “lower” alanı üzerinden bağlı kayıt “home holds” sahibi ise doğrudur. |
| **DR-384 Meets** | “spouse home path” kaydı, “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil ise “meets” koşulunu sağlamış sayılır. |
| **DR-385 Chain is on** | “spouse home path” kaydının “chain is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-386 Start is Has No Home Stated** | “spouse home path” kaydının “start is has no home stated” alanı, “path start” alanı üzerinden bağlı kayıt “has no home stated” ise doğrudur. |
| **DR-387 Holds** | “spouse home path” kaydı, “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin, “lower holds” bayrağı etkin ve “start is has no home stated” bayrağı etkin ise “holds” koşulunu sağlamış sayılır. |
| **DR-388 Spouse Home is in** | “spouse home path” kaydının “spouse home is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-389 Spouse Home Holds** | “spouse home path” kaydı, “holds” bayrağı etkin ve “spouse home is in” bayrağı etkin ise “spouse home holds” olarak işaretlenir. |
| **DR-390 Keeps House At is in** | “spouse home path” kaydının “keeps house at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-391 Subproperty is on** | “spouse home path” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-392 Keeps House At Holds** | “spouse home path” kaydı, “holds” bayrağı etkin, “keeps house at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “path start” alanı “path end” alanı değerine eşit değil ise “keeps house at holds” koşulunu sağlamış sayılır. |
| **DR-393 Lives At is in** | “spouse home path” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-394 Lives At Holds** | “spouse home path” kaydı, “holds” bayrağı etkin, “keeps house at is in” bayrağı etkin, “lives at is in” bayrağı etkin, “spouse home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “path start” alanı “path end” alanı değerine eşit değil ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-395 Path Start Label** | “spouse home path” kaydının “path start label” alanı, “upper” alanı üzerinden bağlı kaydın “subject label” alanından alınır. |
| **DR-396 Middle Label** | “spouse home path” kaydının “middle label” alanı, “upper” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-397 Path End Label** | “spouse home path” kaydının “path end label” alanı, “lower” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-398 Name** | “parent home path” kaydının “name” alanı, “path start label” alanı, ardından “ lives at a parent's home ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı olarak hesaplanır. |
| **DR-399 Path Start** | “parent home path” kaydının “path start” alanı, “upper” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-400 Middle** | “parent home path” kaydının “middle” alanı, “upper” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-401 Lower Start** | “parent home path” kaydının “lower start” alanı, “lower” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-402 Path End** | “parent home path” kaydının “path end” alanı, “lower” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-403 Upper Holds** | “parent home path” kaydının “upper holds” alanı, “upper” alanı üzerinden bağlı kayıt “child of holds reversed” ise doğrudur. |
| **DR-404 Lower Holds** | “parent home path” kaydının “lower holds” alanı, “lower” alanı üzerinden bağlı kayıt “keeps house at holds” olarak işaretli ise doğrudur. |
| **DR-405 Meets** | “parent home path” kaydı, “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil ise “meets” koşulunu sağlamış sayılır. |
| **DR-406 Chain is on** | “parent home path” kaydının “chain is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-407 Start is Child At Home** | “parent home path” kaydının “start is child at home” alanı, “path start” alanı üzerinden bağlı kayıt “child at home” ise doğrudur. |
| **DR-408 Holds** | “parent home path” kaydı, “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin, “lower holds” bayrağı etkin ve “start is child at home” bayrağı etkin ise “holds” koşulunu sağlamış sayılır. |
| **DR-409 Parent Home is in** | “parent home path” kaydının “parent home is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-410 Parent Home Holds** | “parent home path” kaydı, “holds” bayrağı etkin ve “parent home is in” bayrağı etkin ise “parent home holds” olarak işaretlenir. |
| **DR-411 Lives At is in** | “parent home path” kaydının “lives at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-412 Subproperty is on** | “parent home path” kaydının “subproperty is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-413 Lives At Holds** | “parent home path” kaydı, “holds” bayrağı etkin, “lives at is in” bayrağı etkin, “parent home is in” bayrağı etkin, “subproperty is on” bayrağı etkin ve “path start” alanı “path end” alanı değerine eşit değil ise “lives at holds” koşulunu sağlamış sayılır. |
| **DR-414 Path Start Label** | “parent home path” kaydının “path start label” alanı, “upper” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-415 Middle Label** | “parent home path” kaydının “middle label” alanı, “upper” alanı üzerinden bağlı kaydın “subject label” alanından alınır. |
| **DR-416 Path End Label** | “parent home path” kaydının “path end label” alanı, “lower” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-417 Name** | “teaches at path” kaydının “name” alanı, “path start label” alanı, ardından “ teaches at ”, ardından “path end label” alanı, ardından “ through ”, ardından “middle label” alanı olarak hesaplanır. |
| **DR-418 Path Start** | “teaches at path” kaydının “path start” alanı, “upper” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-419 Middle** | “teaches at path” kaydının “middle” alanı, “upper” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-420 Lower Start** | “teaches at path” kaydının “lower start” alanı, “lower” alanı üzerinden bağlı kaydın “subject” alanından alınır. |
| **DR-421 Path End** | “teaches at path” kaydının “path end” alanı, “lower” alanı üzerinden bağlı kaydın “object” alanından alınır. |
| **DR-422 Upper Holds** | “teaches at path” kaydının “upper holds” alanı, “upper” alanı üzerinden bağlı kayıt “teaches holds” olarak işaretli ise doğrudur. |
| **DR-423 Lower Holds** | “teaches at path” kaydının “lower holds” alanı, “lower” alanı üzerinden bağlı kayıt “attends holds” olarak işaretli ise doğrudur. |
| **DR-424 Meets** | “teaches at path” kaydı, “middle” alanı “lower start” alanı değerine eşit ve “path start” alanı “path end” alanı değerine eşit değil ise “meets” koşulunu sağlamış sayılır. |
| **DR-425 Chain is on** | “teaches at path” kaydının “chain is on” alanı, “reasoning” alanı üzerinden bağlı kayıt “on” ise doğrudur. |
| **DR-426 Holds** | “teaches at path” kaydı, “meets” bayrağı etkin, “chain is on” bayrağı etkin, “upper holds” bayrağı etkin ve “lower holds” bayrağı etkin ise “holds” koşulunu sağlamış sayılır. |
| **DR-427 Teaches At is in** | “teaches at path” kaydının “teaches at is in” alanı, “reasoning” alanı üzerinden bağlı kayıt “in” ise doğrudur. |
| **DR-428 Teaches At Holds** | “teaches at path” kaydı, “holds” bayrağı etkin ve “teaches at is in” bayrağı etkin ise “teaches at holds” koşulunu sağlamış sayılır. |
| **DR-429 Path Start Label** | “teaches at path” kaydının “path start label” alanı, “upper” alanı üzerinden bağlı kaydın “subject label” alanından alınır. |
| **DR-430 Middle Label** | “teaches at path” kaydının “middle label” alanı, “upper” alanı üzerinden bağlı kaydın “object label” alanından alınır. |
| **DR-431 Path End Label** | “teaches at path” kaydının “path end label” alanı, “lower” alanı üzerinden bağlı kaydın “object label” alanından alınır. |

## 5 Şemaya İzlenebilirlik

_İfade sütunu, kuralın Dokümantasyon gösterimindeki tanımıdır —
kural kitabının sakladığı mantığın aynısı, iş okuru için yazılmış biçimiyle._

| Şema öğesi | Tür | İfade |
|----------------|------|------------|
| **Individuals.Name** | formül | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | arama | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | formül | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | özet | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | arama | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formül | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | arama | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | formül | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | özet | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formül | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | arama | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | formül | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | arama | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | özet | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | arama | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | formül | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | özet | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | arama | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | formül | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | arama | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formül | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | arama | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | formül | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | arama | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | formül | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | formül | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | arama | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | formül | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | özet | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | özet | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | özet | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | özet | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | özet | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | özet | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | özet | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | özet | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | özet | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formül | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | formül | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | arama | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | formül | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | formül | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | arama | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formül | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | özet | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | formül | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | formül | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | özet | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | formül | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | formül | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | formül | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | formül | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | özet | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | arama | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formül | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | özet | `Count(HasHomeLinks via Object)` |
| **Individuals.KeepsHouseAtAsObjectCount** | özet | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | özet | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | özet | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | özet | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | formül | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | arama | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | formül | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | arama | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | formül | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | arama | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | formül | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | formül | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formül | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | formül | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | formül | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | formül | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | formül | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formül | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formül | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formül | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | arama | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | formül | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | formül | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | formül | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | formül | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | formül | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | formül | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | formül | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | formül | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | formül | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | formül | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | formül | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | formül | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | formül | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formül | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | arama | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | arama | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | arama | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formül | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formül | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | arama | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formül | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formül | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formül | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | özet | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | arama | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formül | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formül | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formül | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formül | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formül | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formül | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formül | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | arama | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formül | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formül | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | özet | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formül | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formül | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formül | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formül | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formül | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | formül | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | arama | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | formül | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.KeepsHouseAtIsIn** | arama | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | formül | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | formül | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | formül | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | formül | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | formül | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | formül | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formül | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | arama | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formül | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formül | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | özet | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formül | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formül | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formül | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formül | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formül | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **ParentHomeLinks.Name** | formül | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | arama | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | formül | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | özet | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | formül | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | formül | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | formül | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | formül | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | formül | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | formül | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | formül | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | arama | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | formül | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | özet | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | formül | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | arama | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | formül | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | formül | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | formül | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | formül | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | formül | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | formül | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formül | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | arama | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formül | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | arama | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | arama | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formül | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formül | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formül | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formül | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formül | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | arama | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formül | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | özet | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | formül | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | özet | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | arama | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formül | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formül | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formül | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formül | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formül | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **KeepsHouseAtLinks.Name** | formül | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | arama | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | formül | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | özet | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | özet | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | özet | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | formül | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | formül | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | formül | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | formül | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | formül | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | formül | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formül | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | arama | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formül | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | özet | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formül | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formül | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formül | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formül | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formül | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formül | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | arama | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formül | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formül | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | özet | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formül | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formül | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formül | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formül | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formül | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | formül | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | formül | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | özet | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | özet | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | özet | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | özet | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | özet | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | özet | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | formül | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | formül | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | formül | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | formül | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | formül | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | formül | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | arama | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | formül | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | özet | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | formül | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | formül | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | formül | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | formül | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | formül | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formül | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | arama | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formül | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | arama | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formül | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | özet | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formül | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formül | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formül | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formül | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formül | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formül | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | arama | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formül | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formül | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formül | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formül | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formül | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formül | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | arama | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formül | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formül | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | arama | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | arama | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formül | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formül | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formül | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | formül | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | özet | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | özet | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | özet | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | özet | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | özet | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | özet | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | özet | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | özet | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | özet | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | özet | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | özet | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | özet | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | özet | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | özet | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | özet | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | özet | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | özet | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | özet | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | özet | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | özet | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | özet | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | özet | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | özet | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | özet | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | özet | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | özet | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | özet | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | özet | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | özet | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | özet | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | özet | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | özet | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | özet | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | özet | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | özet | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | özet | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | özet | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formül | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formül | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formül | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formül | `0` |
| **Reasoning.IsConsistent** | formül | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | formül | `0` |
| **IsGrandparentOfPaths.Name** | formül | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | arama | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | arama | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | arama | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | arama | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | arama | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | arama | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formül | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | arama | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formül | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | arama | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formül | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | arama | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | arama | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | arama | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **SpouseHomePaths.Name** | formül | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | arama | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | arama | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | arama | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | arama | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | arama | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | arama | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | formül | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | arama | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | arama | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | formül | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | arama | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | formül | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | arama | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | formül | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | formül | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | arama | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | arama | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | arama | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | formül | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | arama | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | arama | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | arama | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | arama | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | arama | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | arama | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | formül | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | arama | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | arama | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | formül | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | arama | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | formül | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | arama | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | arama | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | formül | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | arama | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | arama | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | arama | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | formül | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | arama | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | arama | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | arama | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | arama | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | arama | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | arama | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | formül | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | arama | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | formül | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | arama | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | formül | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | arama | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | arama | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | arama | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross** tarafından geliştirilen, **SBVR** kurallarına uyan bildirimsel iş kuralı gösterimi — yakında geliyor. O zamana kadar bu sayfa olağan dokümantasyonu gösterir. [www.RonRoss.info](https://www.RonRoss.info)
