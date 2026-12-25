# 📘 Effortless Open Worlds, with a rulebook underneath — ドキュメント

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> ルールブックから生成された宣言的ビジネスルールです。以下の各文はビジネス
> ドメインにおける真実を表し、手続きでも命令でもありません。ルールブックの
> 数式が唯一の真実の源であり、本書はその平易な読み下しです。

## 1 ビジネス語彙

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | 優先順位で決定: label が空である場合は individual ID; それ以外の場合は label。 | _The individual's label, or its id when it has none._ |
| Label | 定義済みの属性。 | _Its rdfs:label._ |
| Is Stated Bandstand | 定義済みの属性。 | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | 定義済みの属性。 | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | 定義済みの属性。 | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | 定義済みの属性。 | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | 定義済みの属性。 | _Stated to be a House (rdf:type)._ |
| Is Stated Person | 定義済みの属性。 | _Stated to be a Person (rdf:type)._ |
| Is Stated School | 定義済みの属性。 | _Stated to be a School (rdf:type)._ |
| Is Stated Student | 定義済みの属性。 | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | 定義済みの属性。 | _Stated to be a Teacher (rdf:type)._ |
| See Also | 定義済みの属性。 | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | 定義済みの属性。 | _hasFavoriteColor._ |
| Has Grade Level | 定義済みの属性。 | _hasGradeLevel._ |
| Has Role | 定義済みの属性。 | _hasRole._ |
| House Number | 定義済みの属性。 | _houseNumber._ |
| Is Juggler | 定義済みの属性。 | _isJuggler._ |
| On Street | 定義済みの属性。 | _onStreet._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | 次のすべてが成り立つ: フラグ「bandstand class is in」が設定されているおよびフラグ「stated bandstand」が設定されているとき真。 | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Individualの「attends links」のうち、「Holds」を満たすものの件数。 | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびattends as object count が 0 より大きいとき真。 | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class School is part of the ontology._ |
| Is School | 次のすべてが成り立つ: フラグ「school class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated school」が設定されているまたはフラグ「school by domain」が設定されているとき真。 | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Individualの「attends links」のうち、「Holds」を満たすものの件数。 | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: attends as subject count が 0 より大きい、has grade level に値がある、またはhas role に値があるとき真。 | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class Student is part of the ontology._ |
| Is Student | 次のすべてが成り立つ: フラグ「student class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated student」が設定されているまたはフラグ「student by domain」が設定されているとき真。 | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | リンクされた「reasoning」から取得。 | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Individualの「attends links」のうち、「Holds」を満たすおよび「Subject is Student」であるものの件数。 | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | 次のすべてが成り立つ: フラグ「big school class is in」が設定されているおよび次のすべてが成り立つ: フラグ「school」が設定されているおよびbig school count が big school min size 以上であるとき真。 | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Individualの「attends links」のうち、「Holds」を満たすおよび「Object is Big School」であるものの件数。 | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | 次のすべてが成り立つ: フラグ「big school student class is in」が設定されているおよびbig school student count が 0 より大きいとき真。 | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「school」が設定されているとき真。 | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class Building is part of the ontology._ |
| Is Building | 次のすべてが成り立つ: フラグ「building class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated building」が設定されているまたはフラグ「building by subclass」が設定されているとき真。 | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | 次のすべてが成り立つ: フラグ「child at home class is in」が設定されているおよびフラグ「stated child at home」が設定されているとき真。 | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「child at home itself」が設定されているとき真。 | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | リンクされた「reasoning」が「No Home Stated Class is in」を持つとき真。 | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | 次のすべてが成り立つ: フラグ「no home stated class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated has no home stated」が設定されているまたはフラグ「has no home stated by subclass」が設定されているとき真。 | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Individualの「has home links」のうち、「Home Holds」を持つものの件数。 | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Individualの「is ancestor of links」のうち、「Ancestor of Holds」であるものの件数。 | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Individualの「is friend of links」のうち、「Friend of Holds」であるものの件数。 | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Individualの「is parent of links」のうち、「Parent of Holds」であるものの件数。 | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Individualの「is sibling of links」のうち、「Sibling of Holds」であるものの件数。 | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Individualの「is spouse of links」のうち、「Spouse of Holds」であるものの件数。 | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Individualの「is ancestor of links」のうち、「Ancestor of Holds」であるものの件数。 | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Individualの「is friend of links」のうち、「Friend of Holds」であるものの件数。 | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Individualの「is parent of links」のうち、「Parent of Holds」であるものの件数。 | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: has home as subject count が 0 より大きい、is ancestor of as subject count が 0 より大きい、is friend of as subject count が 0 より大きい、is parent of as subject count が 0 より大きい、is sibling of as subject count が 0 より大きい、is spouse of as subject count が 0 より大きい、is ancestor of as object count が 0 より大きい、is friend of as object count が 0 より大きい、is parent of as object count が 0 より大きい、has favorite color に値がある、またはis juggler、続いて 空文字列 に値があるとき真。 | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「child at home itself」が設定されているとき真。 | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | 次のすべてが成り立つ: フラグ「not a parent class is in」が設定されているおよびフラグ「not a parent by subclass」が設定されているとき真。 | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよび次のいずれかが成り立つ: フラグ「has no home stated itself」が設定されている、フラグ「not a parent itself」が設定されている、またはフラグ「student」が設定されているとき真。 | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class Person is part of the ontology._ |
| Is Person | 次のすべてが成り立つ: フラグ「person class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated person」が設定されている、フラグ「person by domain」が設定されている、またはフラグ「person by subclass」が設定されているとき真。 | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Individualの「has home links」のうち、「Home Holds」を持つものの件数。 | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | 次のすべてが成り立つ: フラグ「person」が設定されているおよびhas no home stated count が 0 であるとき真。 | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | 次のすべてが成り立つ: フラグ「no home stated class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「has no home stated itself」が設定されているまたはフラグ「has no home stated by definition」が設定されているとき真。 | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Individualの「is parent of links」のうち、「Parent of Holds」であるものの件数。 | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | 次のすべてが成り立つ: フラグ「person」が設定されているおよびnot a parent count が 0 であるとき真。 | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | 次のすべてが成り立つ: フラグ「not a parent class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「not a parent itself」が設定されているまたはフラグ「not a parent by definition」が設定されているとき真。 | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | 次のすべてが成り立つ: フラグ「has no home stated」が設定されているおよびフラグ「not a parent」が設定されているとき真。 | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | 次のすべてが成り立つ: フラグ「child at home class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「child at home itself」が設定されているまたはフラグ「child at home by definition」が設定されているとき真。 | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Individualの「attends links」のうち、「Holds」を満たすものの件数。 | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | 次のすべてが成り立つ: フラグ「empty building class is in」が設定されているおよび次のすべてが成り立つ: フラグ「building」が設定されているおよびempty building count が 0 であるとき真。 | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Individualの「has home links」のうち、「Home Holds」を持つものの件数。 | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | Individualの「lives at links」のうち、「At Holds」を満たすものの件数。 | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: has home as object count が 0 より大きい、lives at as object count が 0 より大きい、house number に値がある、またはon street に値があるとき真。 | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class House is part of the ontology._ |
| Is House | 次のすべてが成り立つ: フラグ「house class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated house」が設定されているまたはフラグ「house by domain」が設定されているとき真。 | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | 次のすべてが成り立つ: フラグ「juggles class is in」が設定されているおよび次のすべてが成り立つ: is juggler、続いて 空文字列 に値があるおよびis juggler が 真 であるとき真。 | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | 次のすべてが成り立つ: フラグ「teacher class is in」が設定されているおよびフラグ「stated teacher」が設定されているとき真。 | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | 次のすべてが成り立つ: フラグ「bandstand」が設定されているおよびフラグ「stated bandstand」が設定されていないとき真。 | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | 次のすべてが成り立つ: フラグ「building」が設定されているおよびフラグ「stated building」が設定されていないとき真。 | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | 次のすべてが成り立つ: フラグ「child at home」が設定されているおよびフラグ「stated child at home」が設定されていないとき真。 | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | 次のすべてが成り立つ: フラグ「has no home stated」が設定されているおよびフラグ「stated has no home stated」が設定されていないとき真。 | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | 次のすべてが成り立つ: フラグ「house」が設定されているおよびフラグ「stated house」が設定されていないとき真。 | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | 次のすべてが成り立つ: フラグ「person」が設定されているおよびフラグ「stated person」が設定されていないとき真。 | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | 次のすべてが成り立つ: フラグ「school」が設定されているおよびフラグ「stated school」が設定されていないとき真。 | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | 次のすべてが成り立つ: フラグ「student」が設定されているおよびフラグ「stated student」が設定されていないとき真。 | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | 次のすべてが成り立つ: フラグ「teacher」が設定されているおよびフラグ「stated teacher」が設定されていないとき真。 | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「house」が設定されている、およびフラグ「person」が設定されているとき真。 | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | 次のすべてが成り立つ: フラグ「stated bandstand」が設定されているおよびフラグ「bandstand class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | 次のすべてが成り立つ: フラグ「stated building」が設定されているおよびフラグ「building class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | 次のすべてが成り立つ: フラグ「stated child at home」が設定されているおよびフラグ「child at home class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | 次のすべてが成り立つ: フラグ「stated has no home stated」が設定されているおよびフラグ「no home stated class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | 次のすべてが成り立つ: フラグ「stated house」が設定されているおよびフラグ「house class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | 次のすべてが成り立つ: フラグ「stated person」が設定されているおよびフラグ「person class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | 次のすべてが成り立つ: フラグ「stated school」が設定されているおよびフラグ「school class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | 次のすべてが成り立つ: フラグ「stated student」が設定されているおよびフラグ「student class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | 次のすべてが成り立つ: フラグ「stated teacher」が設定されているおよびフラグ「teacher class is in」が設定されているとき真。 | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | 次の条件のうち成り立つものの数: フラグ「bandstand concluded」が設定されている、フラグ「big school」が設定されている、フラグ「big school student」が設定されている、フラグ「building concluded」が設定されている、フラグ「child at home concluded」が設定されている、フラグ「empty building」が設定されている、フラグ「has no home stated concluded」が設定されている、フラグ「house concluded」が設定されている、フラグ「juggles」が設定されている、フラグ「not a parent」が設定されている、フラグ「person concluded」が設定されている、フラグ「school concluded」が設定されている、フラグ「student concluded」が設定されている、およびフラグ「teacher concluded」が設定されている として計算。 | _How many conclusions are counted on this row._ |
| Contradiction Count | 優先順位で決定: フラグ「house and person」が設定されている場合は 1; それ以外の場合は 0。 | _How many contradictions this row shows._ |
| Stated Count | 次の条件のうち成り立つものの数: フラグ「stated bandstand and in」が設定されている、フラグ「stated building and in」が設定されている、フラグ「stated child at home and in」が設定されている、フラグ「stated has no home stated and in」が設定されている、フラグ「stated house and in」が設定されている、フラグ「stated person and in」が設定されている、フラグ「stated school and in」が設定されている、フラグ「stated student and in」が設定されている、フラグ「stated teacher and in」が設定されている、has favorite color に値がある、has grade level に値がある、has role に値がある、house number に値がある、is juggler、続いて 空文字列 に値がある、およびon street に値がある として計算。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is parent of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Is Stated As Inverse | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | リンクされた「reasoning」が「Child of is in」であるとき真。 | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | リンクされた「reasoning」が「Parent of is in」であるとき真。 | _Whether isParentOf is part of the ontology._ |
| Inverse is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されているとき真。 | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | リンクされた「reasoning」が「Ancestor of is in」であるとき真。 | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | 次のすべてが成り立つ: フラグ「child of holds reversed」が設定されているおよびフラグ「stated as inverse」が設定されていないとき真。 | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Is parent of linksに関連する「is spouse of links」の件数。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびis parent of meets is spouse of count が 0 より大きいとき真。 | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | 次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されているとき真。 | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているとき真。 | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | 次の条件のうち成り立つものの数: フラグ「child of is concluded reversed」が設定されているおよびフラグ「parent of is concluded」が設定されている として計算。 | _How many conclusions are counted on this row._ |
| Contradiction Count | 優先順位で決定: フラグ「parent of clashes is spouse of」が設定されている場合は 1; それ以外の場合は 0。 | _How many contradictions this row shows._ |
| Stated Count | 次の条件のうち成り立つものの数: フラグ「child of is stated and in」が設定されているおよびフラグ「parent of is stated and in」が設定されている として計算。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is friend of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | リンクされた「reasoning」が「Friend of is in」であるとき真。 | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されているとき真。 | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「friend of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Is friend of linksに関連する「is friend of links」の件数。 | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | 次のいずれかが成り立つ: フラグ「friend of stated here」が設定されているまたはis friend of from is friend of links reversed count が 0 より大きいとき真。 | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | 次のすべてが成り立つ: フラグ「friend of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されているとき真。 | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「friend of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「friend of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | subject label、続いて 「 has home 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | リンクされた「reasoning」が「Home is in」を持つとき真。 | _Whether hasHome is part of the ontology._ |
| Has Home Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されているとき真。 | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「home is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | 次のすべてが成り立つ: フラグ「home holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Has Home is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されているとき真。 | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「home is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「home is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is spouse of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | リンクされた「reasoning」が「Spouse of is in」であるとき真。 | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されているとき真。 | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Is spouse of linksに関連する「is spouse of links」の件数。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | 次のいずれかが成り立つ: フラグ「spouse of stated here」が設定されているまたはis spouse of from is spouse of links reversed count が 0 より大きいとき真。 | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | 次のすべてが成り立つ: フラグ「spouse of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されているとき真。 | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「spouse of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「spouse of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | subject label、続いて 「 attends 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Attends is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether attends is part of the ontology._ |
| Attends Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されているとき真。 | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | リンクされた「subject」が「Student」であるとき真。 | _Whether the individual at Subject is a Student._ |
| Object is Big School | リンクされた「object」が「Big School」であるとき真。 | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | 次のすべてが成り立つ: フラグ「attends holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Attends is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されているとき真。 | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「attends is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「attends is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is ancestor of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | リンクされた「reasoning」が「Ancestor of is in」であるとき真。 | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されているとき真。 | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Is ancestor of linksに関連する「is parent of links」の件数。 | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | 次のいずれかが成り立つ: フラグ「ancestor of stated here」が設定されているまたはis ancestor of from is parent of links count が 0 より大きいとき真。 | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | 定義済みの属性。 | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Is ancestor of linksに関連する「vw is ancestor of links closure where holds directly」の件数。 | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびis ancestor of reach count が 0 より大きいとき真。 | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | 次のすべてが成り立つ: フラグ「ancestor of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されているとき真。 | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「ancestor of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「ancestor of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is a child at home of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | リンクされた「reasoning」が「Child At Home of is in」であるとき真。 | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「child at home of is in」が設定されているとき真。 | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | Is child at home of linksに関連する「is child at home of paths」の件数。 | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | 次のいずれかが成り立つ: フラグ「child at home of stated here」が設定されているまたはis child at home of from is child at home of paths count が 0 より大きいとき真。 | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | 次のすべてが成り立つ: フラグ「child at home of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「child at home of is in」が設定されているとき真。 | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「child at home of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「child at home of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is a spouse at home of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | リンクされた「reasoning」が「Spouse At Home of is in」であるとき真。 | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse at home of is in」が設定されているとき真。 | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | Is spouse at home of linksに関連する「is spouse at home of paths」の件数。 | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | 次のいずれかが成り立つ: フラグ「spouse at home of stated here」が設定されているまたはis spouse at home of from is spouse at home of paths count が 0 より大きいとき真。 | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | 次のすべてが成り立つ: フラグ「spouse at home of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse at home of is in」が設定されているとき真。 | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「spouse at home of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「spouse at home of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | subject label、続いて 「 lives at 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されているとき真。 | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Lives at linkに関連する「has home links」の件数。 | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | Lives at linkに関連する「lives at paths」の件数。 | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | 次のいずれかが成り立つ: フラグ「lives at stated here」が設定されている、lives at from has home links count が 0 より大きい、またはlives at from lives at paths count が 0 より大きいとき真。 | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | 次のすべてが成り立つ: フラグ「lives at holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Lives At is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されているとき真。 | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「lives at is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「lives at is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is grandparent of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | リンクされた「reasoning」が「Grandparent of is in」であるとき真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されているとき真。 | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Is grandparent of linksに関連する「is grandparent of paths」の件数。 | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | 次のいずれかが成り立つ: フラグ「grandparent of stated here」が設定されているまたはis grandparent of from is grandparent of paths count が 0 より大きいとき真。 | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | 次のすべてが成り立つ: フラグ「grandparent of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されているとき真。 | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「grandparent of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「grandparent of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is sibling of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | リンクされた「reasoning」が「Sibling of is in」であるとき真。 | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されているとき真。 | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「sibling of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Is sibling of linksに関連する「is sibling of links」の件数。 | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | 次のいずれかが成り立つ: フラグ「sibling of stated here」が設定されているまたはis sibling of from is sibling of links reversed count が 0 より大きいとき真。 | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | 次のすべてが成り立つ: フラグ「sibling of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されているとき真。 | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「sibling of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「sibling of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | subject label、続いて 「 teaches at 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches at is in」が設定されているとき真。 | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Teaches at linkに関連する「teaches at paths」の件数。 | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | 次のいずれかが成り立つ: フラグ「teaches at stated here」が設定されているまたはteaches at from teaches at paths count が 0 より大きいとき真。 | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | 次のすべてが成り立つ: フラグ「teaches at holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches at is in」が設定されているとき真。 | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「teaches at is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「teaches at is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | subject label、続いて 「 is classmate of 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | リンクされた「reasoning」が「Classmate of is in」であるとき真。 | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されているとき真。 | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「classmate of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Is classmate of linksに関連する「is classmate of links」の件数。 | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | 次のいずれかが成り立つ: フラグ「classmate of stated here」が設定されているまたはis classmate of from is classmate of links reversed count が 0 より大きいとき真。 | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | 次のすべてが成り立つ: フラグ「classmate of holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されているとき真。 | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「classmate of is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「classmate of is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | subject label、続いて 「 makes their home with 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「makes home with is in」が設定されているとき真。 | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | Makes home with linkに関連する「is child at home of links」の件数。 | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | Makes home with linkに関連する「is child at home of paths」の件数。 | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | Makes home with linkに関連する「is spouse at home of links」の件数。 | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | Makes home with linkに関連する「is spouse at home of paths」の件数。 | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | 次のいずれかが成り立つ: フラグ「makes home with stated here」が設定されている、makes home with from is child at home of links count が 0 より大きい、makes home with from is child at home of paths count が 0 より大きい、makes home with from is spouse at home of links count が 0 より大きい、またはmakes home with from is spouse at home of paths count が 0 より大きいとき真。 | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | 定義済みの属性。 | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | Makes home with linkに関連する「vw makes home with links closure where holds directly」の件数。 | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびmakes home with reach count が 0 より大きいとき真。 | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | 次のすべてが成り立つ: フラグ「makes home with holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「makes home with is in」が設定されているとき真。 | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「makes home with is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「makes home with is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | subject label、続いて 「 plays at 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether playsAt is part of the ontology._ |
| Plays At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されているとき真。 | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | 次のすべてが成り立つ: フラグ「plays at holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Plays At is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されているとき真。 | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「plays at is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「plays at is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | subject label、続いて 「 teaches 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether teaches is part of the ontology._ |
| Teaches Holds | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されているとき真。 | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | 次のすべてが成り立つ: フラグ「teaches holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Teaches is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されているとき真。 | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「teaches is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「teaches is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Table** | ERB table 「table name」で識別されます. | — |
| Table Name | 定義済みの属性。 | — |
| Ontology Role | 定義済みの属性。 | — |
| Ontology Label | 定義済みの属性。 | — |
| Rdfs Label | 定義済みの属性。 | — |
| Subject Field | 定義済みの属性。 | — |
| Object Field | 定義済みの属性。 | — |
| Value Field | 定義済みの属性。 | — |
| Stated Field | 定義済みの属性。 | — |
| Inverse Label | 定義済みの属性。 | — |
| Inverse Rdfs Label | 定義済みの属性。 | — |
| Inverse Stated Field | 定義済みの属性。 | — |
| Is Symmetric | 定義済みの属性。 | — |
| Is Transitive | 定義済みの属性。 | — |
| Is Functional | 定義済みの属性。 | — |
| Is Irreflexive | 定義済みの属性。 | — |
| Is Asymmetric | 定義済みの属性。 | — |
| Sub Property of | 定義済みの属性。 | — |
| Disjoint With | 定義済みの属性。 | — |
| Chain of | 定義済みの属性。 | — |
| Chain From | 定義済みの属性。 | — |
| Domain Class | 定義済みの属性。 | — |
| Range Class | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Field** | ERB field 「ERB table」で識別されます. | — |
| ERB Table | 定義済みの属性。 | — |
| Field Name | 定義済みの属性。 | — |
| Ontology Role | 定義済みの属性。 | — |
| Ontology Label | 定義済みの属性。 | — |
| Type of | 定義済みの属性。 | — |
| Rdfs Label | 定義済みの属性。 | — |
| Disjoint Classes | 定義済みの属性。 | — |
| Rows are Distinct | 定義済みの属性。 | — |
| Is Functional | 定義済みの属性。 | — |
| Is Symmetric | 定義済みの属性。 | — |
| Is Transitive | 定義済みの属性。 | — |
| Is Irreflexive | 定義済みの属性。 | — |
| Is Asymmetric | 定義済みの属性。 | — |
| Sub Property of | 定義済みの属性。 | — |
| Disjoint With | 定義済みの属性。 | — |
| Domain Class | 定義済みの属性。 | — |
| Range Class | 定義済みの属性。 | — |
| Intersection of | 定義済みの属性。 | — |
| On Property | 定義済みの属性。 | — |
| On Inverse | 定義済みの属性。 | — |
| Has Value | 定義済みの属性。 | — |
| Some Values From | 定義済みの属性。 | — |
| Min Count | 定義済みの属性。 | — |
| On Class | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | 定義済みの属性。 | — |
| Predicate | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Object is Literal | 定義済みの属性。 | — |
| Datatype | 定義済みの属性。 | — |
| Turtle | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary 「label」で識別されます. | — |
| Label | 定義済みの属性。 | — |
| Namespace | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link 「thing」で識別されます. | — |
| Thing | 定義済みの属性。 | — |
| Property | 定義済みの属性。 | — |
| Relation | 定義済みの属性。 | — |
| Vocabulary | 定義済みの属性。 | — |
| Local Name | 定義済みの属性。 | — |
| Outside Label | 定義済みの属性。 | — |

<details open>
<summary>サンプルデータ</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | 定義済みの属性。 | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | 定義済みの属性。 | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | 定義済みの属性。 | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | 定義済みの属性。 | _Property chain: a property follows from one link then another._ |
| Transitive is on | 定義済みの属性。 | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | 定義済みの属性。 | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | 定義済みの属性。 | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | 定義済みの属性。 | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | 定義済みの属性。 | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | 定義済みの属性。 | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | 定義済みの属性。 | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | 定義済みの属性。 | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | 定義済みの属性。 | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 定義済みの属性。 | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 定義済みの属性。 | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 定義済みの属性。 | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 定義済みの属性。 | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 定義済みの属性。 | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | 定義済みの属性。 | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 定義済みの属性。 | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | 定義済みの属性。 | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | 定義済みの属性。 | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 定義済みの属性。 | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | 定義済みの属性。 | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | 定義済みの属性。 | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | 定義済みの属性。 | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | 定義済みの属性。 | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | 定義済みの属性。 | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | 定義済みの属性。 | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | 定義済みの属性。 | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | 定義済みの属性。 | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | 定義済みの属性。 | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | 定義済みの属性。 | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | 定義済みの属性。 | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | 定義済みの属性。 | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | 定義済みの属性。 | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | 定義済みの属性。 | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | 定義済みの属性。 | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | 定義済みの属性。 | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | 定義済みの属性。 | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | 定義済みの属性。 | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | 定義済みの属性。 | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | 定義済みの属性。 | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | clock instant に値がある場合は 次のすべてが成り立つ: フラグ「clock is running」が設定されているおよびclock set at に値がある場合は clock instant の clock set at から 現在の日時 までの秒数 かける clock speed を小数第 0 位に丸めたもの 秒後、それ以外の場合は clock instant、それ以外の場合は 値なし として計算。 ⚠︎ 機械的 <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | 定義済みの属性。 | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Reasoningに関連する「attends links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Reasoningに関連する「attends links」全体での「stated count」の合計。 | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Reasoningに関連する「has home links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Reasoningに関連する「has home links」全体での「stated count」の合計。 | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Reasoningに関連する「individuals」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Reasoningに関連する「individuals」全体での「contradiction count」の合計。 | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Reasoningに関連する「individuals」全体での「stated count」の合計。 | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Reasoningに関連する「is ancestor of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Reasoningに関連する「is ancestor of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | Reasoningに関連する「is child at home of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | Reasoningに関連する「is child at home of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | Reasoningに関連する「is classmate of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Reasoningに関連する「is classmate of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Reasoningに関連する「is friend of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Reasoningに関連する「is friend of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Reasoningに関連する「is grandparent of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Reasoningに関連する「is grandparent of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Reasoningに関連する「is parent of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Reasoningに関連する「is parent of links」全体での「contradiction count」の合計。 | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Reasoningに関連する「is parent of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Reasoningに関連する「is sibling of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Reasoningに関連する「is sibling of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | Reasoningに関連する「is spouse at home of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | Reasoningに関連する「is spouse at home of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | Reasoningに関連する「is spouse of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Reasoningに関連する「is spouse of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | Reasoningに関連する「lives at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Reasoningに関連する「lives at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | Reasoningに関連する「makes home with links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | Reasoningに関連する「makes home with links」全体での「stated count」の合計。 | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | Reasoningに関連する「plays at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Reasoningに関連する「plays at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | Reasoningに関連する「teaches at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Reasoningに関連する「teaches at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Reasoningに関連する「teaches links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Reasoningに関連する「teaches links」全体での「stated count」の合計。 | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Reasoningの「individuals」のうち、「Bandstand」であるものの件数。 | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Reasoningの「individuals」のうち、「Big School」であるものの件数。 | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Reasoningの「individuals」のうち、「Big School Student」であるものの件数。 | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Reasoningの「individuals」のうち、「Building」であるものの件数。 | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Reasoningの「individuals」のうち、「Child At Home」であるものの件数。 | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Reasoningの「individuals」のうち、「Empty Building」であるものの件数。 | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Reasoningの「individuals」のうち、「Has No Home Stated」であるものの件数。 | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Reasoningの「individuals」のうち、「House」であるものの件数。 | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Reasoningの「individuals」のうち、「Juggles」であるものの件数。 | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Reasoningの「individuals」のうち、「Not a Parent」であるものの件数。 | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Reasoningの「individuals」のうち、「Person」であるものの件数。 | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Reasoningの「individuals」のうち、「School」であるものの件数。 | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Reasoningの「individuals」のうち、「Student」であるものの件数。 | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Reasoningの「individuals」のうち、「Teacher」であるものの件数。 | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | attends links stated count たす has home links stated count たす individuals stated count たす is ancestor of links stated count たす is child at home of links stated count たす is classmate of links stated count たす is friend of links stated count たす is grandparent of links stated count たす is parent of links stated count たす is sibling of links stated count たす is spouse at home of links stated count たす is spouse of links stated count たす lives at links stated count たす makes home with links stated count たす plays at links stated count たす teaches at links stated count たす teaches links stated count として計算。 | _How many facts are stated._ |
| Count of Conclusions | attends links conclusion count たす has home links conclusion count たす individuals conclusion count たす is ancestor of links conclusion count たす is child at home of links conclusion count たす is classmate of links conclusion count たす is friend of links conclusion count たす is grandparent of links conclusion count たす is parent of links conclusion count たす is sibling of links conclusion count たす is spouse at home of links conclusion count たす is spouse of links conclusion count たす lives at links conclusion count たす makes home with links conclusion count たす plays at links conclusion count たす teaches at links conclusion count たす teaches links conclusion count として計算。 | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | individuals contradiction count たす is parent of links contradiction count として計算。 | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 0 として計算。 | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of violations が 0 であるとき真。 | _TRUE when nothing that must not hold does._ |

<details open>
<summary>サンプルデータ</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:51:00+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | path start label、続いて 「 is a spouse at home of 」、続いて path end label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes isSpouseOf true._ |
| Path Start | リンクされた「upper」の「subject」。 | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | リンクされた「upper」の「object」。 | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | リンクされた「upper」が「Spouse of Holds」であるとき真。 | _Whether the isSpouseOf fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | path start が path end でないとき真。 | _Whether the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | リンクされた「path start」が「Has No Home Stated」であるとき真。 | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「start is has no home stated」が設定されているとき真。 | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | リンクされた「reasoning」が「Spouse At Home of is in」であるとき真。 | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「spouse at home of is in」が設定されているとき真。 | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「spouse at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でないとき真。 | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path begins at._ |
| Path End Label | リンクされた「upper」の「object label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | path start label、続いて 「 is grandparent of 」、続いて path end label、続いて 「 through 」、続いて middle label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes isParentOf true._ |
| Lower | 定義済みの属性。 | _The row that makes isParentOf true._ |
| Path Start | リンクされた「upper」の「subject」。 | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | リンクされた「upper」の「object」。 | _Where the isParentOf fact ends._ |
| Lower Start | リンクされた「lower」の「subject」。 | _Where the isParentOf fact begins._ |
| Path End | リンクされた「lower」の「object」。 | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | リンクされた「upper」が「Parent of Holds」であるとき真。 | _Whether the isParentOf fact holds._ |
| Lower Holds | リンクされた「lower」が「Parent of Holds」であるとき真。 | _Whether the isParentOf fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でないとき真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されているとき真。 | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | リンクされた「reasoning」が「Grandparent of is in」であるとき真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「grandparent of is in」が設定されているとき真。 | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path begins at._ |
| Middle Label | リンクされた「upper」の「object label」。 | _The name of the individual the path passes through._ |
| Path End Label | リンクされた「lower」の「object label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | path start label、続いて 「 is a child at home of 」、続いて path end label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes isChildOf true._ |
| Path Start | リンクされた「upper」の「object」。 | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | リンクされた「upper」の「subject」。 | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | リンクされた「upper」が「Child of Holds Reversed」であるとき真。 | _Whether the isChildOf fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | path start が path end でないとき真。 | _Whether the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | リンクされた「path start」が「Child At Home」であるとき真。 | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「start is child at home」が設定されているとき真。 | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | リンクされた「reasoning」が「Child At Home of is in」であるとき真。 | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「child at home of is in」が設定されているとき真。 | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「child at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でないとき真。 | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | リンクされた「upper」の「object label」。 | _The name of the individual the path begins at._ |
| Path End Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | path start label、続いて 「 lives at 」、続いて path end label、続いて 「 through 」、続いて middle label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes makesHomeWith true._ |
| Lower | 定義済みの属性。 | _The row that makes hasHome true._ |
| Path Start | リンクされた「upper」の「subject」。 | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | リンクされた「upper」の「object」。 | _Where the makesHomeWith fact ends._ |
| Lower Start | リンクされた「lower」の「subject」。 | _Where the hasHome fact begins._ |
| Path End | リンクされた「lower」の「object」。 | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | リンクされた「upper」が「Makes Home With Holds」であるとき真。 | _Whether the makesHomeWith fact holds._ |
| Lower Holds | リンクされた「lower」が「Home Holds」を持つとき真。 | _Whether the hasHome fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でないとき真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されているとき真。 | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「lives at is in」が設定されているとき真。 | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path begins at._ |
| Middle Label | リンクされた「upper」の「object label」。 | _The name of the individual the path passes through._ |
| Path End Label | リンクされた「lower」の「object label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | path start label、続いて 「 teaches at 」、続いて path end label、続いて 「 through 」、続いて middle label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes teaches true._ |
| Lower | 定義済みの属性。 | _The row that makes attends true._ |
| Path Start | リンクされた「upper」の「subject」。 | _Where the path begins: who the teaches fact is said of._ |
| Middle | リンクされた「upper」の「object」。 | _Where the teaches fact ends._ |
| Lower Start | リンクされた「lower」の「subject」。 | _Where the attends fact begins._ |
| Path End | リンクされた「lower」の「object」。 | _Where the path ends: what the attends fact links to._ |
| Upper Holds | リンクされた「upper」が「Teaches Holds」であるとき真。 | _Whether the teaches fact holds._ |
| Lower Holds | リンクされた「lower」が「Attends Holds」であるとき真。 | _Whether the attends fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でないとき真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されているとき真。 | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「teaches at is in」が設定されているとき真。 | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path begins at._ |
| Middle Label | リンクされた「upper」の「object label」。 | _The name of the individual the path passes through._ |
| Path End Label | リンクされた「lower」の「object label」。 | _The name of the individual the path ends at._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | 定義済みの属性。 | _link (a property's fact) or class (a membership)._ |
| Term | 定義済みの属性。 | _The property or the class._ |
| Words | 定義済みの属性。 | _The term in words: its label where the ontology gives one._ |
| Table Name | 定義済みの属性。 | _The table whose rows are its facts: one row for each._ |
| Subject Field | 定義済みの属性。 | _The field holding who the fact is said of._ |
| Object Field | 定義済みの属性。 | _The field holding what it links to; none for a class._ |
| Holds Field | 定義済みの属性。 | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | 定義済みの属性。 | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | 定義済みの属性。 | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | 定義済みの属性。 | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>サンプルデータ</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | 定義済みの属性。 | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | 定義済みの属性。 | _The property, the two properties or the two classes the check is about._ |
| Table Name | 定義済みの属性。 | _The table whose rows can fail it._ |
| Subject Field | 定義済みの属性。 | _The field holding the first individual._ |
| Object Field | 定義済みの属性。 | _The field holding the second; none for classes._ |
| Flag Field | 定義済みの属性。 | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>サンプルデータ</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | 定義済みの属性。 | _What it says._ |
| Why | 定義済みの属性。 | _Why no formula reads it._ |

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | 定義済みの属性。 | _The class in words._ |
| Intersection of | 定義済みの属性。 | _The classes a member is of, all of them (comma-separated)._ |
| On Property | 定義済みの属性。 | _The property the definition asks about._ |
| On Inverse | 定義済みの属性。 | _TRUE when the property is read backwards._ |
| Has Value | 定義済みの属性。 | _The value, or the individual, the property must have._ |
| Some Values From | 定義済みの属性。 | _The class at least one of the property's values must be of._ |
| Min Count | 定義済みの属性。 | _The least number of the property's values._ |
| Min Count From | 定義済みの属性。 | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | 定義済みの属性。 | _The class the counted values must be of._ |
| Max Count | 定義済みの属性。 | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | 定義済みの属性。 | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | 定義済みの属性。 | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | 定義済みの属性。 | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | 定義済みの属性。 | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | 定義済みの属性。 | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 ファクトタイプ

- **is parent of links**は**individual**を 1 件参照できます
- **is friend of links**は**individual**を 1 件参照できます
- **has home link**は**individual**を 1 件参照できます
- **is spouse of links**は**individual**を 1 件参照できます
- **attends link**は**individual**を 1 件参照できます
- **is ancestor of links**は**individual**を 1 件参照できます
- **is child at home of links**は**individual**を 1 件参照できます
- **is spouse at home of links**は**individual**を 1 件参照できます
- **lives at link**は**individual**を 1 件参照できます
- **is grandparent of links**は**individual**を 1 件参照できます
- **is sibling of links**は**individual**を 1 件参照できます
- **teaches at link**は**individual**を 1 件参照できます
- **is classmate of links**は**individual**を 1 件参照できます
- **makes home with link**は**individual**を 1 件参照できます
- **plays at link**は**individual**を 1 件参照できます
- **teaches link**は**individual**を 1 件参照できます
- **is spouse at home of paths**は**is spouse of links**を 1 件参照できます
- **is grandparent of paths**は**is parent of links**を 1 件参照できます
- **is child at home of paths**は**is parent of links**を 1 件参照できます
- **lives at path**は**makes home with link**を 1 件参照できます
- **lives at path**は**has home link**を 1 件参照できます
- **teaches at path**は**teaches link**を 1 件参照できます
- **teaches at path**は**attends link**を 1 件参照できます

## 2b 到達可能性ルール

_到達可能性ルールは推移閉包です。同じ関係の任意の連鎖を通じて成り立つ関係を
指します。直接主張された辺だけが真実の源であり、推論された辺はその必然的帰結です。_

- **Is Ancestor of Closure** — あるis ancestor of linksは関係 **is ancestor of** によって別のis ancestor of linksから到達可能です
  2 番目のものが 1 番目から 1 本以上の **is ancestor of** の辺をたどって到達できるとき
  (その subject から object へ)、直接主張されたか推移的に到達したかを問いません。
  - 辺は is ancestor of links に直接存在するとき**主張済み**であり、直接の辺がなくても
    主張済みの辺の連鎖から導かれるとき**推論済み**です。
  - 到達可能な組の**ホップ距離**は、そのような最短連鎖の長さです
    (直接主張された辺は 1)。
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — あるmakes home with linkは関係 **makes home with** によって別のmakes home with linkから到達可能です
  2 番目のものが 1 番目から 1 本以上の **makes home with** の辺をたどって到達できるとき
  (その subject から object へ)、直接主張されたか推移的に到達したかを問いません。
  - 辺は makes home with links に直接存在するとき**主張済み**であり、直接の辺がなくても
    主張済みの辺の連鎖から導かれるとき**推論済み**です。
  - 到達可能な組の**ホップ距離**は、そのような最短連鎖の長さです
    (直接主張された辺は 1)。
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 運用ルール

_運用ルールはまだありません。必須フィールドと外部キーは自動的に構造的な
「なければならない」ルールを与えます。意味的義務(必須/禁止/推奨)を宣言するには、
計算済みブールフィールドを指す行を持つ **Constraints** テーブルを追加してください。
詳細はツールの README を参照してください。_

## 4 定義ルール

_すべての文はビジネスドメインの真実を表し、手続きでも命令でもありません。
一方向の必要条件を同値と取り違えないよう、「〜の場合に限り」を用います。
**⚠︎ 機械的** マークは、決定的な文言が忠実ながらぎこちないルールを示します —
任意の書き直しの合図であり、欠陥ではありません。_

| ID | 宣言的ルール |
|----|------------------|
| **DR-1 Name** | Individualの「name」は、次の優先順位で決まります:<br>1. label が空である場合は individual ID;<br>2. それ以外の場合は label。 |
| **DR-2 Bandstand Class is in** | individualの「bandstand class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-3 Is Bandstand** | 次のすべてが成り立つ: フラグ「bandstand class is in」が設定されているおよびフラグ「stated bandstand」が設定されている場合、individualは「Bandstand」と見なされます。 |
| **DR-4 Attends As Object Count** | individualの「attends as object count」は individualの「attends links」のうち、「Holds」を満たすものの件数 です。 |
| **DR-5 Domain Range is on** | individualの「domain range is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-6 Is School by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよびattends as object count が 0 より大きい場合、individualは「School by Domain」と見なされます。 |
| **DR-7 School Class is in** | individualの「school class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-8 Is School** | 次のすべてが成り立つ: フラグ「school class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated school」が設定されているまたはフラグ「school by domain」が設定されている場合、individualは「School」と見なされます。 |
| **DR-9 Attends As Subject Count** | individualの「attends as subject count」は individualの「attends links」のうち、「Holds」を満たすものの件数 です。 |
| **DR-10 Is Student by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: attends as subject count が 0 より大きい、has grade level に値がある、またはhas role に値がある場合、individualは「Student by Domain」と見なされます。 |
| **DR-11 Student Class is in** | individualの「student class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-12 Is Student** | 次のすべてが成り立つ: フラグ「student class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated student」が設定されているまたはフラグ「student by domain」が設定されている場合、individualは「Student」と見なされます。 |
| **DR-13 Big School Min Size** | individualの「big school min size」— リンクされた「reasoning」から取得されます。 |
| **DR-14 Big School Count** | individualの「big school count」は individualの「attends links」のうち、「Holds」を満たすおよび「Subject is Student」であるものの件数 です。 |
| **DR-15 Big School Class is in** | individualの「big school class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-16 Is Big School** | 次のすべてが成り立つ: フラグ「big school class is in」が設定されているおよび次のすべてが成り立つ: フラグ「school」が設定されているおよびbig school count が big school min size 以上である場合、individualは「Big School」と見なされます。 |
| **DR-17 Big School Student Count** | individualの「big school student count」は individualの「attends links」のうち、「Holds」を満たすおよび「Object is Big School」であるものの件数 です。 |
| **DR-18 Big School Student Class is in** | individualの「big school student class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-19 Is Big School Student** | 次のすべてが成り立つ: フラグ「big school student class is in」が設定されているおよびbig school student count が 0 より大きい場合、individualは「Big School Student」と見なされます。 |
| **DR-20 Subclass is on** | individualの「subclass is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-21 Is Building by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「school」が設定されている場合、individualは「Building by Subclass」と見なされます。 |
| **DR-22 Building Class is in** | individualの「building class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-23 Is Building** | 次のすべてが成り立つ: フラグ「building class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated building」が設定されているまたはフラグ「building by subclass」が設定されている場合、individualは「Building」と見なされます。 |
| **DR-24 Child At Home Class is in** | individualの「child at home class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-25 Is Child At Home Itself** | 次のすべてが成り立つ: フラグ「child at home class is in」が設定されているおよびフラグ「stated child at home」が設定されている場合、individualは「Child At Home Itself」と見なされます。 |
| **DR-26 Is Has No Home Stated by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「child at home itself」が設定されている場合、individualは「Has No Home Stated by Subclass」と見なされます。 |
| **DR-27 Has No Home Stated Class is in** | individualの「has no home stated class is in」は、リンクされた「reasoning」が「No Home Stated Class is in」を持つとき真になります。 |
| **DR-28 Is Has No Home Stated Itself** | 次のすべてが成り立つ: フラグ「no home stated class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated has no home stated」が設定されているまたはフラグ「has no home stated by subclass」が設定されている場合、individualは「Has No Home Stated Itself」と見なされます。 |
| **DR-29 Has Home As Subject Count** | individualの「has home as subject count」は individualの「has home links」のうち、「Home Holds」を持つものの件数 です。 |
| **DR-30 Is Ancestor of As Subject Count** | individualの「is ancestor of as subject count」は individualの「is ancestor of links」のうち、「Ancestor of Holds」であるものの件数 です。 |
| **DR-31 Is Friend of As Subject Count** | individualの「is friend of as subject count」は individualの「is friend of links」のうち、「Friend of Holds」であるものの件数 です。 |
| **DR-32 Is Parent of As Subject Count** | individualの「is parent of as subject count」は individualの「is parent of links」のうち、「Parent of Holds」であるものの件数 です。 |
| **DR-33 Is Sibling of As Subject Count** | individualの「is sibling of as subject count」は individualの「is sibling of links」のうち、「Sibling of Holds」であるものの件数 です。 |
| **DR-34 Is Spouse of As Subject Count** | individualの「is spouse of as subject count」は individualの「is spouse of links」のうち、「Spouse of Holds」であるものの件数 です。 |
| **DR-35 Is Ancestor of As Object Count** | individualの「is ancestor of as object count」は individualの「is ancestor of links」のうち、「Ancestor of Holds」であるものの件数 です。 |
| **DR-36 Is Friend of As Object Count** | individualの「is friend of as object count」は individualの「is friend of links」のうち、「Friend of Holds」であるものの件数 です。 |
| **DR-37 Is Parent of As Object Count** | individualの「is parent of as object count」は individualの「is parent of links」のうち、「Parent of Holds」であるものの件数 です。 |
| **DR-38 Is Person by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: has home as subject count が 0 より大きい、is ancestor of as subject count が 0 より大きい、is friend of as subject count が 0 より大きい、is parent of as subject count が 0 より大きい、is sibling of as subject count が 0 より大きい、is spouse of as subject count が 0 より大きい、is ancestor of as object count が 0 より大きい、is friend of as object count が 0 より大きい、is parent of as object count が 0 より大きい、has favorite color に値がある、またはis juggler、続いて 空文字列 に値がある場合、individualは「Person by Domain」と見なされます。 |
| **DR-39 Is Not a Parent by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよびフラグ「child at home itself」が設定されている場合、individualは「Not a Parent by Subclass」と見なされます。 |
| **DR-40 Not a Parent Class is in** | individualの「not a parent class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-41 Is Not a Parent Itself** | 次のすべてが成り立つ: フラグ「not a parent class is in」が設定されているおよびフラグ「not a parent by subclass」が設定されている場合、individualは「Not a Parent Itself」と見なされます。 |
| **DR-42 Is Person by Subclass** | 次のすべてが成り立つ: フラグ「subclass is on」が設定されているおよび次のいずれかが成り立つ: フラグ「has no home stated itself」が設定されている、フラグ「not a parent itself」が設定されている、またはフラグ「student」が設定されている場合、individualは「Person by Subclass」と見なされます。 |
| **DR-43 Person Class is in** | individualの「person class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-44 Is Person** | 次のすべてが成り立つ: フラグ「person class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated person」が設定されている、フラグ「person by domain」が設定されている、またはフラグ「person by subclass」が設定されている場合、individualは「Person」と見なされます。 |
| **DR-45 Has No Home Stated Count** | individualの「has no home stated count」は individualの「has home links」のうち、「Home Holds」を持つものの件数 です。 |
| **DR-46 Is Has No Home Stated by Definition** | 次のすべてが成り立つ: フラグ「person」が設定されているおよびhas no home stated count が 0 である場合、individualは「Has No Home Stated by Definition」と見なされます。 |
| **DR-47 Is Has No Home Stated** | 次のすべてが成り立つ: フラグ「no home stated class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「has no home stated itself」が設定されているまたはフラグ「has no home stated by definition」が設定されている場合、individualは「Has No Home Stated」と見なされます。 |
| **DR-48 Not a Parent Count** | individualの「not a parent count」は individualの「is parent of links」のうち、「Parent of Holds」であるものの件数 です。 |
| **DR-49 Is Not a Parent by Definition** | 次のすべてが成り立つ: フラグ「person」が設定されているおよびnot a parent count が 0 である場合、individualは「Not a Parent by Definition」と見なされます。 |
| **DR-50 Is Not a Parent** | 次のすべてが成り立つ: フラグ「not a parent class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「not a parent itself」が設定されているまたはフラグ「not a parent by definition」が設定されている場合、individualは「Not a Parent」と見なされます。 |
| **DR-51 Is Child At Home by Definition** | 次のすべてが成り立つ: フラグ「has no home stated」が設定されているおよびフラグ「not a parent」が設定されている場合、individualは「Child At Home by Definition」と見なされます。 |
| **DR-52 Is Child At Home** | 次のすべてが成り立つ: フラグ「child at home class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「child at home itself」が設定されているまたはフラグ「child at home by definition」が設定されている場合、individualは「Child At Home」と見なされます。 |
| **DR-53 Empty Building Count** | individualの「empty building count」は individualの「attends links」のうち、「Holds」を満たすものの件数 です。 |
| **DR-54 Empty Building Class is in** | individualの「empty building class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-55 Is Empty Building** | 次のすべてが成り立つ: フラグ「empty building class is in」が設定されているおよび次のすべてが成り立つ: フラグ「building」が設定されているおよびempty building count が 0 である場合、individualは「Empty Building」と見なされます。 |
| **DR-56 Has Home As Object Count** | individualの「has home as object count」は individualの「has home links」のうち、「Home Holds」を持つものの件数 です。 |
| **DR-57 Lives At As Object Count** | individualの「lives at as object count」は individualの「lives at links」のうち、「At Holds」を満たすものの件数 です。 |
| **DR-58 Is House by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: has home as object count が 0 より大きい、lives at as object count が 0 より大きい、house number に値がある、またはon street に値がある場合、individualは「House by Domain」と見なされます。 |
| **DR-59 House Class is in** | individualの「house class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-60 Is House** | 次のすべてが成り立つ: フラグ「house class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated house」が設定されているまたはフラグ「house by domain」が設定されている場合、individualは「House」と見なされます。 |
| **DR-61 Juggles Class is in** | individualの「juggles class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-62 Is Juggles** | 次のすべてが成り立つ: フラグ「juggles class is in」が設定されているおよび次のすべてが成り立つ: is juggler、続いて 空文字列 に値があるおよびis juggler が 真 である場合、individualは「Juggles」と見なされます。 |
| **DR-63 Teacher Class is in** | individualの「teacher class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-64 Is Teacher** | 次のすべてが成り立つ: フラグ「teacher class is in」が設定されているおよびフラグ「stated teacher」が設定されている場合、individualは「Teacher」と見なされます。 |
| **DR-65 Is Bandstand Concluded** | 次のすべてが成り立つ: フラグ「bandstand」が設定されているおよびフラグ「stated bandstand」が設定されていない場合、individualは「Bandstand Concluded」と見なされます。 |
| **DR-66 Is Building Concluded** | 次のすべてが成り立つ: フラグ「building」が設定されているおよびフラグ「stated building」が設定されていない場合、individualは「Building Concluded」と見なされます。 |
| **DR-67 Is Child At Home Concluded** | 次のすべてが成り立つ: フラグ「child at home」が設定されているおよびフラグ「stated child at home」が設定されていない場合、individualは「Child At Home Concluded」と見なされます。 |
| **DR-68 Is Has No Home Stated Concluded** | 次のすべてが成り立つ: フラグ「has no home stated」が設定されているおよびフラグ「stated has no home stated」が設定されていない場合、individualは「Has No Home Stated Concluded」と見なされます。 |
| **DR-69 Is House Concluded** | 次のすべてが成り立つ: フラグ「house」が設定されているおよびフラグ「stated house」が設定されていない場合、individualは「House Concluded」と見なされます。 |
| **DR-70 Is Person Concluded** | 次のすべてが成り立つ: フラグ「person」が設定されているおよびフラグ「stated person」が設定されていない場合、individualは「Person Concluded」と見なされます。 |
| **DR-71 Is School Concluded** | 次のすべてが成り立つ: フラグ「school」が設定されているおよびフラグ「stated school」が設定されていない場合、individualは「School Concluded」と見なされます。 |
| **DR-72 Is Student Concluded** | 次のすべてが成り立つ: フラグ「student」が設定されているおよびフラグ「stated student」が設定されていない場合、individualは「Student Concluded」と見なされます。 |
| **DR-73 Is Teacher Concluded** | 次のすべてが成り立つ: フラグ「teacher」が設定されているおよびフラグ「stated teacher」が設定されていない場合、individualは「Teacher Concluded」と見なされます。 |
| **DR-74 Disjoint is on** | individualの「disjoint is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-75 Is House and Person** | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「house」が設定されている、およびフラグ「person」が設定されている場合、individualは「House and Person」と見なされます。 |
| **DR-76 Is Stated Bandstand and in** | 次のすべてが成り立つ: フラグ「stated bandstand」が設定されているおよびフラグ「bandstand class is in」が設定されている場合、individualは「Stated Bandstand and in」と見なされます。 |
| **DR-77 Is Stated Building and in** | 次のすべてが成り立つ: フラグ「stated building」が設定されているおよびフラグ「building class is in」が設定されている場合、individualは「Stated Building and in」と見なされます。 |
| **DR-78 Is Stated Child At Home and in** | 次のすべてが成り立つ: フラグ「stated child at home」が設定されているおよびフラグ「child at home class is in」が設定されている場合、individualは「Stated Child At Home and in」と見なされます。 |
| **DR-79 Is Stated Has No Home Stated and in** | 次のすべてが成り立つ: フラグ「stated has no home stated」が設定されているおよびフラグ「no home stated class is in」が設定されている場合、individualは「Stated Has No Home Stated and in」と見なされます。 |
| **DR-80 Is Stated House and in** | 次のすべてが成り立つ: フラグ「stated house」が設定されているおよびフラグ「house class is in」が設定されている場合、individualは「Stated House and in」と見なされます。 |
| **DR-81 Is Stated Person and in** | 次のすべてが成り立つ: フラグ「stated person」が設定されているおよびフラグ「person class is in」が設定されている場合、individualは「Stated Person and in」と見なされます。 |
| **DR-82 Is Stated School and in** | 次のすべてが成り立つ: フラグ「stated school」が設定されているおよびフラグ「school class is in」が設定されている場合、individualは「Stated School and in」と見なされます。 |
| **DR-83 Is Stated Student and in** | 次のすべてが成り立つ: フラグ「stated student」が設定されているおよびフラグ「student class is in」が設定されている場合、individualは「Stated Student and in」と見なされます。 |
| **DR-84 Is Stated Teacher and in** | 次のすべてが成り立つ: フラグ「stated teacher」が設定されているおよびフラグ「teacher class is in」が設定されている場合、individualは「Stated Teacher and in」と見なされます。 |
| **DR-85 Conclusion Count** | individualの「conclusion count」は 次の条件のうち成り立つものの数: フラグ「bandstand concluded」が設定されている、フラグ「big school」が設定されている、フラグ「big school student」が設定されている、フラグ「building concluded」が設定されている、フラグ「child at home concluded」が設定されている、フラグ「empty building」が設定されている、フラグ「has no home stated concluded」が設定されている、フラグ「house concluded」が設定されている、フラグ「juggles」が設定されている、フラグ「not a parent」が設定されている、フラグ「person concluded」が設定されている、フラグ「school concluded」が設定されている、フラグ「student concluded」が設定されている、およびフラグ「teacher concluded」が設定されている として計算されます。 |
| **DR-86 Contradiction Count** | Individualの「contradiction count」は、次の優先順位で決まります:<br>1. フラグ「house and person」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-87 Stated Count** | individualの「stated count」は 次の条件のうち成り立つものの数: フラグ「stated bandstand and in」が設定されている、フラグ「stated building and in」が設定されている、フラグ「stated child at home and in」が設定されている、フラグ「stated has no home stated and in」が設定されている、フラグ「stated house and in」が設定されている、フラグ「stated person and in」が設定されている、フラグ「stated school and in」が設定されている、フラグ「stated student and in」が設定されている、フラグ「stated teacher and in」が設定されている、has favorite color に値がある、has grade level に値がある、has role に値がある、house number に値がある、is juggler、続いて 空文字列 に値がある、およびon street に値がある として計算されます。 |
| **DR-88 Name** | is parent of linksの「name」は subject label、続いて 「 is parent of 」、続いて object label として計算されます。 |
| **DR-89 Is Child of is in** | is parent of linksの「is child of is in」は、リンクされた「reasoning」が「Child of is in」であるとき真になります。 |
| **DR-90 Is Parent of is in** | is parent of linksの「is parent of is in」は、リンクされた「reasoning」が「Parent of is in」であるとき真になります。 |
| **DR-91 Inverse is on** | is parent of linksの「inverse is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-92 Is Child of Holds Reversed** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されている場合、is parent of linksは「Child of Holds Reversed」と見なされます。 |
| **DR-93 Is Parent of Holds** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でない場合、is parent of linksは「Parent of Holds」と見なされます。 |
| **DR-94 Is Ancestor of is in** | is parent of linksの「is ancestor of is in」は、リンクされた「reasoning」が「Ancestor of is in」であるとき真になります。 |
| **DR-95 Subproperty is on** | is parent of linksの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-96 Is Ancestor of Holds** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、is parent of linksは「Ancestor of Holds」と見なされます。 |
| **DR-97 Is Child of is Concluded Reversed** | 次のすべてが成り立つ: フラグ「child of holds reversed」が設定されているおよびフラグ「stated as inverse」が設定されていない場合、is parent of linksは「Child of is Concluded Reversed」と見なされます。 |
| **DR-98 Is Parent of is Concluded** | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is parent of linksは「Parent of is Concluded」と見なされます。 |
| **DR-99 Is Parent of Meets is Spouse of Count** | is parent of linksの「is parent of meets is spouse of count」は is parent of linksに関連する「is spouse of links」の件数 です。 |
| **DR-100 Disjoint is on** | is parent of linksの「disjoint is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-101 Is Parent of Clashes is Spouse of** | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびis parent of meets is spouse of count が 0 より大きい場合、is parent of linksは「Parent of Clashes is Spouse of」と見なされます。 |
| **DR-102 Subject Label** | is parent of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-103 Object Label** | is parent of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-104 Is Child of is Stated and in** | 次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されている場合、is parent of linksは「Child of is Stated and in」と見なされます。 |
| **DR-105 Is Parent of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されている場合、is parent of linksは「Parent of is Stated and in」と見なされます。 |
| **DR-106 Conclusion Count** | is parent of linksの「conclusion count」は 次の条件のうち成り立つものの数: フラグ「child of is concluded reversed」が設定されているおよびフラグ「parent of is concluded」が設定されている として計算されます。 |
| **DR-107 Contradiction Count** | Is parent of linksの「contradiction count」は、次の優先順位で決まります:<br>1. フラグ「parent of clashes is spouse of」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-108 Stated Count** | is parent of linksの「stated count」は 次の条件のうち成り立つものの数: フラグ「child of is stated and in」が設定されているおよびフラグ「parent of is stated and in」が設定されている として計算されます。 |
| **DR-109 Name** | is friend of linksの「name」は subject label、続いて 「 is friend of 」、続いて object label として計算されます。 |
| **DR-110 Is Friend of is in** | is friend of linksの「is friend of is in」は、リンクされた「reasoning」が「Friend of is in」であるとき真になります。 |
| **DR-111 Is Friend of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されている場合、is friend of linksは「Friend of Stated Here」と見なされます。 |
| **DR-112 Symmetric is on** | is friend of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-113 Is Friend of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「friend of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is friend of linksは「Friend of Holds Reversed」と見なされます。 |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | is friend of linksの「is friend of from is friend of links reversed count」は is friend of linksに関連する「is friend of links」の件数 です。 |
| **DR-115 Is Friend of Holds** | 次のいずれかが成り立つ: フラグ「friend of stated here」が設定されているまたはis friend of from is friend of links reversed count が 0 より大きい場合、is friend of linksは「Friend of Holds」と見なされます。 |
| **DR-116 Is Friend of is Concluded** | 次のすべてが成り立つ: フラグ「friend of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is friend of linksは「Friend of is Concluded」と見なされます。 |
| **DR-117 Subject Label** | is friend of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-118 Object Label** | is friend of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-119 Is Friend of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されている場合、is friend of linksは「Friend of is Stated and in」と見なされます。 |
| **DR-120 Conclusion Count** | Is friend of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「friend of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-121 Stated Count** | Is friend of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「friend of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-122 Name** | has home linkの「name」は subject label、続いて 「 has home 」、続いて object label として計算されます。 |
| **DR-123 Has Home is in** | has home linkの「has home is in」は、リンクされた「reasoning」が「Home is in」を持つとき真になります。 |
| **DR-124 Has Home Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されている場合、has home linkは「Home Holds」を持つと見なされます。 |
| **DR-125 Lives At is in** | has home linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-126 Subproperty is on** | has home linkの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-127 Lives At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「home is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、has home linkは「At Holds」を満たすと見なされます。 |
| **DR-128 Has Home is Concluded** | 次のすべてが成り立つ: フラグ「home holds」が設定されているおよびフラグ「stated」が設定されていない場合、has home linkは「Home is Concluded」を持つと見なされます。 |
| **DR-129 Subject Label** | has home linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-130 Object Label** | has home linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-131 Has Home is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されている場合、has home linkは「Home is Stated and in」を持つと見なされます。 |
| **DR-132 Conclusion Count** | Has home linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「home is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-133 Stated Count** | Has home linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「home is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-134 Name** | is spouse of linksの「name」は subject label、続いて 「 is spouse of 」、続いて object label として計算されます。 |
| **DR-135 Is Spouse of is in** | is spouse of linksの「is spouse of is in」は、リンクされた「reasoning」が「Spouse of is in」であるとき真になります。 |
| **DR-136 Is Spouse of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されている場合、is spouse of linksは「Spouse of Stated Here」と見なされます。 |
| **DR-137 Symmetric is on** | is spouse of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-138 Is Spouse of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is spouse of linksは「Spouse of Holds Reversed」と見なされます。 |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of linksの「is spouse of from is spouse of links reversed count」は is spouse of linksに関連する「is spouse of links」の件数 です。 |
| **DR-140 Is Spouse of Holds** | 次のいずれかが成り立つ: フラグ「spouse of stated here」が設定されているまたはis spouse of from is spouse of links reversed count が 0 より大きい場合、is spouse of linksは「Spouse of Holds」と見なされます。 |
| **DR-141 Is Spouse of is Concluded** | 次のすべてが成り立つ: フラグ「spouse of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is spouse of linksは「Spouse of is Concluded」と見なされます。 |
| **DR-142 Subject Label** | is spouse of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-143 Object Label** | is spouse of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-144 Is Spouse of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されている場合、is spouse of linksは「Spouse of is Stated and in」と見なされます。 |
| **DR-145 Conclusion Count** | Is spouse of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「spouse of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-146 Stated Count** | Is spouse of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「spouse of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-147 Name** | attends linkの「name」は subject label、続いて 「 attends 」、続いて object label として計算されます。 |
| **DR-148 Attends is in** | attends linkの「attends is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-149 Attends Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されている場合、attends linkは「Holds」を満たすと見なされます。 |
| **DR-150 Subject is Student** | attends linkの「subject is student」は、リンクされた「subject」が「Student」であるとき真になります。 |
| **DR-151 Object is Big School** | attends linkの「object is big school」は、リンクされた「object」が「Big School」であるとき真になります。 |
| **DR-152 Attends is Concluded** | 次のすべてが成り立つ: フラグ「attends holds」が設定されているおよびフラグ「stated」が設定されていない場合、attends linkは「Is Concluded」を満たすと見なされます。 |
| **DR-153 Subject Label** | attends linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-154 Object Label** | attends linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-155 Attends is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されている場合、attends linkは「Is Stated and in」を満たすと見なされます。 |
| **DR-156 Conclusion Count** | Attends linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「attends is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-157 Stated Count** | Attends linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「attends is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-158 Name** | is ancestor of linksの「name」は subject label、続いて 「 is ancestor of 」、続いて object label として計算されます。 |
| **DR-159 Is Ancestor of is in** | is ancestor of linksの「is ancestor of is in」は、リンクされた「reasoning」が「Ancestor of is in」であるとき真になります。 |
| **DR-160 Is Ancestor of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されている場合、is ancestor of linksは「Ancestor of Stated Here」と見なされます。 |
| **DR-161 Is Ancestor of From is Parent of Links Count** | is ancestor of linksの「is ancestor of from is parent of links count」は is ancestor of linksに関連する「is parent of links」の件数 です。 |
| **DR-162 Holds Directly** | 次のいずれかが成り立つ: フラグ「ancestor of stated here」が設定されているまたはis ancestor of from is parent of links count が 0 より大きい場合、is ancestor of linksは「Directly」を満たすと見なされます。 |
| **DR-163 Is Ancestor of Reach Count** | is ancestor of linksの「is ancestor of reach count」は is ancestor of linksに関連する「vw is ancestor of links closure where holds directly」の件数 です。 |
| **DR-164 Transitive is on** | is ancestor of linksの「transitive is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-165 Is Ancestor of Holds** | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびis ancestor of reach count が 0 より大きい場合、is ancestor of linksは「Ancestor of Holds」と見なされます。 |
| **DR-166 Is Ancestor of is Concluded** | 次のすべてが成り立つ: フラグ「ancestor of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is ancestor of linksは「Ancestor of is Concluded」と見なされます。 |
| **DR-167 Subject Label** | is ancestor of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-168 Object Label** | is ancestor of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-169 Is Ancestor of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されている場合、is ancestor of linksは「Ancestor of is Stated and in」と見なされます。 |
| **DR-170 Conclusion Count** | Is ancestor of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「ancestor of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-171 Stated Count** | Is ancestor of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「ancestor of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-172 Name** | is child at home of linksの「name」は subject label、続いて 「 is a child at home of 」、続いて object label として計算されます。 |
| **DR-173 Is Child At Home of is in** | is child at home of linksの「is child at home of is in」は、リンクされた「reasoning」が「Child At Home of is in」であるとき真になります。 |
| **DR-174 Is Child At Home of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「child at home of is in」が設定されている場合、is child at home of linksは「Child At Home of Stated Here」と見なされます。 |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | is child at home of linksの「is child at home of from is child at home of paths count」は is child at home of linksに関連する「is child at home of paths」の件数 です。 |
| **DR-176 Is Child At Home of Holds** | 次のいずれかが成り立つ: フラグ「child at home of stated here」が設定されているまたはis child at home of from is child at home of paths count が 0 より大きい場合、is child at home of linksは「Child At Home of Holds」と見なされます。 |
| **DR-177 Makes Home With is in** | is child at home of linksの「makes home with is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-178 Subproperty is on** | is child at home of linksの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-179 Makes Home With Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、is child at home of linksは「Home With Holds」を満たすと見なされます。 |
| **DR-180 Is Child At Home of is Concluded** | 次のすべてが成り立つ: フラグ「child at home of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is child at home of linksは「Child At Home of is Concluded」と見なされます。 |
| **DR-181 Subject Label** | is child at home of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-182 Object Label** | is child at home of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-183 Is Child At Home of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「child at home of is in」が設定されている場合、is child at home of linksは「Child At Home of is Stated and in」と見なされます。 |
| **DR-184 Conclusion Count** | Is child at home of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「child at home of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-185 Stated Count** | Is child at home of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「child at home of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-186 Name** | is spouse at home of linksの「name」は subject label、続いて 「 is a spouse at home of 」、続いて object label として計算されます。 |
| **DR-187 Is Spouse At Home of is in** | is spouse at home of linksの「is spouse at home of is in」は、リンクされた「reasoning」が「Spouse At Home of is in」であるとき真になります。 |
| **DR-188 Is Spouse At Home of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse at home of is in」が設定されている場合、is spouse at home of linksは「Spouse At Home of Stated Here」と見なされます。 |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | is spouse at home of linksの「is spouse at home of from is spouse at home of paths count」は is spouse at home of linksに関連する「is spouse at home of paths」の件数 です。 |
| **DR-190 Is Spouse At Home of Holds** | 次のいずれかが成り立つ: フラグ「spouse at home of stated here」が設定されているまたはis spouse at home of from is spouse at home of paths count が 0 より大きい場合、is spouse at home of linksは「Spouse At Home of Holds」と見なされます。 |
| **DR-191 Makes Home With is in** | is spouse at home of linksの「makes home with is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-192 Subproperty is on** | is spouse at home of linksの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-193 Makes Home With Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、is spouse at home of linksは「Home With Holds」を満たすと見なされます。 |
| **DR-194 Is Spouse At Home of is Concluded** | 次のすべてが成り立つ: フラグ「spouse at home of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is spouse at home of linksは「Spouse At Home of is Concluded」と見なされます。 |
| **DR-195 Subject Label** | is spouse at home of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-196 Object Label** | is spouse at home of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-197 Is Spouse At Home of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse at home of is in」が設定されている場合、is spouse at home of linksは「Spouse At Home of is Stated and in」と見なされます。 |
| **DR-198 Conclusion Count** | Is spouse at home of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「spouse at home of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-199 Stated Count** | Is spouse at home of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「spouse at home of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-200 Name** | lives at linkの「name」は subject label、続いて 「 lives at 」、続いて object label として計算されます。 |
| **DR-201 Lives At is in** | lives at linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-202 Lives At Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されている場合、lives at linkは「At Stated Here」を満たすと見なされます。 |
| **DR-203 Lives At From Has Home Links Count** | lives at linkの「lives at from has home links count」は lives at linkに関連する「has home links」の件数 です。 |
| **DR-204 Lives At From Lives At Paths Count** | lives at linkの「lives at from lives at paths count」は lives at linkに関連する「lives at paths」の件数 です。 |
| **DR-205 Lives At Holds** | 次のいずれかが成り立つ: フラグ「lives at stated here」が設定されている、lives at from has home links count が 0 より大きい、またはlives at from lives at paths count が 0 より大きい場合、lives at linkは「At Holds」を満たすと見なされます。 |
| **DR-206 Lives At is Concluded** | 次のすべてが成り立つ: フラグ「lives at holds」が設定されているおよびフラグ「stated」が設定されていない場合、lives at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-207 Subject Label** | lives at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-208 Object Label** | lives at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-209 Lives At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されている場合、lives at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-210 Conclusion Count** | Lives at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「lives at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-211 Stated Count** | Lives at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「lives at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-212 Name** | is grandparent of linksの「name」は subject label、続いて 「 is grandparent of 」、続いて object label として計算されます。 |
| **DR-213 Is Grandparent of is in** | is grandparent of linksの「is grandparent of is in」は、リンクされた「reasoning」が「Grandparent of is in」であるとき真になります。 |
| **DR-214 Is Grandparent of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of linksは「Grandparent of Stated Here」と見なされます。 |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of linksの「is grandparent of from is grandparent of paths count」は is grandparent of linksに関連する「is grandparent of paths」の件数 です。 |
| **DR-216 Is Grandparent of Holds** | 次のいずれかが成り立つ: フラグ「grandparent of stated here」が設定されているまたはis grandparent of from is grandparent of paths count が 0 より大きい場合、is grandparent of linksは「Grandparent of Holds」と見なされます。 |
| **DR-217 Is Grandparent of is Concluded** | 次のすべてが成り立つ: フラグ「grandparent of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is grandparent of linksは「Grandparent of is Concluded」と見なされます。 |
| **DR-218 Subject Label** | is grandparent of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-219 Object Label** | is grandparent of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-220 Is Grandparent of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of linksは「Grandparent of is Stated and in」と見なされます。 |
| **DR-221 Conclusion Count** | Is grandparent of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「grandparent of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-222 Stated Count** | Is grandparent of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「grandparent of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-223 Name** | is sibling of linksの「name」は subject label、続いて 「 is sibling of 」、続いて object label として計算されます。 |
| **DR-224 Is Sibling of is in** | is sibling of linksの「is sibling of is in」は、リンクされた「reasoning」が「Sibling of is in」であるとき真になります。 |
| **DR-225 Is Sibling of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されている場合、is sibling of linksは「Sibling of Stated Here」と見なされます。 |
| **DR-226 Symmetric is on** | is sibling of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-227 Is Sibling of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「sibling of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is sibling of linksは「Sibling of Holds Reversed」と見なされます。 |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of linksの「is sibling of from is sibling of links reversed count」は is sibling of linksに関連する「is sibling of links」の件数 です。 |
| **DR-229 Is Sibling of Holds** | 次のいずれかが成り立つ: フラグ「sibling of stated here」が設定されているまたはis sibling of from is sibling of links reversed count が 0 より大きい場合、is sibling of linksは「Sibling of Holds」と見なされます。 |
| **DR-230 Is Sibling of is Concluded** | 次のすべてが成り立つ: フラグ「sibling of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is sibling of linksは「Sibling of is Concluded」と見なされます。 |
| **DR-231 Subject Label** | is sibling of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-232 Object Label** | is sibling of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-233 Is Sibling of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されている場合、is sibling of linksは「Sibling of is Stated and in」と見なされます。 |
| **DR-234 Conclusion Count** | Is sibling of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「sibling of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-235 Stated Count** | Is sibling of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「sibling of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-236 Name** | teaches at linkの「name」は subject label、続いて 「 teaches at 」、続いて object label として計算されます。 |
| **DR-237 Teaches At is in** | teaches at linkの「teaches at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-238 Teaches At Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches at is in」が設定されている場合、teaches at linkは「At Stated Here」を満たすと見なされます。 |
| **DR-239 Teaches At From Teaches At Paths Count** | teaches at linkの「teaches at from teaches at paths count」は teaches at linkに関連する「teaches at paths」の件数 です。 |
| **DR-240 Teaches At Holds** | 次のいずれかが成り立つ: フラグ「teaches at stated here」が設定されているまたはteaches at from teaches at paths count が 0 より大きい場合、teaches at linkは「At Holds」を満たすと見なされます。 |
| **DR-241 Teaches At is Concluded** | 次のすべてが成り立つ: フラグ「teaches at holds」が設定されているおよびフラグ「stated」が設定されていない場合、teaches at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-242 Subject Label** | teaches at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-243 Object Label** | teaches at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-244 Teaches At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches at is in」が設定されている場合、teaches at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-245 Conclusion Count** | Teaches at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「teaches at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-246 Stated Count** | Teaches at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「teaches at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-247 Name** | is classmate of linksの「name」は subject label、続いて 「 is classmate of 」、続いて object label として計算されます。 |
| **DR-248 Is Classmate of is in** | is classmate of linksの「is classmate of is in」は、リンクされた「reasoning」が「Classmate of is in」であるとき真になります。 |
| **DR-249 Is Classmate of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されている場合、is classmate of linksは「Classmate of Stated Here」と見なされます。 |
| **DR-250 Symmetric is on** | is classmate of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-251 Is Classmate of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「classmate of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is classmate of linksは「Classmate of Holds Reversed」と見なされます。 |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of linksの「is classmate of from is classmate of links reversed count」は is classmate of linksに関連する「is classmate of links」の件数 です。 |
| **DR-253 Is Classmate of Holds** | 次のいずれかが成り立つ: フラグ「classmate of stated here」が設定されているまたはis classmate of from is classmate of links reversed count が 0 より大きい場合、is classmate of linksは「Classmate of Holds」と見なされます。 |
| **DR-254 Is Classmate of is Concluded** | 次のすべてが成り立つ: フラグ「classmate of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is classmate of linksは「Classmate of is Concluded」と見なされます。 |
| **DR-255 Subject Label** | is classmate of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-256 Object Label** | is classmate of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-257 Is Classmate of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されている場合、is classmate of linksは「Classmate of is Stated and in」と見なされます。 |
| **DR-258 Conclusion Count** | Is classmate of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「classmate of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-259 Stated Count** | Is classmate of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「classmate of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-260 Name** | makes home with linkの「name」は subject label、続いて 「 makes their home with 」、続いて object label として計算されます。 |
| **DR-261 Makes Home With is in** | makes home with linkの「makes home with is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-262 Makes Home With Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「makes home with is in」が設定されている場合、makes home with linkは「Home With Stated Here」を満たすと見なされます。 |
| **DR-263 Makes Home With From is Child At Home of Links Count** | makes home with linkの「makes home with from is child at home of links count」は makes home with linkに関連する「is child at home of links」の件数 です。 |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | makes home with linkの「makes home with from is child at home of paths count」は makes home with linkに関連する「is child at home of paths」の件数 です。 |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | makes home with linkの「makes home with from is spouse at home of links count」は makes home with linkに関連する「is spouse at home of links」の件数 です。 |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | makes home with linkの「makes home with from is spouse at home of paths count」は makes home with linkに関連する「is spouse at home of paths」の件数 です。 |
| **DR-267 Holds Directly** | 次のいずれかが成り立つ: フラグ「makes home with stated here」が設定されている、makes home with from is child at home of links count が 0 より大きい、makes home with from is child at home of paths count が 0 より大きい、makes home with from is spouse at home of links count が 0 より大きい、またはmakes home with from is spouse at home of paths count が 0 より大きい場合、makes home with linkは「Directly」を満たすと見なされます。 |
| **DR-268 Makes Home With Reach Count** | makes home with linkの「makes home with reach count」は makes home with linkに関連する「vw makes home with links closure where holds directly」の件数 です。 |
| **DR-269 Transitive is on** | makes home with linkの「transitive is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-270 Makes Home With Holds** | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびmakes home with reach count が 0 より大きい場合、makes home with linkは「Home With Holds」を満たすと見なされます。 |
| **DR-271 Makes Home With is Concluded** | 次のすべてが成り立つ: フラグ「makes home with holds」が設定されているおよびフラグ「stated」が設定されていない場合、makes home with linkは「Home With is Concluded」を満たすと見なされます。 |
| **DR-272 Subject Label** | makes home with linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-273 Object Label** | makes home with linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-274 Makes Home With is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「makes home with is in」が設定されている場合、makes home with linkは「Home With is Stated and in」を満たすと見なされます。 |
| **DR-275 Conclusion Count** | Makes home with linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「makes home with is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-276 Stated Count** | Makes home with linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「makes home with is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-277 Name** | plays at linkの「name」は subject label、続いて 「 plays at 」、続いて object label として計算されます。 |
| **DR-278 Plays At is in** | plays at linkの「plays at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-279 Plays At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されている場合、plays at linkは「At Holds」を満たすと見なされます。 |
| **DR-280 Plays At is Concluded** | 次のすべてが成り立つ: フラグ「plays at holds」が設定されているおよびフラグ「stated」が設定されていない場合、plays at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-281 Subject Label** | plays at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-282 Object Label** | plays at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-283 Plays At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されている場合、plays at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-284 Conclusion Count** | Plays at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「plays at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-285 Stated Count** | Plays at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「plays at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-286 Name** | teaches linkの「name」は subject label、続いて 「 teaches 」、続いて object label として計算されます。 |
| **DR-287 Teaches is in** | teaches linkの「teaches is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-288 Teaches Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されている場合、teaches linkは「Holds」を満たすと見なされます。 |
| **DR-289 Teaches is Concluded** | 次のすべてが成り立つ: フラグ「teaches holds」が設定されているおよびフラグ「stated」が設定されていない場合、teaches linkは「Is Concluded」を満たすと見なされます。 |
| **DR-290 Subject Label** | teaches linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-291 Object Label** | teaches linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-292 Teaches is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されている場合、teaches linkは「Is Stated and in」を満たすと見なされます。 |
| **DR-293 Conclusion Count** | Teaches linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「teaches is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-294 Stated Count** | Teaches linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「teaches is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-295 World Now** | reasoningの「world now」は clock instant に値がある場合は 次のすべてが成り立つ: フラグ「clock is running」が設定されているおよびclock set at に値がある場合は clock instant の clock set at から 現在の日時 までの秒数 かける clock speed を小数第 0 位に丸めたもの 秒後、それ以外の場合は clock instant、それ以外の場合は 値なし として計算されます。 ⚠︎ 機械的 <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | reasoningの「attends links conclusion count」は reasoningに関連する「attends links」全体での「conclusion count」の合計 です。 |
| **DR-297 Attends Links Stated Count** | reasoningの「attends links stated count」は reasoningに関連する「attends links」全体での「stated count」の合計 です。 |
| **DR-298 Has Home Links Conclusion Count** | reasoningの「has home links conclusion count」は reasoningに関連する「has home links」全体での「conclusion count」の合計 です。 |
| **DR-299 Has Home Links Stated Count** | reasoningの「has home links stated count」は reasoningに関連する「has home links」全体での「stated count」の合計 です。 |
| **DR-300 Individuals Conclusion Count** | reasoningの「individuals conclusion count」は reasoningに関連する「individuals」全体での「conclusion count」の合計 です。 |
| **DR-301 Individuals Contradiction Count** | reasoningの「individuals contradiction count」は reasoningに関連する「individuals」全体での「contradiction count」の合計 です。 |
| **DR-302 Individuals Stated Count** | reasoningの「individuals stated count」は reasoningに関連する「individuals」全体での「stated count」の合計 です。 |
| **DR-303 Is Ancestor of Links Conclusion Count** | reasoningの「is ancestor of links conclusion count」は reasoningに関連する「is ancestor of links」全体での「conclusion count」の合計 です。 |
| **DR-304 Is Ancestor of Links Stated Count** | reasoningの「is ancestor of links stated count」は reasoningに関連する「is ancestor of links」全体での「stated count」の合計 です。 |
| **DR-305 Is Child At Home of Links Conclusion Count** | reasoningの「is child at home of links conclusion count」は reasoningに関連する「is child at home of links」全体での「conclusion count」の合計 です。 |
| **DR-306 Is Child At Home of Links Stated Count** | reasoningの「is child at home of links stated count」は reasoningに関連する「is child at home of links」全体での「stated count」の合計 です。 |
| **DR-307 Is Classmate of Links Conclusion Count** | reasoningの「is classmate of links conclusion count」は reasoningに関連する「is classmate of links」全体での「conclusion count」の合計 です。 |
| **DR-308 Is Classmate of Links Stated Count** | reasoningの「is classmate of links stated count」は reasoningに関連する「is classmate of links」全体での「stated count」の合計 です。 |
| **DR-309 Is Friend of Links Conclusion Count** | reasoningの「is friend of links conclusion count」は reasoningに関連する「is friend of links」全体での「conclusion count」の合計 です。 |
| **DR-310 Is Friend of Links Stated Count** | reasoningの「is friend of links stated count」は reasoningに関連する「is friend of links」全体での「stated count」の合計 です。 |
| **DR-311 Is Grandparent of Links Conclusion Count** | reasoningの「is grandparent of links conclusion count」は reasoningに関連する「is grandparent of links」全体での「conclusion count」の合計 です。 |
| **DR-312 Is Grandparent of Links Stated Count** | reasoningの「is grandparent of links stated count」は reasoningに関連する「is grandparent of links」全体での「stated count」の合計 です。 |
| **DR-313 Is Parent of Links Conclusion Count** | reasoningの「is parent of links conclusion count」は reasoningに関連する「is parent of links」全体での「conclusion count」の合計 です。 |
| **DR-314 Is Parent of Links Contradiction Count** | reasoningの「is parent of links contradiction count」は reasoningに関連する「is parent of links」全体での「contradiction count」の合計 です。 |
| **DR-315 Is Parent of Links Stated Count** | reasoningの「is parent of links stated count」は reasoningに関連する「is parent of links」全体での「stated count」の合計 です。 |
| **DR-316 Is Sibling of Links Conclusion Count** | reasoningの「is sibling of links conclusion count」は reasoningに関連する「is sibling of links」全体での「conclusion count」の合計 です。 |
| **DR-317 Is Sibling of Links Stated Count** | reasoningの「is sibling of links stated count」は reasoningに関連する「is sibling of links」全体での「stated count」の合計 です。 |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | reasoningの「is spouse at home of links conclusion count」は reasoningに関連する「is spouse at home of links」全体での「conclusion count」の合計 です。 |
| **DR-319 Is Spouse At Home of Links Stated Count** | reasoningの「is spouse at home of links stated count」は reasoningに関連する「is spouse at home of links」全体での「stated count」の合計 です。 |
| **DR-320 Is Spouse of Links Conclusion Count** | reasoningの「is spouse of links conclusion count」は reasoningに関連する「is spouse of links」全体での「conclusion count」の合計 です。 |
| **DR-321 Is Spouse of Links Stated Count** | reasoningの「is spouse of links stated count」は reasoningに関連する「is spouse of links」全体での「stated count」の合計 です。 |
| **DR-322 Lives At Links Conclusion Count** | reasoningの「lives at links conclusion count」は reasoningに関連する「lives at links」全体での「conclusion count」の合計 です。 |
| **DR-323 Lives At Links Stated Count** | reasoningの「lives at links stated count」は reasoningに関連する「lives at links」全体での「stated count」の合計 です。 |
| **DR-324 Makes Home With Links Conclusion Count** | reasoningの「makes home with links conclusion count」は reasoningに関連する「makes home with links」全体での「conclusion count」の合計 です。 |
| **DR-325 Makes Home With Links Stated Count** | reasoningの「makes home with links stated count」は reasoningに関連する「makes home with links」全体での「stated count」の合計 です。 |
| **DR-326 Plays At Links Conclusion Count** | reasoningの「plays at links conclusion count」は reasoningに関連する「plays at links」全体での「conclusion count」の合計 です。 |
| **DR-327 Plays At Links Stated Count** | reasoningの「plays at links stated count」は reasoningに関連する「plays at links」全体での「stated count」の合計 です。 |
| **DR-328 Teaches At Links Conclusion Count** | reasoningの「teaches at links conclusion count」は reasoningに関連する「teaches at links」全体での「conclusion count」の合計 です。 |
| **DR-329 Teaches At Links Stated Count** | reasoningの「teaches at links stated count」は reasoningに関連する「teaches at links」全体での「stated count」の合計 です。 |
| **DR-330 Teaches Links Conclusion Count** | reasoningの「teaches links conclusion count」は reasoningに関連する「teaches links」全体での「conclusion count」の合計 です。 |
| **DR-331 Teaches Links Stated Count** | reasoningの「teaches links stated count」は reasoningに関連する「teaches links」全体での「stated count」の合計 です。 |
| **DR-332 Bandstand Member Count** | reasoningの「bandstand member count」は reasoningの「individuals」のうち、「Bandstand」であるものの件数 です。 |
| **DR-333 Big School Member Count** | reasoningの「big school member count」は reasoningの「individuals」のうち、「Big School」であるものの件数 です。 |
| **DR-334 Big School Student Member Count** | reasoningの「big school student member count」は reasoningの「individuals」のうち、「Big School Student」であるものの件数 です。 |
| **DR-335 Building Member Count** | reasoningの「building member count」は reasoningの「individuals」のうち、「Building」であるものの件数 です。 |
| **DR-336 Child At Home Member Count** | reasoningの「child at home member count」は reasoningの「individuals」のうち、「Child At Home」であるものの件数 です。 |
| **DR-337 Empty Building Member Count** | reasoningの「empty building member count」は reasoningの「individuals」のうち、「Empty Building」であるものの件数 です。 |
| **DR-338 Has No Home Stated Member Count** | reasoningの「has no home stated member count」は reasoningの「individuals」のうち、「Has No Home Stated」であるものの件数 です。 |
| **DR-339 House Member Count** | reasoningの「house member count」は reasoningの「individuals」のうち、「House」であるものの件数 です。 |
| **DR-340 Juggles Member Count** | reasoningの「juggles member count」は reasoningの「individuals」のうち、「Juggles」であるものの件数 です。 |
| **DR-341 Not a Parent Member Count** | reasoningの「not a parent member count」は reasoningの「individuals」のうち、「Not a Parent」であるものの件数 です。 |
| **DR-342 Person Member Count** | reasoningの「person member count」は reasoningの「individuals」のうち、「Person」であるものの件数 です。 |
| **DR-343 School Member Count** | reasoningの「school member count」は reasoningの「individuals」のうち、「School」であるものの件数 です。 |
| **DR-344 Student Member Count** | reasoningの「student member count」は reasoningの「individuals」のうち、「Student」であるものの件数 です。 |
| **DR-345 Teacher Member Count** | reasoningの「teacher member count」は reasoningの「individuals」のうち、「Teacher」であるものの件数 です。 |
| **DR-346 Count of Stated Facts** | reasoningの「count of stated facts」は attends links stated count たす has home links stated count たす individuals stated count たす is ancestor of links stated count たす is child at home of links stated count たす is classmate of links stated count たす is friend of links stated count たす is grandparent of links stated count たす is parent of links stated count たす is sibling of links stated count たす is spouse at home of links stated count たす is spouse of links stated count たす lives at links stated count たす makes home with links stated count たす plays at links stated count たす teaches at links stated count たす teaches links stated count として計算されます。 |
| **DR-347 Count of Conclusions** | reasoningの「count of conclusions」は attends links conclusion count たす has home links conclusion count たす individuals conclusion count たす is ancestor of links conclusion count たす is child at home of links conclusion count たす is classmate of links conclusion count たす is friend of links conclusion count たす is grandparent of links conclusion count たす is parent of links conclusion count たす is sibling of links conclusion count たす is spouse at home of links conclusion count たす is spouse of links conclusion count たす lives at links conclusion count たす makes home with links conclusion count たす plays at links conclusion count たす teaches at links conclusion count たす teaches links conclusion count として計算されます。 |
| **DR-348 Count of Contradictions** | reasoningの「count of contradictions」は individuals contradiction count たす is parent of links contradiction count として計算されます。 |
| **DR-349 Count of Violations** | reasoningの「count of violations」は 0 として計算されます。 |
| **DR-350 Is Consistent** | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of violations が 0 である場合、reasoningは「Consistent」と見なされます。 |
| **DR-351 Name** | is spouse at home of pathsの「name」は path start label、続いて 「 is a spouse at home of 」、続いて path end label として計算されます。 |
| **DR-352 Path Start** | is spouse at home of pathsの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-353 Path End** | is spouse at home of pathsの「path end」は、リンクされた「upper」の「object」です。 |
| **DR-354 Upper Holds** | is spouse at home of pathsの「upper holds」は、リンクされた「upper」が「Spouse of Holds」であるとき真になります。 |
| **DR-355 Meets** | path start が path end でない場合、is spouse at home of pathsは「」を満たすと見なされます。 |
| **DR-356 Chain is on** | is spouse at home of pathsの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-357 Start is Has No Home Stated** | is spouse at home of pathsの「start is has no home stated」は、リンクされた「path start」が「Has No Home Stated」であるとき真になります。 |
| **DR-358 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「start is has no home stated」が設定されている場合、is spouse at home of pathsは「」を満たすと見なされます。 |
| **DR-359 Is Spouse At Home of is in** | is spouse at home of pathsの「is spouse at home of is in」は、リンクされた「reasoning」が「Spouse At Home of is in」であるとき真になります。 |
| **DR-360 Is Spouse At Home of Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「spouse at home of is in」が設定されている場合、is spouse at home of pathsは「Spouse At Home of Holds」と見なされます。 |
| **DR-361 Makes Home With is in** | is spouse at home of pathsの「makes home with is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-362 Subproperty is on** | is spouse at home of pathsの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-363 Makes Home With Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「spouse at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でない場合、is spouse at home of pathsは「Home With Holds」を満たすと見なされます。 |
| **DR-364 Path Start Label** | is spouse at home of pathsの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-365 Path End Label** | is spouse at home of pathsの「path end label」は、リンクされた「upper」の「object label」です。 |
| **DR-366 Name** | is grandparent of pathsの「name」は path start label、続いて 「 is grandparent of 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-367 Path Start** | is grandparent of pathsの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-368 Middle** | is grandparent of pathsの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-369 Lower Start** | is grandparent of pathsの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-370 Path End** | is grandparent of pathsの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-371 Upper Holds** | is grandparent of pathsの「upper holds」は、リンクされた「upper」が「Parent of Holds」であるとき真になります。 |
| **DR-372 Lower Holds** | is grandparent of pathsの「lower holds」は、リンクされた「lower」が「Parent of Holds」であるとき真になります。 |
| **DR-373 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、is grandparent of pathsは「」を満たすと見なされます。 |
| **DR-374 Chain is on** | is grandparent of pathsの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-375 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、is grandparent of pathsは「」を満たすと見なされます。 |
| **DR-376 Is Grandparent of is in** | is grandparent of pathsの「is grandparent of is in」は、リンクされた「reasoning」が「Grandparent of is in」であるとき真になります。 |
| **DR-377 Is Grandparent of Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of pathsは「Grandparent of Holds」と見なされます。 |
| **DR-378 Path Start Label** | is grandparent of pathsの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-379 Middle Label** | is grandparent of pathsの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-380 Path End Label** | is grandparent of pathsの「path end label」は、リンクされた「lower」の「object label」です。 |
| **DR-381 Name** | is child at home of pathsの「name」は path start label、続いて 「 is a child at home of 」、続いて path end label として計算されます。 |
| **DR-382 Path Start** | is child at home of pathsの「path start」は、リンクされた「upper」の「object」です。 |
| **DR-383 Path End** | is child at home of pathsの「path end」は、リンクされた「upper」の「subject」です。 |
| **DR-384 Upper Holds** | is child at home of pathsの「upper holds」は、リンクされた「upper」が「Child of Holds Reversed」であるとき真になります。 |
| **DR-385 Meets** | path start が path end でない場合、is child at home of pathsは「」を満たすと見なされます。 |
| **DR-386 Chain is on** | is child at home of pathsの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-387 Start is Child At Home** | is child at home of pathsの「start is child at home」は、リンクされた「path start」が「Child At Home」であるとき真になります。 |
| **DR-388 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「start is child at home」が設定されている場合、is child at home of pathsは「」を満たすと見なされます。 |
| **DR-389 Is Child At Home of is in** | is child at home of pathsの「is child at home of is in」は、リンクされた「reasoning」が「Child At Home of is in」であるとき真になります。 |
| **DR-390 Is Child At Home of Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「child at home of is in」が設定されている場合、is child at home of pathsは「Child At Home of Holds」と見なされます。 |
| **DR-391 Makes Home With is in** | is child at home of pathsの「makes home with is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-392 Subproperty is on** | is child at home of pathsの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-393 Makes Home With Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「child at home of is in」が設定されている、フラグ「makes home with is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でない場合、is child at home of pathsは「Home With Holds」を満たすと見なされます。 |
| **DR-394 Path Start Label** | is child at home of pathsの「path start label」は、リンクされた「upper」の「object label」です。 |
| **DR-395 Path End Label** | is child at home of pathsの「path end label」は、リンクされた「upper」の「subject label」です。 |
| **DR-396 Name** | lives at pathの「name」は path start label、続いて 「 lives at 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-397 Path Start** | lives at pathの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-398 Middle** | lives at pathの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-399 Lower Start** | lives at pathの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-400 Path End** | lives at pathの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-401 Upper Holds** | lives at pathの「upper holds」は、リンクされた「upper」が「Makes Home With Holds」であるとき真になります。 |
| **DR-402 Lower Holds** | lives at pathの「lower holds」は、リンクされた「lower」が「Home Holds」を持つとき真になります。 |
| **DR-403 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、lives at pathは「」を満たすと見なされます。 |
| **DR-404 Chain is on** | lives at pathの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-405 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、lives at pathは「」を満たすと見なされます。 |
| **DR-406 Lives At is in** | lives at pathの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-407 Lives At Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「lives at is in」が設定されている場合、lives at pathは「At Holds」を満たすと見なされます。 |
| **DR-408 Path Start Label** | lives at pathの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-409 Middle Label** | lives at pathの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-410 Path End Label** | lives at pathの「path end label」は、リンクされた「lower」の「object label」です。 |
| **DR-411 Name** | teaches at pathの「name」は path start label、続いて 「 teaches at 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-412 Path Start** | teaches at pathの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-413 Middle** | teaches at pathの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-414 Lower Start** | teaches at pathの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-415 Path End** | teaches at pathの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-416 Upper Holds** | teaches at pathの「upper holds」は、リンクされた「upper」が「Teaches Holds」であるとき真になります。 |
| **DR-417 Lower Holds** | teaches at pathの「lower holds」は、リンクされた「lower」が「Attends Holds」であるとき真になります。 |
| **DR-418 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、teaches at pathは「」を満たすと見なされます。 |
| **DR-419 Chain is on** | teaches at pathの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-420 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、teaches at pathは「」を満たすと見なされます。 |
| **DR-421 Teaches At is in** | teaches at pathの「teaches at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-422 Teaches At Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「teaches at is in」が設定されている場合、teaches at pathは「At Holds」を満たすと見なされます。 |
| **DR-423 Path Start Label** | teaches at pathの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-424 Middle Label** | teaches at pathの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-425 Path End Label** | teaches at pathの「path end label」は、リンクされた「lower」の「object label」です。 |

## 5 スキーマへのトレーサビリティ

_式の列は ドキュメント 記法によるルールの定義です —
ルールブックが保持するのと同じロジックを、ビジネス読者向けに記したものです。_

| スキーマ要素 | 種別 | 式 |
|----------------|------|------------|
| **Individuals.Name** | 数式 | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | 参照 | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | 数式 | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | 集計 | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | 参照 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | 数式 | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | 参照 | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | 数式 | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | 集計 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | 数式 | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | 参照 | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | 数式 | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | 参照 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | 集計 | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | 参照 | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | 数式 | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | 集計 | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | 参照 | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | 数式 | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | 参照 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | 数式 | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | 参照 | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | 数式 | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | 参照 | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | 数式 | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | 数式 | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | 参照 | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | 数式 | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | 集計 | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | 集計 | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | 集計 | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | 集計 | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | 集計 | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | 集計 | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | 集計 | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | 集計 | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | 集計 | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | 数式 | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | 数式 | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | 参照 | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | 数式 | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | 数式 | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | 参照 | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | 数式 | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | 集計 | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | 数式 | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | 数式 | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | 集計 | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | 数式 | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | 数式 | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | 数式 | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | 数式 | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | 集計 | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | 参照 | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | 数式 | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | 集計 | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | 集計 | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | 数式 | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | 参照 | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | 数式 | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | 参照 | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | 数式 | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | 参照 | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | 数式 | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | 数式 | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | 数式 | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | 数式 | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | 数式 | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | 数式 | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | 数式 | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | 数式 | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | 数式 | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | 数式 | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | 参照 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | 数式 | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | 数式 | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | 数式 | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | 数式 | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | 数式 | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | 数式 | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | 数式 | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | 数式 | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | 数式 | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | 数式 | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | 数式 | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | 数式 | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | 数式 | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | 参照 | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | 参照 | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | 参照 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | 数式 | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | 数式 | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | 参照 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | 数式 | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | 数式 | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | 数式 | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | 集計 | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | 参照 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | 数式 | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | 数式 | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | 数式 | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | 数式 | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | 数式 | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | 数式 | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | 参照 | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | 数式 | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | 数式 | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | 集計 | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | 数式 | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | 数式 | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | 数式 | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | 数式 | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | 数式 | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | 数式 | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | 参照 | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | 数式 | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | 数式 | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | 数式 | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | 数式 | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | 数式 | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | 数式 | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | 参照 | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | 数式 | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | 数式 | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | 集計 | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | 数式 | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | 数式 | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | 数式 | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | 数式 | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | 数式 | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | 数式 | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | 参照 | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | 数式 | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | 参照 | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | 参照 | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | 数式 | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | 数式 | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | 数式 | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | 数式 | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | 参照 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | 数式 | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | 集計 | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | 数式 | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | 集計 | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | 参照 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | 数式 | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | 数式 | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | 数式 | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | 数式 | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | 数式 | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | 参照 | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | 数式 | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | 集計 | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | 数式 | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | 参照 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | 数式 | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | 数式 | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | 数式 | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | 数式 | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | 数式 | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | 参照 | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | 数式 | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | 集計 | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | 数式 | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | 参照 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | 数式 | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | 数式 | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | 数式 | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | 数式 | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | 数式 | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | 数式 | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | 数式 | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | 集計 | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | 集計 | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | 数式 | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | 数式 | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | 数式 | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | 数式 | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | 数式 | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | 参照 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | 数式 | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | 集計 | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | 数式 | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | 数式 | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | 数式 | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | 数式 | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | 数式 | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | 参照 | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | 数式 | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | 数式 | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | 集計 | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | 数式 | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | 数式 | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | 数式 | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | 数式 | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | 数式 | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | 数式 | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | 参照 | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | 数式 | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | 集計 | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | 数式 | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | 数式 | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | 数式 | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | 数式 | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | 数式 | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | 数式 | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | 参照 | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | 数式 | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | 参照 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | 数式 | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | 集計 | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | 数式 | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | 数式 | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | 数式 | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | 数式 | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | 数式 | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | 数式 | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | 参照 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | 数式 | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | 集計 | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | 集計 | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | 集計 | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | 集計 | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | 数式 | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | 集計 | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | 参照 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | 数式 | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | 数式 | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | 数式 | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | 数式 | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | 数式 | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | 数式 | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | 参照 | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | 数式 | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | 数式 | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | 数式 | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | 数式 | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | 数式 | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | 数式 | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | 参照 | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | 数式 | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | 数式 | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | 数式 | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | 数式 | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | 数式 | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | 数式 | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | 集計 | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | 集計 | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | 集計 | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | 集計 | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | 集計 | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | 集計 | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | 集計 | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | 集計 | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | 集計 | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | 集計 | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | 集計 | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | 集計 | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | 集計 | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | 集計 | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | 集計 | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | 集計 | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | 集計 | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | 集計 | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | 集計 | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | 集計 | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | 集計 | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | 集計 | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | 集計 | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | 集計 | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | 集計 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 集計 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | 集計 | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | 集計 | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | 集計 | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | 集計 | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 集計 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 集計 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | 集計 | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | 集計 | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | 集計 | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | 集計 | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | 集計 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 数式 | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 数式 | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 数式 | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 数式 | `0` |
| **Reasoning.IsConsistent** | 数式 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | 数式 | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | 参照 | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | 参照 | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | 参照 | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | 数式 | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | 参照 | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | 参照 | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | 数式 | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | 参照 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | 数式 | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | 参照 | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | 参照 | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | 数式 | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | 参照 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | 参照 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | 参照 | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | 参照 | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | 参照 | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | 参照 | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | 数式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | 参照 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | 数式 | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | 参照 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | 参照 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | 参照 | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | 数式 | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | 参照 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | 参照 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | 参照 | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | 数式 | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | 参照 | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | 参照 | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | 数式 | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | 参照 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | 数式 | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | 参照 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | 参照 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | 数式 | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | 参照 | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | 参照 | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | 参照 | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | 参照 | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | 参照 | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | 参照 | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | 数式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | 数式 | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | 参照 | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | 参照 | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | 参照 | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | 数式 | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | 参照 | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | 参照 | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | 参照 | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | 参照 | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | 参照 | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | 参照 | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | 数式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | 参照 | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | 数式 | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | 参照 | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | 参照 | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | 参照 | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross** が考案し、**SBVR** の慣例に従う宣言的なビジネスルール表記 — は近日対応予定です。それまでは、このページに通常のドキュメントを表示します。 [www.RonRoss.info](https://www.RonRoss.info)
