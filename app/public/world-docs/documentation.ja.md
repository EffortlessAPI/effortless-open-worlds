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
| Keeps House At As Object Count | Individualの「keeps house at links」のうち、「House At Holds」を満たすものの件数。 | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | Individualの「lives at links」のうち、「At Holds」を満たすものの件数。 | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | Individualの「parent home links」のうち、「Parent Home Holds」であるものの件数。 | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | Individualの「spouse home links」のうち、「Spouse Home Holds」であるものの件数。 | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: has home as object count が 0 より大きい、keeps house at as object count が 0 より大きい、lives at as object count が 0 より大きい、parent home as object count が 0 より大きい、spouse home as object count が 0 より大きい、house number に値がある、またはon street に値があるとき真。 | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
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

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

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
| Keeps House At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「home is in」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「home is in」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | 次のすべてが成り立つ: フラグ「home holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Has Home is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されているとき真。 | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「home is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「home is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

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
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | subject label、続いて 「 lives at a parent's home 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent home is in」が設定されているとき真。 | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | Parent home linkに関連する「parent home paths」の件数。 | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | 次のいずれかが成り立つ: フラグ「parent home stated here」が設定されているまたはparent home from parent home paths count が 0 より大きいとき真。 | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「lives at is in」が設定されている、フラグ「parent home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | 次のすべてが成り立つ: フラグ「parent home holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent home is in」が設定されているとき真。 | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「parent home is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「parent home is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | subject label、続いて 「 lives at their spouse's home 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse home is in」が設定されているとき真。 | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | Spouse home linkに関連する「spouse home paths」の件数。 | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | 次のいずれかが成り立つ: フラグ「spouse home stated here」が設定されているまたはspouse home from spouse home paths count が 0 より大きいとき真。 | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | 次のすべてが成り立つ: フラグ「spouse home holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse home is in」が設定されているとき真。 | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「spouse home is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「spouse home is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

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
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | subject label、続いて 「 keeps house at 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「keeps house at is in」が設定されているとき真。 | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | Keeps house at linkに関連する「has home links」の件数。 | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | Keeps house at linkに関連する「spouse home links」の件数。 | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | Keeps house at linkに関連する「spouse home paths」の件数。 | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | 次のいずれかが成り立つ: フラグ「keeps house at stated here」が設定されている、keeps house at from has home links count が 0 より大きい、keeps house at from spouse home links count が 0 より大きい、またはkeeps house at from spouse home paths count が 0 より大きいとき真。 | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないとき真。 | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | 次のすべてが成り立つ: フラグ「keeps house at holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「keeps house at is in」が設定されているとき真。 | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「keeps house at is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「keeps house at is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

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
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | subject label、続いて 「 lives at 」、続いて object label として計算。 | _The row in words._ |
| Subject | 定義済みの属性。 | — |
| Object | 定義済みの属性。 | — |
| Is Stated | 定義済みの属性。 | — |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されているとき真。 | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Lives at linkに関連する「has home links」の件数。 | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | Lives at linkに関連する「keeps house at links」の件数。 | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | Lives at linkに関連する「parent home links」の件数。 | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | Lives at linkに関連する「parent home paths」の件数。 | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | Lives at linkに関連する「spouse home links」の件数。 | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | Lives at linkに関連する「spouse home paths」の件数。 | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | 次のいずれかが成り立つ: フラグ「lives at stated here」が設定されている、lives at from has home links count が 0 より大きい、lives at from keeps house at links count が 0 より大きい、lives at from parent home links count が 0 より大きい、lives at from parent home paths count が 0 より大きい、lives at from spouse home links count が 0 より大きい、またはlives at from spouse home paths count が 0 より大きいとき真。 | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | 次のすべてが成り立つ: フラグ「lives at holds」が設定されているおよびフラグ「stated」が設定されていないとき真。 | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | リンクされた「subject」の「name」。 | _The name of the individual the row begins at._ |
| Object Label | リンクされた「object」の「name」。 | _The name of the individual the row ends at._ |
| Lives At is Stated and in | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されているとき真。 | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | 優先順位で決定: フラグ「lives at is concluded」が設定されている場合は 1; それ以外の場合は 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 優先順位で決定: フラグ「lives at is stated and in」が設定されている場合は 1; それ以外の場合は 0。 | _How many facts this row states._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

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

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ は計算列を示します。_

</details>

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

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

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

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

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

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ は計算列を示します。_

</details>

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
| Is Child of is in | 定義済みの属性。 | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 定義済みの属性。 | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 定義済みの属性。 | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 定義済みの属性。 | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 定義済みの属性。 | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 定義済みの属性。 | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 定義済みの属性。 | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | 定義済みの属性。 | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | 定義済みの属性。 | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | 定義済みの属性。 | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 定義済みの属性。 | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | 定義済みの属性。 | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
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
| Is Spouse of Links Conclusion Count | Reasoningに関連する「is spouse of links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Reasoningに関連する「is spouse of links」全体での「stated count」の合計。 | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | Reasoningに関連する「keeps house at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | Reasoningに関連する「keeps house at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | Reasoningに関連する「lives at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Reasoningに関連する「lives at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | Reasoningに関連する「parent home links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | Reasoningに関連する「parent home links」全体での「stated count」の合計。 | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | Reasoningに関連する「plays at links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Reasoningに関連する「plays at links」全体での「stated count」の合計。 | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | Reasoningに関連する「spouse home links」全体での「conclusion count」の合計。 | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | Reasoningに関連する「spouse home links」全体での「stated count」の合計。 | _How many facts this row states, over every row of SpouseHomeLinks._ |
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
| Count of Stated Facts | attends links stated count たす has home links stated count たす individuals stated count たす is ancestor of links stated count たす is classmate of links stated count たす is friend of links stated count たす is grandparent of links stated count たす is parent of links stated count たす is sibling of links stated count たす is spouse of links stated count たす keeps house at links stated count たす lives at links stated count たす parent home links stated count たす plays at links stated count たす spouse home links stated count たす teaches at links stated count たす teaches links stated count として計算。 | _How many facts are stated._ |
| Count of Conclusions | attends links conclusion count たす has home links conclusion count たす individuals conclusion count たす is ancestor of links conclusion count たす is classmate of links conclusion count たす is friend of links conclusion count たす is grandparent of links conclusion count たす is parent of links conclusion count たす is sibling of links conclusion count たす is spouse of links conclusion count たす keeps house at links conclusion count たす lives at links conclusion count たす parent home links conclusion count たす plays at links conclusion count たす spouse home links conclusion count たす teaches at links conclusion count たす teaches links conclusion count として計算。 | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | individuals contradiction count たす is parent of links contradiction count として計算。 | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 0 として計算。 | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of violations が 0 であるとき真。 | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | 0 として計算。 | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>サンプルデータ</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2027-01-01T20:17:13+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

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
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | path start label、続いて 「 lives at their spouse's home 」、続いて path end label、続いて 「 through 」、続いて middle label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes isSpouseOf true._ |
| Lower | 定義済みの属性。 | _The row that makes hasHome true._ |
| Path Start | リンクされた「upper」の「subject」。 | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | リンクされた「upper」の「object」。 | _Where the isSpouseOf fact ends._ |
| Lower Start | リンクされた「lower」の「subject」。 | _Where the hasHome fact begins._ |
| Path End | リンクされた「lower」の「object」。 | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | リンクされた「upper」が「Spouse of Holds」であるとき真。 | _Whether the isSpouseOf fact holds._ |
| Lower Holds | リンクされた「lower」が「Home Holds」を持つとき真。 | _Whether the hasHome fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でないとき真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | リンクされた「path start」が「Has No Home Stated」であるとき真。 | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、フラグ「lower holds」が設定されている、およびフラグ「start is has no home stated」が設定されているとき真。 | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「spouse home is in」が設定されているとき真。 | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でないとき真。 | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でないとき真。 | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path begins at._ |
| Middle Label | リンクされた「upper」の「object label」。 | _The name of the individual the path passes through._ |
| Path End Label | リンクされた「lower」の「object label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ は計算列を示します。_

</details>

| 用語 | 説明 | 補足コメント |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | path start label、続いて 「 lives at a parent's home 」、続いて path end label、続いて 「 through 」、続いて middle label として計算。 | _The row in words._ |
| Upper | 定義済みの属性。 | _The row that makes isChildOf true._ |
| Lower | 定義済みの属性。 | _The row that makes keepsHouseAt true._ |
| Path Start | リンクされた「upper」の「object」。 | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | リンクされた「upper」の「subject」。 | _Where the isChildOf fact ends._ |
| Lower Start | リンクされた「lower」の「subject」。 | _Where the keepsHouseAt fact begins._ |
| Path End | リンクされた「lower」の「object」。 | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | リンクされた「upper」が「Child of Holds Reversed」であるとき真。 | _Whether the isChildOf fact holds._ |
| Lower Holds | リンクされた「lower」が「Keeps House At Holds」であるとき真。 | _Whether the keepsHouseAt fact holds._ |
| Reasoning | 定義済みの属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でないとき真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | リンクされた「path start」が「Child At Home」であるとき真。 | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、フラグ「lower holds」が設定されている、およびフラグ「start is child at home」が設定されているとき真。 | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「parent home is in」が設定されているとき真。 | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | リンクされた「reasoning」が「In」であるとき真。 | _Whether livesAt is part of the ontology._ |
| Subproperty is on | リンクされた「reasoning」が「On」であるとき真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「lives at is in」が設定されている、フラグ「parent home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でないとき真。 | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | リンクされた「upper」の「object label」。 | _The name of the individual the path begins at._ |
| Middle Label | リンクされた「upper」の「subject label」。 | _The name of the individual the path passes through._ |
| Path End Label | リンクされた「lower」の「object label」。 | _The name of the individual the path ends at._ |

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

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

<details open>
<summary>サンプルデータ</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ は計算列を示します。_

</details>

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
| Kind | 定義済みの属性。 | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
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
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | 定義済みの属性。 | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | 定義済みの属性。 | _The class._ |
| Terms | 定義済みの属性。 | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | 定義済みの属性。 | _The table whose rows say it._ |
| Flag Field | 定義済みの属性。 | _The yes/no field that is TRUE on a row that says it._ |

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
| Not in | 定義済みの属性。 | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | 定義済みの属性。 | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | 定義済みの属性。 | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>サンプルデータ</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 ファクトタイプ

- **is parent of links**は**individual**を 1 件参照できます
- **is friend of links**は**individual**を 1 件参照できます
- **has home link**は**individual**を 1 件参照できます
- **is spouse of links**は**individual**を 1 件参照できます
- **parent home link**は**individual**を 1 件参照できます
- **spouse home link**は**individual**を 1 件参照できます
- **attends link**は**individual**を 1 件参照できます
- **is ancestor of links**は**individual**を 1 件参照できます
- **keeps house at link**は**individual**を 1 件参照できます
- **is grandparent of links**は**individual**を 1 件参照できます
- **is sibling of links**は**individual**を 1 件参照できます
- **lives at link**は**individual**を 1 件参照できます
- **teaches at link**は**individual**を 1 件参照できます
- **is classmate of links**は**individual**を 1 件参照できます
- **plays at link**は**individual**を 1 件参照できます
- **teaches link**は**individual**を 1 件参照できます
- **is grandparent of paths**は**is parent of links**を 1 件参照できます
- **spouse home path**は**is spouse of links**を 1 件参照できます
- **spouse home path**は**has home link**を 1 件参照できます
- **parent home path**は**is parent of links**を 1 件参照できます
- **parent home path**は**keeps house at link**を 1 件参照できます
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
| **DR-57 Keeps House At As Object Count** | individualの「keeps house at as object count」は individualの「keeps house at links」のうち、「House At Holds」を満たすものの件数 です。 |
| **DR-58 Lives At As Object Count** | individualの「lives at as object count」は individualの「lives at links」のうち、「At Holds」を満たすものの件数 です。 |
| **DR-59 Parent Home As Object Count** | individualの「parent home as object count」は individualの「parent home links」のうち、「Parent Home Holds」であるものの件数 です。 |
| **DR-60 Spouse Home As Object Count** | individualの「spouse home as object count」は individualの「spouse home links」のうち、「Spouse Home Holds」であるものの件数 です。 |
| **DR-61 Is House by Domain** | 次のすべてが成り立つ: フラグ「domain range is on」が設定されているおよび次のいずれかが成り立つ: has home as object count が 0 より大きい、keeps house at as object count が 0 より大きい、lives at as object count が 0 より大きい、parent home as object count が 0 より大きい、spouse home as object count が 0 より大きい、house number に値がある、またはon street に値がある場合、individualは「House by Domain」と見なされます。 |
| **DR-62 House Class is in** | individualの「house class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-63 Is House** | 次のすべてが成り立つ: フラグ「house class is in」が設定されているおよび次のいずれかが成り立つ: フラグ「stated house」が設定されているまたはフラグ「house by domain」が設定されている場合、individualは「House」と見なされます。 |
| **DR-64 Juggles Class is in** | individualの「juggles class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-65 Is Juggles** | 次のすべてが成り立つ: フラグ「juggles class is in」が設定されているおよび次のすべてが成り立つ: is juggler、続いて 空文字列 に値があるおよびis juggler が 真 である場合、individualは「Juggles」と見なされます。 |
| **DR-66 Teacher Class is in** | individualの「teacher class is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-67 Is Teacher** | 次のすべてが成り立つ: フラグ「teacher class is in」が設定されているおよびフラグ「stated teacher」が設定されている場合、individualは「Teacher」と見なされます。 |
| **DR-68 Is Bandstand Concluded** | 次のすべてが成り立つ: フラグ「bandstand」が設定されているおよびフラグ「stated bandstand」が設定されていない場合、individualは「Bandstand Concluded」と見なされます。 |
| **DR-69 Is Building Concluded** | 次のすべてが成り立つ: フラグ「building」が設定されているおよびフラグ「stated building」が設定されていない場合、individualは「Building Concluded」と見なされます。 |
| **DR-70 Is Child At Home Concluded** | 次のすべてが成り立つ: フラグ「child at home」が設定されているおよびフラグ「stated child at home」が設定されていない場合、individualは「Child At Home Concluded」と見なされます。 |
| **DR-71 Is Has No Home Stated Concluded** | 次のすべてが成り立つ: フラグ「has no home stated」が設定されているおよびフラグ「stated has no home stated」が設定されていない場合、individualは「Has No Home Stated Concluded」と見なされます。 |
| **DR-72 Is House Concluded** | 次のすべてが成り立つ: フラグ「house」が設定されているおよびフラグ「stated house」が設定されていない場合、individualは「House Concluded」と見なされます。 |
| **DR-73 Is Person Concluded** | 次のすべてが成り立つ: フラグ「person」が設定されているおよびフラグ「stated person」が設定されていない場合、individualは「Person Concluded」と見なされます。 |
| **DR-74 Is School Concluded** | 次のすべてが成り立つ: フラグ「school」が設定されているおよびフラグ「stated school」が設定されていない場合、individualは「School Concluded」と見なされます。 |
| **DR-75 Is Student Concluded** | 次のすべてが成り立つ: フラグ「student」が設定されているおよびフラグ「stated student」が設定されていない場合、individualは「Student Concluded」と見なされます。 |
| **DR-76 Is Teacher Concluded** | 次のすべてが成り立つ: フラグ「teacher」が設定されているおよびフラグ「stated teacher」が設定されていない場合、individualは「Teacher Concluded」と見なされます。 |
| **DR-77 Disjoint is on** | individualの「disjoint is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-78 Is House and Person** | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「house」が設定されている、およびフラグ「person」が設定されている場合、individualは「House and Person」と見なされます。 |
| **DR-79 Is Stated Bandstand and in** | 次のすべてが成り立つ: フラグ「stated bandstand」が設定されているおよびフラグ「bandstand class is in」が設定されている場合、individualは「Stated Bandstand and in」と見なされます。 |
| **DR-80 Is Stated Building and in** | 次のすべてが成り立つ: フラグ「stated building」が設定されているおよびフラグ「building class is in」が設定されている場合、individualは「Stated Building and in」と見なされます。 |
| **DR-81 Is Stated Child At Home and in** | 次のすべてが成り立つ: フラグ「stated child at home」が設定されているおよびフラグ「child at home class is in」が設定されている場合、individualは「Stated Child At Home and in」と見なされます。 |
| **DR-82 Is Stated Has No Home Stated and in** | 次のすべてが成り立つ: フラグ「stated has no home stated」が設定されているおよびフラグ「no home stated class is in」が設定されている場合、individualは「Stated Has No Home Stated and in」と見なされます。 |
| **DR-83 Is Stated House and in** | 次のすべてが成り立つ: フラグ「stated house」が設定されているおよびフラグ「house class is in」が設定されている場合、individualは「Stated House and in」と見なされます。 |
| **DR-84 Is Stated Person and in** | 次のすべてが成り立つ: フラグ「stated person」が設定されているおよびフラグ「person class is in」が設定されている場合、individualは「Stated Person and in」と見なされます。 |
| **DR-85 Is Stated School and in** | 次のすべてが成り立つ: フラグ「stated school」が設定されているおよびフラグ「school class is in」が設定されている場合、individualは「Stated School and in」と見なされます。 |
| **DR-86 Is Stated Student and in** | 次のすべてが成り立つ: フラグ「stated student」が設定されているおよびフラグ「student class is in」が設定されている場合、individualは「Stated Student and in」と見なされます。 |
| **DR-87 Is Stated Teacher and in** | 次のすべてが成り立つ: フラグ「stated teacher」が設定されているおよびフラグ「teacher class is in」が設定されている場合、individualは「Stated Teacher and in」と見なされます。 |
| **DR-88 Conclusion Count** | individualの「conclusion count」は 次の条件のうち成り立つものの数: フラグ「bandstand concluded」が設定されている、フラグ「big school」が設定されている、フラグ「big school student」が設定されている、フラグ「building concluded」が設定されている、フラグ「child at home concluded」が設定されている、フラグ「empty building」が設定されている、フラグ「has no home stated concluded」が設定されている、フラグ「house concluded」が設定されている、フラグ「juggles」が設定されている、フラグ「not a parent」が設定されている、フラグ「person concluded」が設定されている、フラグ「school concluded」が設定されている、フラグ「student concluded」が設定されている、およびフラグ「teacher concluded」が設定されている として計算されます。 |
| **DR-89 Contradiction Count** | Individualの「contradiction count」は、次の優先順位で決まります:<br>1. フラグ「house and person」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-90 Stated Count** | individualの「stated count」は 次の条件のうち成り立つものの数: フラグ「stated bandstand and in」が設定されている、フラグ「stated building and in」が設定されている、フラグ「stated child at home and in」が設定されている、フラグ「stated has no home stated and in」が設定されている、フラグ「stated house and in」が設定されている、フラグ「stated person and in」が設定されている、フラグ「stated school and in」が設定されている、フラグ「stated student and in」が設定されている、フラグ「stated teacher and in」が設定されている、has favorite color に値がある、has grade level に値がある、has role に値がある、house number に値がある、is juggler、続いて 空文字列 に値がある、およびon street に値がある として計算されます。 |
| **DR-91 Name** | is parent of linksの「name」は subject label、続いて 「 is parent of 」、続いて object label として計算されます。 |
| **DR-92 Is Child of is in** | is parent of linksの「is child of is in」は、リンクされた「reasoning」が「Child of is in」であるとき真になります。 |
| **DR-93 Is Parent of is in** | is parent of linksの「is parent of is in」は、リンクされた「reasoning」が「Parent of is in」であるとき真になります。 |
| **DR-94 Inverse is on** | is parent of linksの「inverse is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-95 Is Child of Holds Reversed** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されている場合、is parent of linksは「Child of Holds Reversed」と見なされます。 |
| **DR-96 Is Parent of Holds** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されているまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、およびsubject が object でない場合、is parent of linksは「Parent of Holds」と見なされます。 |
| **DR-97 Is Ancestor of is in** | is parent of linksの「is ancestor of is in」は、リンクされた「reasoning」が「Ancestor of is in」であるとき真になります。 |
| **DR-98 Subproperty is on** | is parent of linksの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-99 Is Ancestor of Holds** | 次のいずれかが成り立つ: 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でないまたは次のすべてが成り立つ: フラグ「stated as inverse」が設定されている、フラグ「ancestor of is in」が設定されている、フラグ「child of is in」が設定されている、フラグ「parent of is in」が設定されている、フラグ「inverse is on」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、is parent of linksは「Ancestor of Holds」と見なされます。 |
| **DR-100 Is Child of is Concluded Reversed** | 次のすべてが成り立つ: フラグ「child of holds reversed」が設定されているおよびフラグ「stated as inverse」が設定されていない場合、is parent of linksは「Child of is Concluded Reversed」と見なされます。 |
| **DR-101 Is Parent of is Concluded** | 次のすべてが成り立つ: フラグ「parent of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is parent of linksは「Parent of is Concluded」と見なされます。 |
| **DR-102 Is Parent of Meets is Spouse of Count** | is parent of linksの「is parent of meets is spouse of count」は is parent of linksに関連する「is spouse of links」の件数 です。 |
| **DR-103 Disjoint is on** | is parent of linksの「disjoint is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-104 Is Parent of Clashes is Spouse of** | 次のすべてが成り立つ: フラグ「disjoint is on」が設定されている、フラグ「parent of holds」が設定されている、およびis parent of meets is spouse of count が 0 より大きい場合、is parent of linksは「Parent of Clashes is Spouse of」と見なされます。 |
| **DR-105 Subject Label** | is parent of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-106 Object Label** | is parent of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-107 Is Child of is Stated and in** | 次のすべてが成り立つ: フラグ「stated as inverse」が設定されているおよびフラグ「child of is in」が設定されている場合、is parent of linksは「Child of is Stated and in」と見なされます。 |
| **DR-108 Is Parent of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent of is in」が設定されている場合、is parent of linksは「Parent of is Stated and in」と見なされます。 |
| **DR-109 Conclusion Count** | is parent of linksの「conclusion count」は 次の条件のうち成り立つものの数: フラグ「child of is concluded reversed」が設定されているおよびフラグ「parent of is concluded」が設定されている として計算されます。 |
| **DR-110 Contradiction Count** | Is parent of linksの「contradiction count」は、次の優先順位で決まります:<br>1. フラグ「parent of clashes is spouse of」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-111 Stated Count** | is parent of linksの「stated count」は 次の条件のうち成り立つものの数: フラグ「child of is stated and in」が設定されているおよびフラグ「parent of is stated and in」が設定されている として計算されます。 |
| **DR-112 Name** | is friend of linksの「name」は subject label、続いて 「 is friend of 」、続いて object label として計算されます。 |
| **DR-113 Is Friend of is in** | is friend of linksの「is friend of is in」は、リンクされた「reasoning」が「Friend of is in」であるとき真になります。 |
| **DR-114 Is Friend of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されている場合、is friend of linksは「Friend of Stated Here」と見なされます。 |
| **DR-115 Symmetric is on** | is friend of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-116 Is Friend of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「friend of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is friend of linksは「Friend of Holds Reversed」と見なされます。 |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | is friend of linksの「is friend of from is friend of links reversed count」は is friend of linksに関連する「is friend of links」の件数 です。 |
| **DR-118 Is Friend of Holds** | 次のいずれかが成り立つ: フラグ「friend of stated here」が設定されているまたはis friend of from is friend of links reversed count が 0 より大きい場合、is friend of linksは「Friend of Holds」と見なされます。 |
| **DR-119 Is Friend of is Concluded** | 次のすべてが成り立つ: フラグ「friend of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is friend of linksは「Friend of is Concluded」と見なされます。 |
| **DR-120 Subject Label** | is friend of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-121 Object Label** | is friend of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-122 Is Friend of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「friend of is in」が設定されている場合、is friend of linksは「Friend of is Stated and in」と見なされます。 |
| **DR-123 Conclusion Count** | Is friend of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「friend of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-124 Stated Count** | Is friend of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「friend of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-125 Name** | has home linkの「name」は subject label、続いて 「 has home 」、続いて object label として計算されます。 |
| **DR-126 Has Home is in** | has home linkの「has home is in」は、リンクされた「reasoning」が「Home is in」を持つとき真になります。 |
| **DR-127 Has Home Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されている場合、has home linkは「Home Holds」を持つと見なされます。 |
| **DR-128 Keeps House At is in** | has home linkの「keeps house at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-129 Subproperty is on** | has home linkの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-130 Keeps House At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「home is in」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、has home linkは「House At Holds」を満たすと見なされます。 |
| **DR-131 Lives At is in** | has home linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-132 Lives At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「home is in」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、has home linkは「At Holds」を満たすと見なされます。 |
| **DR-133 Has Home is Concluded** | 次のすべてが成り立つ: フラグ「home holds」が設定されているおよびフラグ「stated」が設定されていない場合、has home linkは「Home is Concluded」を持つと見なされます。 |
| **DR-134 Subject Label** | has home linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-135 Object Label** | has home linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-136 Has Home is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「home is in」が設定されている場合、has home linkは「Home is Stated and in」を持つと見なされます。 |
| **DR-137 Conclusion Count** | Has home linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「home is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-138 Stated Count** | Has home linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「home is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-139 Name** | is spouse of linksの「name」は subject label、続いて 「 is spouse of 」、続いて object label として計算されます。 |
| **DR-140 Is Spouse of is in** | is spouse of linksの「is spouse of is in」は、リンクされた「reasoning」が「Spouse of is in」であるとき真になります。 |
| **DR-141 Is Spouse of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されている場合、is spouse of linksは「Spouse of Stated Here」と見なされます。 |
| **DR-142 Symmetric is on** | is spouse of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-143 Is Spouse of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「spouse of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is spouse of linksは「Spouse of Holds Reversed」と見なされます。 |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of linksの「is spouse of from is spouse of links reversed count」は is spouse of linksに関連する「is spouse of links」の件数 です。 |
| **DR-145 Is Spouse of Holds** | 次のいずれかが成り立つ: フラグ「spouse of stated here」が設定されているまたはis spouse of from is spouse of links reversed count が 0 より大きい場合、is spouse of linksは「Spouse of Holds」と見なされます。 |
| **DR-146 Is Spouse of is Concluded** | 次のすべてが成り立つ: フラグ「spouse of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is spouse of linksは「Spouse of is Concluded」と見なされます。 |
| **DR-147 Subject Label** | is spouse of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-148 Object Label** | is spouse of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-149 Is Spouse of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse of is in」が設定されている場合、is spouse of linksは「Spouse of is Stated and in」と見なされます。 |
| **DR-150 Conclusion Count** | Is spouse of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「spouse of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-151 Stated Count** | Is spouse of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「spouse of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-152 Name** | parent home linkの「name」は subject label、続いて 「 lives at a parent's home 」、続いて object label として計算されます。 |
| **DR-153 Parent Home is in** | parent home linkの「parent home is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-154 Parent Home Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent home is in」が設定されている場合、parent home linkは「Parent Home Stated Here」と記録されます。 |
| **DR-155 Parent Home From Parent Home Paths Count** | parent home linkの「parent home from parent home paths count」は parent home linkに関連する「parent home paths」の件数 です。 |
| **DR-156 Parent Home Holds** | 次のいずれかが成り立つ: フラグ「parent home stated here」が設定されているまたはparent home from parent home paths count が 0 より大きい場合、parent home linkは「Parent Home Holds」と記録されます。 |
| **DR-157 Lives At is in** | parent home linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-158 Subproperty is on** | parent home linkの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-159 Lives At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「lives at is in」が設定されている、フラグ「parent home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、parent home linkは「At Holds」を満たすと見なされます。 |
| **DR-160 Parent Home is Concluded** | 次のすべてが成り立つ: フラグ「parent home holds」が設定されているおよびフラグ「stated」が設定されていない場合、parent home linkは「Parent Home is Concluded」と記録されます。 |
| **DR-161 Subject Label** | parent home linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-162 Object Label** | parent home linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-163 Parent Home is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「parent home is in」が設定されている場合、parent home linkは「Parent Home is Stated and in」と記録されます。 |
| **DR-164 Conclusion Count** | Parent home linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「parent home is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-165 Stated Count** | Parent home linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「parent home is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-166 Name** | spouse home linkの「name」は subject label、続いて 「 lives at their spouse's home 」、続いて object label として計算されます。 |
| **DR-167 Spouse Home is in** | spouse home linkの「spouse home is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-168 Spouse Home Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse home is in」が設定されている場合、spouse home linkは「Spouse Home Stated Here」と記録されます。 |
| **DR-169 Spouse Home From Spouse Home Paths Count** | spouse home linkの「spouse home from spouse home paths count」は spouse home linkに関連する「spouse home paths」の件数 です。 |
| **DR-170 Spouse Home Holds** | 次のいずれかが成り立つ: フラグ「spouse home stated here」が設定されているまたはspouse home from spouse home paths count が 0 より大きい場合、spouse home linkは「Spouse Home Holds」と記録されます。 |
| **DR-171 Keeps House At is in** | spouse home linkの「keeps house at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-172 Subproperty is on** | spouse home linkの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-173 Keeps House At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、spouse home linkは「House At Holds」を満たすと見なされます。 |
| **DR-174 Lives At is in** | spouse home linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-175 Lives At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、spouse home linkは「At Holds」を満たすと見なされます。 |
| **DR-176 Spouse Home is Concluded** | 次のすべてが成り立つ: フラグ「spouse home holds」が設定されているおよびフラグ「stated」が設定されていない場合、spouse home linkは「Spouse Home is Concluded」と記録されます。 |
| **DR-177 Subject Label** | spouse home linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-178 Object Label** | spouse home linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-179 Spouse Home is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「spouse home is in」が設定されている場合、spouse home linkは「Spouse Home is Stated and in」と記録されます。 |
| **DR-180 Conclusion Count** | Spouse home linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「spouse home is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-181 Stated Count** | Spouse home linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「spouse home is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-182 Name** | attends linkの「name」は subject label、続いて 「 attends 」、続いて object label として計算されます。 |
| **DR-183 Attends is in** | attends linkの「attends is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-184 Attends Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されている場合、attends linkは「Holds」を満たすと見なされます。 |
| **DR-185 Subject is Student** | attends linkの「subject is student」は、リンクされた「subject」が「Student」であるとき真になります。 |
| **DR-186 Object is Big School** | attends linkの「object is big school」は、リンクされた「object」が「Big School」であるとき真になります。 |
| **DR-187 Attends is Concluded** | 次のすべてが成り立つ: フラグ「attends holds」が設定されているおよびフラグ「stated」が設定されていない場合、attends linkは「Is Concluded」を満たすと見なされます。 |
| **DR-188 Subject Label** | attends linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-189 Object Label** | attends linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-190 Attends is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「attends is in」が設定されている場合、attends linkは「Is Stated and in」を満たすと見なされます。 |
| **DR-191 Conclusion Count** | Attends linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「attends is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-192 Stated Count** | Attends linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「attends is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-193 Name** | is ancestor of linksの「name」は subject label、続いて 「 is ancestor of 」、続いて object label として計算されます。 |
| **DR-194 Is Ancestor of is in** | is ancestor of linksの「is ancestor of is in」は、リンクされた「reasoning」が「Ancestor of is in」であるとき真になります。 |
| **DR-195 Is Ancestor of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されている場合、is ancestor of linksは「Ancestor of Stated Here」と見なされます。 |
| **DR-196 Is Ancestor of From is Parent of Links Count** | is ancestor of linksの「is ancestor of from is parent of links count」は is ancestor of linksに関連する「is parent of links」の件数 です。 |
| **DR-197 Holds Directly** | 次のいずれかが成り立つ: フラグ「ancestor of stated here」が設定されているまたはis ancestor of from is parent of links count が 0 より大きい場合、is ancestor of linksは「Directly」を満たすと見なされます。 |
| **DR-198 Is Ancestor of Reach Count** | is ancestor of linksの「is ancestor of reach count」は is ancestor of linksに関連する「vw is ancestor of links closure where holds directly」の件数 です。 |
| **DR-199 Transitive is on** | is ancestor of linksの「transitive is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-200 Is Ancestor of Holds** | 次のいずれかが成り立つ: フラグ「holds directly」が設定されているまたは次のすべてが成り立つ: フラグ「transitive is on」が設定されているおよびis ancestor of reach count が 0 より大きい場合、is ancestor of linksは「Ancestor of Holds」と見なされます。 |
| **DR-201 Is Ancestor of is Concluded** | 次のすべてが成り立つ: フラグ「ancestor of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is ancestor of linksは「Ancestor of is Concluded」と見なされます。 |
| **DR-202 Subject Label** | is ancestor of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-203 Object Label** | is ancestor of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-204 Is Ancestor of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「ancestor of is in」が設定されている場合、is ancestor of linksは「Ancestor of is Stated and in」と見なされます。 |
| **DR-205 Conclusion Count** | Is ancestor of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「ancestor of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-206 Stated Count** | Is ancestor of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「ancestor of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-207 Name** | keeps house at linkの「name」は subject label、続いて 「 keeps house at 」、続いて object label として計算されます。 |
| **DR-208 Keeps House At is in** | keeps house at linkの「keeps house at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-209 Keeps House At Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「keeps house at is in」が設定されている場合、keeps house at linkは「House At Stated Here」を満たすと見なされます。 |
| **DR-210 Keeps House At From Has Home Links Count** | keeps house at linkの「keeps house at from has home links count」は keeps house at linkに関連する「has home links」の件数 です。 |
| **DR-211 Keeps House At From Spouse Home Links Count** | keeps house at linkの「keeps house at from spouse home links count」は keeps house at linkに関連する「spouse home links」の件数 です。 |
| **DR-212 Keeps House At From Spouse Home Paths Count** | keeps house at linkの「keeps house at from spouse home paths count」は keeps house at linkに関連する「spouse home paths」の件数 です。 |
| **DR-213 Keeps House At Holds** | 次のいずれかが成り立つ: フラグ「keeps house at stated here」が設定されている、keeps house at from has home links count が 0 より大きい、keeps house at from spouse home links count が 0 より大きい、またはkeeps house at from spouse home paths count が 0 より大きい場合、keeps house at linkは「House At Holds」を満たすと見なされます。 |
| **DR-214 Lives At is in** | keeps house at linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-215 Subproperty is on** | keeps house at linkの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-216 Lives At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「subproperty is on」が設定されている、およびsubject が object でない場合、keeps house at linkは「At Holds」を満たすと見なされます。 |
| **DR-217 Keeps House At is Concluded** | 次のすべてが成り立つ: フラグ「keeps house at holds」が設定されているおよびフラグ「stated」が設定されていない場合、keeps house at linkは「House At is Concluded」を満たすと見なされます。 |
| **DR-218 Subject Label** | keeps house at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-219 Object Label** | keeps house at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-220 Keeps House At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「keeps house at is in」が設定されている場合、keeps house at linkは「House At is Stated and in」を満たすと見なされます。 |
| **DR-221 Conclusion Count** | Keeps house at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「keeps house at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-222 Stated Count** | Keeps house at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「keeps house at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-223 Name** | is grandparent of linksの「name」は subject label、続いて 「 is grandparent of 」、続いて object label として計算されます。 |
| **DR-224 Is Grandparent of is in** | is grandparent of linksの「is grandparent of is in」は、リンクされた「reasoning」が「Grandparent of is in」であるとき真になります。 |
| **DR-225 Is Grandparent of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of linksは「Grandparent of Stated Here」と見なされます。 |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of linksの「is grandparent of from is grandparent of paths count」は is grandparent of linksに関連する「is grandparent of paths」の件数 です。 |
| **DR-227 Is Grandparent of Holds** | 次のいずれかが成り立つ: フラグ「grandparent of stated here」が設定されているまたはis grandparent of from is grandparent of paths count が 0 より大きい場合、is grandparent of linksは「Grandparent of Holds」と見なされます。 |
| **DR-228 Is Grandparent of is Concluded** | 次のすべてが成り立つ: フラグ「grandparent of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is grandparent of linksは「Grandparent of is Concluded」と見なされます。 |
| **DR-229 Subject Label** | is grandparent of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-230 Object Label** | is grandparent of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-231 Is Grandparent of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of linksは「Grandparent of is Stated and in」と見なされます。 |
| **DR-232 Conclusion Count** | Is grandparent of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「grandparent of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-233 Stated Count** | Is grandparent of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「grandparent of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-234 Name** | is sibling of linksの「name」は subject label、続いて 「 is sibling of 」、続いて object label として計算されます。 |
| **DR-235 Is Sibling of is in** | is sibling of linksの「is sibling of is in」は、リンクされた「reasoning」が「Sibling of is in」であるとき真になります。 |
| **DR-236 Is Sibling of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されている場合、is sibling of linksは「Sibling of Stated Here」と見なされます。 |
| **DR-237 Symmetric is on** | is sibling of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-238 Is Sibling of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「sibling of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is sibling of linksは「Sibling of Holds Reversed」と見なされます。 |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of linksの「is sibling of from is sibling of links reversed count」は is sibling of linksに関連する「is sibling of links」の件数 です。 |
| **DR-240 Is Sibling of Holds** | 次のいずれかが成り立つ: フラグ「sibling of stated here」が設定されているまたはis sibling of from is sibling of links reversed count が 0 より大きい場合、is sibling of linksは「Sibling of Holds」と見なされます。 |
| **DR-241 Is Sibling of is Concluded** | 次のすべてが成り立つ: フラグ「sibling of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is sibling of linksは「Sibling of is Concluded」と見なされます。 |
| **DR-242 Subject Label** | is sibling of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-243 Object Label** | is sibling of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-244 Is Sibling of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「sibling of is in」が設定されている場合、is sibling of linksは「Sibling of is Stated and in」と見なされます。 |
| **DR-245 Conclusion Count** | Is sibling of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「sibling of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-246 Stated Count** | Is sibling of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「sibling of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-247 Name** | lives at linkの「name」は subject label、続いて 「 lives at 」、続いて object label として計算されます。 |
| **DR-248 Lives At is in** | lives at linkの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-249 Lives At Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されている場合、lives at linkは「At Stated Here」を満たすと見なされます。 |
| **DR-250 Lives At From Has Home Links Count** | lives at linkの「lives at from has home links count」は lives at linkに関連する「has home links」の件数 です。 |
| **DR-251 Lives At From Keeps House At Links Count** | lives at linkの「lives at from keeps house at links count」は lives at linkに関連する「keeps house at links」の件数 です。 |
| **DR-252 Lives At From Parent Home Links Count** | lives at linkの「lives at from parent home links count」は lives at linkに関連する「parent home links」の件数 です。 |
| **DR-253 Lives At From Parent Home Paths Count** | lives at linkの「lives at from parent home paths count」は lives at linkに関連する「parent home paths」の件数 です。 |
| **DR-254 Lives At From Spouse Home Links Count** | lives at linkの「lives at from spouse home links count」は lives at linkに関連する「spouse home links」の件数 です。 |
| **DR-255 Lives At From Spouse Home Paths Count** | lives at linkの「lives at from spouse home paths count」は lives at linkに関連する「spouse home paths」の件数 です。 |
| **DR-256 Lives At Holds** | 次のいずれかが成り立つ: フラグ「lives at stated here」が設定されている、lives at from has home links count が 0 より大きい、lives at from keeps house at links count が 0 より大きい、lives at from parent home links count が 0 より大きい、lives at from parent home paths count が 0 より大きい、lives at from spouse home links count が 0 より大きい、またはlives at from spouse home paths count が 0 より大きい場合、lives at linkは「At Holds」を満たすと見なされます。 |
| **DR-257 Lives At is Concluded** | 次のすべてが成り立つ: フラグ「lives at holds」が設定されているおよびフラグ「stated」が設定されていない場合、lives at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-258 Subject Label** | lives at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-259 Object Label** | lives at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-260 Lives At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「lives at is in」が設定されている場合、lives at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-261 Conclusion Count** | Lives at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「lives at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-262 Stated Count** | Lives at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「lives at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-263 Name** | teaches at linkの「name」は subject label、続いて 「 teaches at 」、続いて object label として計算されます。 |
| **DR-264 Teaches At is in** | teaches at linkの「teaches at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-265 Teaches At Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches at is in」が設定されている場合、teaches at linkは「At Stated Here」を満たすと見なされます。 |
| **DR-266 Teaches At From Teaches At Paths Count** | teaches at linkの「teaches at from teaches at paths count」は teaches at linkに関連する「teaches at paths」の件数 です。 |
| **DR-267 Teaches At Holds** | 次のいずれかが成り立つ: フラグ「teaches at stated here」が設定されているまたはteaches at from teaches at paths count が 0 より大きい場合、teaches at linkは「At Holds」を満たすと見なされます。 |
| **DR-268 Teaches At is Concluded** | 次のすべてが成り立つ: フラグ「teaches at holds」が設定されているおよびフラグ「stated」が設定されていない場合、teaches at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-269 Subject Label** | teaches at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-270 Object Label** | teaches at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-271 Teaches At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches at is in」が設定されている場合、teaches at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-272 Conclusion Count** | Teaches at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「teaches at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-273 Stated Count** | Teaches at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「teaches at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-274 Name** | is classmate of linksの「name」は subject label、続いて 「 is classmate of 」、続いて object label として計算されます。 |
| **DR-275 Is Classmate of is in** | is classmate of linksの「is classmate of is in」は、リンクされた「reasoning」が「Classmate of is in」であるとき真になります。 |
| **DR-276 Is Classmate of Stated Here** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されている場合、is classmate of linksは「Classmate of Stated Here」と見なされます。 |
| **DR-277 Symmetric is on** | is classmate of linksの「symmetric is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-278 Is Classmate of Holds Reversed** | 次のすべてが成り立つ: フラグ「stated」が設定されている、フラグ「classmate of is in」が設定されている、フラグ「symmetric is on」が設定されている、およびsubject が object でない場合、is classmate of linksは「Classmate of Holds Reversed」と見なされます。 |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of linksの「is classmate of from is classmate of links reversed count」は is classmate of linksに関連する「is classmate of links」の件数 です。 |
| **DR-280 Is Classmate of Holds** | 次のいずれかが成り立つ: フラグ「classmate of stated here」が設定されているまたはis classmate of from is classmate of links reversed count が 0 より大きい場合、is classmate of linksは「Classmate of Holds」と見なされます。 |
| **DR-281 Is Classmate of is Concluded** | 次のすべてが成り立つ: フラグ「classmate of holds」が設定されているおよびフラグ「stated」が設定されていない場合、is classmate of linksは「Classmate of is Concluded」と見なされます。 |
| **DR-282 Subject Label** | is classmate of linksの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-283 Object Label** | is classmate of linksの「object label」は、リンクされた「object」の「name」です。 |
| **DR-284 Is Classmate of is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「classmate of is in」が設定されている場合、is classmate of linksは「Classmate of is Stated and in」と見なされます。 |
| **DR-285 Conclusion Count** | Is classmate of linksの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「classmate of is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-286 Stated Count** | Is classmate of linksの「stated count」は、次の優先順位で決まります:<br>1. フラグ「classmate of is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-287 Name** | plays at linkの「name」は subject label、続いて 「 plays at 」、続いて object label として計算されます。 |
| **DR-288 Plays At is in** | plays at linkの「plays at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-289 Plays At Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されている場合、plays at linkは「At Holds」を満たすと見なされます。 |
| **DR-290 Plays At is Concluded** | 次のすべてが成り立つ: フラグ「plays at holds」が設定されているおよびフラグ「stated」が設定されていない場合、plays at linkは「At is Concluded」を満たすと見なされます。 |
| **DR-291 Subject Label** | plays at linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-292 Object Label** | plays at linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-293 Plays At is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「plays at is in」が設定されている場合、plays at linkは「At is Stated and in」を満たすと見なされます。 |
| **DR-294 Conclusion Count** | Plays at linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「plays at is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-295 Stated Count** | Plays at linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「plays at is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-296 Name** | teaches linkの「name」は subject label、続いて 「 teaches 」、続いて object label として計算されます。 |
| **DR-297 Teaches is in** | teaches linkの「teaches is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-298 Teaches Holds** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されている場合、teaches linkは「Holds」を満たすと見なされます。 |
| **DR-299 Teaches is Concluded** | 次のすべてが成り立つ: フラグ「teaches holds」が設定されているおよびフラグ「stated」が設定されていない場合、teaches linkは「Is Concluded」を満たすと見なされます。 |
| **DR-300 Subject Label** | teaches linkの「subject label」は、リンクされた「subject」の「name」です。 |
| **DR-301 Object Label** | teaches linkの「object label」は、リンクされた「object」の「name」です。 |
| **DR-302 Teaches is Stated and in** | 次のすべてが成り立つ: フラグ「stated」が設定されているおよびフラグ「teaches is in」が設定されている場合、teaches linkは「Is Stated and in」を満たすと見なされます。 |
| **DR-303 Conclusion Count** | Teaches linkの「conclusion count」は、次の優先順位で決まります:<br>1. フラグ「teaches is concluded」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-304 Stated Count** | Teaches linkの「stated count」は、次の優先順位で決まります:<br>1. フラグ「teaches is stated and in」が設定されている場合は 1;<br>2. それ以外の場合は 0。 |
| **DR-305 World Now** | reasoningの「world now」は clock instant に値がある場合は 次のすべてが成り立つ: フラグ「clock is running」が設定されているおよびclock set at に値がある場合は clock instant の clock set at から 現在の日時 までの秒数 かける clock speed を小数第 0 位に丸めたもの 秒後、それ以外の場合は clock instant、それ以外の場合は 値なし として計算されます。 ⚠︎ 機械的 <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | reasoningの「attends links conclusion count」は reasoningに関連する「attends links」全体での「conclusion count」の合計 です。 |
| **DR-307 Attends Links Stated Count** | reasoningの「attends links stated count」は reasoningに関連する「attends links」全体での「stated count」の合計 です。 |
| **DR-308 Has Home Links Conclusion Count** | reasoningの「has home links conclusion count」は reasoningに関連する「has home links」全体での「conclusion count」の合計 です。 |
| **DR-309 Has Home Links Stated Count** | reasoningの「has home links stated count」は reasoningに関連する「has home links」全体での「stated count」の合計 です。 |
| **DR-310 Individuals Conclusion Count** | reasoningの「individuals conclusion count」は reasoningに関連する「individuals」全体での「conclusion count」の合計 です。 |
| **DR-311 Individuals Contradiction Count** | reasoningの「individuals contradiction count」は reasoningに関連する「individuals」全体での「contradiction count」の合計 です。 |
| **DR-312 Individuals Stated Count** | reasoningの「individuals stated count」は reasoningに関連する「individuals」全体での「stated count」の合計 です。 |
| **DR-313 Is Ancestor of Links Conclusion Count** | reasoningの「is ancestor of links conclusion count」は reasoningに関連する「is ancestor of links」全体での「conclusion count」の合計 です。 |
| **DR-314 Is Ancestor of Links Stated Count** | reasoningの「is ancestor of links stated count」は reasoningに関連する「is ancestor of links」全体での「stated count」の合計 です。 |
| **DR-315 Is Classmate of Links Conclusion Count** | reasoningの「is classmate of links conclusion count」は reasoningに関連する「is classmate of links」全体での「conclusion count」の合計 です。 |
| **DR-316 Is Classmate of Links Stated Count** | reasoningの「is classmate of links stated count」は reasoningに関連する「is classmate of links」全体での「stated count」の合計 です。 |
| **DR-317 Is Friend of Links Conclusion Count** | reasoningの「is friend of links conclusion count」は reasoningに関連する「is friend of links」全体での「conclusion count」の合計 です。 |
| **DR-318 Is Friend of Links Stated Count** | reasoningの「is friend of links stated count」は reasoningに関連する「is friend of links」全体での「stated count」の合計 です。 |
| **DR-319 Is Grandparent of Links Conclusion Count** | reasoningの「is grandparent of links conclusion count」は reasoningに関連する「is grandparent of links」全体での「conclusion count」の合計 です。 |
| **DR-320 Is Grandparent of Links Stated Count** | reasoningの「is grandparent of links stated count」は reasoningに関連する「is grandparent of links」全体での「stated count」の合計 です。 |
| **DR-321 Is Parent of Links Conclusion Count** | reasoningの「is parent of links conclusion count」は reasoningに関連する「is parent of links」全体での「conclusion count」の合計 です。 |
| **DR-322 Is Parent of Links Contradiction Count** | reasoningの「is parent of links contradiction count」は reasoningに関連する「is parent of links」全体での「contradiction count」の合計 です。 |
| **DR-323 Is Parent of Links Stated Count** | reasoningの「is parent of links stated count」は reasoningに関連する「is parent of links」全体での「stated count」の合計 です。 |
| **DR-324 Is Sibling of Links Conclusion Count** | reasoningの「is sibling of links conclusion count」は reasoningに関連する「is sibling of links」全体での「conclusion count」の合計 です。 |
| **DR-325 Is Sibling of Links Stated Count** | reasoningの「is sibling of links stated count」は reasoningに関連する「is sibling of links」全体での「stated count」の合計 です。 |
| **DR-326 Is Spouse of Links Conclusion Count** | reasoningの「is spouse of links conclusion count」は reasoningに関連する「is spouse of links」全体での「conclusion count」の合計 です。 |
| **DR-327 Is Spouse of Links Stated Count** | reasoningの「is spouse of links stated count」は reasoningに関連する「is spouse of links」全体での「stated count」の合計 です。 |
| **DR-328 Keeps House At Links Conclusion Count** | reasoningの「keeps house at links conclusion count」は reasoningに関連する「keeps house at links」全体での「conclusion count」の合計 です。 |
| **DR-329 Keeps House At Links Stated Count** | reasoningの「keeps house at links stated count」は reasoningに関連する「keeps house at links」全体での「stated count」の合計 です。 |
| **DR-330 Lives At Links Conclusion Count** | reasoningの「lives at links conclusion count」は reasoningに関連する「lives at links」全体での「conclusion count」の合計 です。 |
| **DR-331 Lives At Links Stated Count** | reasoningの「lives at links stated count」は reasoningに関連する「lives at links」全体での「stated count」の合計 です。 |
| **DR-332 Parent Home Links Conclusion Count** | reasoningの「parent home links conclusion count」は reasoningに関連する「parent home links」全体での「conclusion count」の合計 です。 |
| **DR-333 Parent Home Links Stated Count** | reasoningの「parent home links stated count」は reasoningに関連する「parent home links」全体での「stated count」の合計 です。 |
| **DR-334 Plays At Links Conclusion Count** | reasoningの「plays at links conclusion count」は reasoningに関連する「plays at links」全体での「conclusion count」の合計 です。 |
| **DR-335 Plays At Links Stated Count** | reasoningの「plays at links stated count」は reasoningに関連する「plays at links」全体での「stated count」の合計 です。 |
| **DR-336 Spouse Home Links Conclusion Count** | reasoningの「spouse home links conclusion count」は reasoningに関連する「spouse home links」全体での「conclusion count」の合計 です。 |
| **DR-337 Spouse Home Links Stated Count** | reasoningの「spouse home links stated count」は reasoningに関連する「spouse home links」全体での「stated count」の合計 です。 |
| **DR-338 Teaches At Links Conclusion Count** | reasoningの「teaches at links conclusion count」は reasoningに関連する「teaches at links」全体での「conclusion count」の合計 です。 |
| **DR-339 Teaches At Links Stated Count** | reasoningの「teaches at links stated count」は reasoningに関連する「teaches at links」全体での「stated count」の合計 です。 |
| **DR-340 Teaches Links Conclusion Count** | reasoningの「teaches links conclusion count」は reasoningに関連する「teaches links」全体での「conclusion count」の合計 です。 |
| **DR-341 Teaches Links Stated Count** | reasoningの「teaches links stated count」は reasoningに関連する「teaches links」全体での「stated count」の合計 です。 |
| **DR-342 Bandstand Member Count** | reasoningの「bandstand member count」は reasoningの「individuals」のうち、「Bandstand」であるものの件数 です。 |
| **DR-343 Big School Member Count** | reasoningの「big school member count」は reasoningの「individuals」のうち、「Big School」であるものの件数 です。 |
| **DR-344 Big School Student Member Count** | reasoningの「big school student member count」は reasoningの「individuals」のうち、「Big School Student」であるものの件数 です。 |
| **DR-345 Building Member Count** | reasoningの「building member count」は reasoningの「individuals」のうち、「Building」であるものの件数 です。 |
| **DR-346 Child At Home Member Count** | reasoningの「child at home member count」は reasoningの「individuals」のうち、「Child At Home」であるものの件数 です。 |
| **DR-347 Empty Building Member Count** | reasoningの「empty building member count」は reasoningの「individuals」のうち、「Empty Building」であるものの件数 です。 |
| **DR-348 Has No Home Stated Member Count** | reasoningの「has no home stated member count」は reasoningの「individuals」のうち、「Has No Home Stated」であるものの件数 です。 |
| **DR-349 House Member Count** | reasoningの「house member count」は reasoningの「individuals」のうち、「House」であるものの件数 です。 |
| **DR-350 Juggles Member Count** | reasoningの「juggles member count」は reasoningの「individuals」のうち、「Juggles」であるものの件数 です。 |
| **DR-351 Not a Parent Member Count** | reasoningの「not a parent member count」は reasoningの「individuals」のうち、「Not a Parent」であるものの件数 です。 |
| **DR-352 Person Member Count** | reasoningの「person member count」は reasoningの「individuals」のうち、「Person」であるものの件数 です。 |
| **DR-353 School Member Count** | reasoningの「school member count」は reasoningの「individuals」のうち、「School」であるものの件数 です。 |
| **DR-354 Student Member Count** | reasoningの「student member count」は reasoningの「individuals」のうち、「Student」であるものの件数 です。 |
| **DR-355 Teacher Member Count** | reasoningの「teacher member count」は reasoningの「individuals」のうち、「Teacher」であるものの件数 です。 |
| **DR-356 Count of Stated Facts** | reasoningの「count of stated facts」は attends links stated count たす has home links stated count たす individuals stated count たす is ancestor of links stated count たす is classmate of links stated count たす is friend of links stated count たす is grandparent of links stated count たす is parent of links stated count たす is sibling of links stated count たす is spouse of links stated count たす keeps house at links stated count たす lives at links stated count たす parent home links stated count たす plays at links stated count たす spouse home links stated count たす teaches at links stated count たす teaches links stated count として計算されます。 |
| **DR-357 Count of Conclusions** | reasoningの「count of conclusions」は attends links conclusion count たす has home links conclusion count たす individuals conclusion count たす is ancestor of links conclusion count たす is classmate of links conclusion count たす is friend of links conclusion count たす is grandparent of links conclusion count たす is parent of links conclusion count たす is sibling of links conclusion count たす is spouse of links conclusion count たす keeps house at links conclusion count たす lives at links conclusion count たす parent home links conclusion count たす plays at links conclusion count たす spouse home links conclusion count たす teaches at links conclusion count たす teaches links conclusion count として計算されます。 |
| **DR-358 Count of Contradictions** | reasoningの「count of contradictions」は individuals contradiction count たす is parent of links contradiction count として計算されます。 |
| **DR-359 Count of Violations** | reasoningの「count of violations」は 0 として計算されます。 |
| **DR-360 Is Consistent** | 次のすべてが成り立つ: count of contradictions が 0 であるおよびcount of violations が 0 である場合、reasoningは「Consistent」と見なされます。 |
| **DR-361 Count of Unsatisfiable Classes** | reasoningの「count of unsatisfiable classes」は 0 として計算されます。 |
| **DR-362 Name** | is grandparent of pathsの「name」は path start label、続いて 「 is grandparent of 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-363 Path Start** | is grandparent of pathsの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-364 Middle** | is grandparent of pathsの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-365 Lower Start** | is grandparent of pathsの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-366 Path End** | is grandparent of pathsの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-367 Upper Holds** | is grandparent of pathsの「upper holds」は、リンクされた「upper」が「Parent of Holds」であるとき真になります。 |
| **DR-368 Lower Holds** | is grandparent of pathsの「lower holds」は、リンクされた「lower」が「Parent of Holds」であるとき真になります。 |
| **DR-369 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、is grandparent of pathsは「」を満たすと見なされます。 |
| **DR-370 Chain is on** | is grandparent of pathsの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-371 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、is grandparent of pathsは「」を満たすと見なされます。 |
| **DR-372 Is Grandparent of is in** | is grandparent of pathsの「is grandparent of is in」は、リンクされた「reasoning」が「Grandparent of is in」であるとき真になります。 |
| **DR-373 Is Grandparent of Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「grandparent of is in」が設定されている場合、is grandparent of pathsは「Grandparent of Holds」と見なされます。 |
| **DR-374 Path Start Label** | is grandparent of pathsの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-375 Middle Label** | is grandparent of pathsの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-376 Path End Label** | is grandparent of pathsの「path end label」は、リンクされた「lower」の「object label」です。 |
| **DR-377 Name** | spouse home pathの「name」は path start label、続いて 「 lives at their spouse's home 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-378 Path Start** | spouse home pathの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-379 Middle** | spouse home pathの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-380 Lower Start** | spouse home pathの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-381 Path End** | spouse home pathの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-382 Upper Holds** | spouse home pathの「upper holds」は、リンクされた「upper」が「Spouse of Holds」であるとき真になります。 |
| **DR-383 Lower Holds** | spouse home pathの「lower holds」は、リンクされた「lower」が「Home Holds」を持つとき真になります。 |
| **DR-384 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、spouse home pathは「」を満たすと見なされます。 |
| **DR-385 Chain is on** | spouse home pathの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-386 Start is Has No Home Stated** | spouse home pathの「start is has no home stated」は、リンクされた「path start」が「Has No Home Stated」であるとき真になります。 |
| **DR-387 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、フラグ「lower holds」が設定されている、およびフラグ「start is has no home stated」が設定されている場合、spouse home pathは「」を満たすと見なされます。 |
| **DR-388 Spouse Home is in** | spouse home pathの「spouse home is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-389 Spouse Home Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「spouse home is in」が設定されている場合、spouse home pathは「Spouse Home Holds」と記録されます。 |
| **DR-390 Keeps House At is in** | spouse home pathの「keeps house at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-391 Subproperty is on** | spouse home pathの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-392 Keeps House At Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でない場合、spouse home pathは「House At Holds」を満たすと見なされます。 |
| **DR-393 Lives At is in** | spouse home pathの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-394 Lives At Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「keeps house at is in」が設定されている、フラグ「lives at is in」が設定されている、フラグ「spouse home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でない場合、spouse home pathは「At Holds」を満たすと見なされます。 |
| **DR-395 Path Start Label** | spouse home pathの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-396 Middle Label** | spouse home pathの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-397 Path End Label** | spouse home pathの「path end label」は、リンクされた「lower」の「object label」です。 |
| **DR-398 Name** | parent home pathの「name」は path start label、続いて 「 lives at a parent's home 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-399 Path Start** | parent home pathの「path start」は、リンクされた「upper」の「object」です。 |
| **DR-400 Middle** | parent home pathの「middle」は、リンクされた「upper」の「subject」です。 |
| **DR-401 Lower Start** | parent home pathの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-402 Path End** | parent home pathの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-403 Upper Holds** | parent home pathの「upper holds」は、リンクされた「upper」が「Child of Holds Reversed」であるとき真になります。 |
| **DR-404 Lower Holds** | parent home pathの「lower holds」は、リンクされた「lower」が「Keeps House At Holds」であるとき真になります。 |
| **DR-405 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、parent home pathは「」を満たすと見なされます。 |
| **DR-406 Chain is on** | parent home pathの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-407 Start is Child At Home** | parent home pathの「start is child at home」は、リンクされた「path start」が「Child At Home」であるとき真になります。 |
| **DR-408 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、フラグ「lower holds」が設定されている、およびフラグ「start is child at home」が設定されている場合、parent home pathは「」を満たすと見なされます。 |
| **DR-409 Parent Home is in** | parent home pathの「parent home is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-410 Parent Home Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「parent home is in」が設定されている場合、parent home pathは「Parent Home Holds」と記録されます。 |
| **DR-411 Lives At is in** | parent home pathの「lives at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-412 Subproperty is on** | parent home pathの「subproperty is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-413 Lives At Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されている、フラグ「lives at is in」が設定されている、フラグ「parent home is in」が設定されている、フラグ「subproperty is on」が設定されている、およびpath start が path end でない場合、parent home pathは「At Holds」を満たすと見なされます。 |
| **DR-414 Path Start Label** | parent home pathの「path start label」は、リンクされた「upper」の「object label」です。 |
| **DR-415 Middle Label** | parent home pathの「middle label」は、リンクされた「upper」の「subject label」です。 |
| **DR-416 Path End Label** | parent home pathの「path end label」は、リンクされた「lower」の「object label」です。 |
| **DR-417 Name** | teaches at pathの「name」は path start label、続いて 「 teaches at 」、続いて path end label、続いて 「 through 」、続いて middle label として計算されます。 |
| **DR-418 Path Start** | teaches at pathの「path start」は、リンクされた「upper」の「subject」です。 |
| **DR-419 Middle** | teaches at pathの「middle」は、リンクされた「upper」の「object」です。 |
| **DR-420 Lower Start** | teaches at pathの「lower start」は、リンクされた「lower」の「subject」です。 |
| **DR-421 Path End** | teaches at pathの「path end」は、リンクされた「lower」の「object」です。 |
| **DR-422 Upper Holds** | teaches at pathの「upper holds」は、リンクされた「upper」が「Teaches Holds」であるとき真になります。 |
| **DR-423 Lower Holds** | teaches at pathの「lower holds」は、リンクされた「lower」が「Attends Holds」であるとき真になります。 |
| **DR-424 Meets** | 次のすべてが成り立つ: middle が lower start であるおよびpath start が path end でない場合、teaches at pathは「」を満たすと見なされます。 |
| **DR-425 Chain is on** | teaches at pathの「chain is on」は、リンクされた「reasoning」が「On」であるとき真になります。 |
| **DR-426 Holds** | 次のすべてが成り立つ: フラグ「meets」が設定されている、フラグ「chain is on」が設定されている、フラグ「upper holds」が設定されている、およびフラグ「lower holds」が設定されている場合、teaches at pathは「」を満たすと見なされます。 |
| **DR-427 Teaches At is in** | teaches at pathの「teaches at is in」は、リンクされた「reasoning」が「In」であるとき真になります。 |
| **DR-428 Teaches At Holds** | 次のすべてが成り立つ: フラグ「holds」が設定されているおよびフラグ「teaches at is in」が設定されている場合、teaches at pathは「At Holds」を満たすと見なされます。 |
| **DR-429 Path Start Label** | teaches at pathの「path start label」は、リンクされた「upper」の「subject label」です。 |
| **DR-430 Middle Label** | teaches at pathの「middle label」は、リンクされた「upper」の「object label」です。 |
| **DR-431 Path End Label** | teaches at pathの「path end label」は、リンクされた「lower」の「object label」です。 |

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
| **Individuals.KeepsHouseAtAsObjectCount** | 集計 | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | 集計 | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | 集計 | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | 集計 | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | 数式 | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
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
| **HasHomeLinks.KeepsHouseAtIsIn** | 参照 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | 数式 | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | 数式 | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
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
| **ParentHomeLinks.Name** | 数式 | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | 参照 | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | 数式 | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | 集計 | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | 数式 | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | 数式 | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | 数式 | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | 数式 | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | 数式 | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | 数式 | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | 数式 | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | 参照 | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | 数式 | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | 集計 | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | 数式 | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | 参照 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | 数式 | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | 数式 | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | 数式 | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | 数式 | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | 数式 | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | 数式 | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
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
| **KeepsHouseAtLinks.Name** | 数式 | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | 参照 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | 数式 | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | 集計 | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | 集計 | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | 集計 | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | 数式 | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | 数式 | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | 数式 | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | 数式 | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | 数式 | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | 数式 | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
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
| **LivesAtLinks.Name** | 数式 | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | 数式 | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | 集計 | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | 集計 | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | 集計 | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | 集計 | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | 集計 | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | 集計 | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | 数式 | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | 数式 | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | 参照 | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | 参照 | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | 数式 | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | 数式 | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | 数式 | `If(LivesAtIsStatedAndIn, 1, 0)` |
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
| **Reasoning.IsSpouseOfLinksConclusionCount** | 集計 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 集計 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | 集計 | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | 集計 | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | 集計 | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | 集計 | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | 集計 | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | 集計 | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 集計 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 集計 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | 集計 | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | 集計 | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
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
| **Reasoning.CountOfStatedFacts** | 数式 | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 数式 | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 数式 | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 数式 | `0` |
| **Reasoning.IsConsistent** | 数式 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | 数式 | `0` |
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
| **SpouseHomePaths.Name** | 数式 | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | 参照 | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | 参照 | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | 参照 | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | 参照 | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | 参照 | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | 参照 | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | 数式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | 参照 | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | 参照 | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | 数式 | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | 参照 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | 数式 | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | 数式 | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | 参照 | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | 参照 | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | 参照 | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | 数式 | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | 参照 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | 参照 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | 参照 | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | 参照 | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | 参照 | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | 参照 | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | 数式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | 参照 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | 参照 | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | 数式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | 参照 | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | 数式 | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | 参照 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | 参照 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | 数式 | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | 参照 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | 参照 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | 参照 | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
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
