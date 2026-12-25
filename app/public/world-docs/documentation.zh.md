# 📘 Effortless Open Worlds, with a rulebook underneath — 文档

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> 由规则手册生成的声明式业务规则。以下每个语句表达业务领域中的一个真理——
> 它既不是过程,也不是命令。规则手册中的公式是唯一的真实来源;
> 本文档是它们的通俗读法。

## 1 业务词汇

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | 按优先级确定:当label为空时取 individual ID;其余情况取 label。 | _The individual's label, or its id when it has none._ |
| Label | 一个已定义的属性。 | _Its rdfs:label._ |
| Is Stated Bandstand | 一个已定义的属性。 | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | 一个已定义的属性。 | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | 一个已定义的属性。 | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | 一个已定义的属性。 | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | 一个已定义的属性。 | _Stated to be a House (rdf:type)._ |
| Is Stated Person | 一个已定义的属性。 | _Stated to be a Person (rdf:type)._ |
| Is Stated School | 一个已定义的属性。 | _Stated to be a School (rdf:type)._ |
| Is Stated Student | 一个已定义的属性。 | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | 一个已定义的属性。 | _Stated to be a Teacher (rdf:type)._ |
| See Also | 一个已定义的属性。 | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | 一个已定义的属性。 | _hasFavoriteColor._ |
| Has Grade Level | 一个已定义的属性。 | _hasGradeLevel._ |
| Has Role | 一个已定义的属性。 | _hasRole._ |
| House Number | 一个已定义的属性。 | _houseNumber._ |
| Is Juggler | 一个已定义的属性。 | _isJuggler._ |
| On Street | 一个已定义的属性。 | _onStreet._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | 当以下全部成立:标志“bandstand class is in”已设置且标志“stated bandstand”已设置时为真。 | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Individual的“attends links”中满足“Holds”的数量。 | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | 当以下全部成立:标志“domain range is on”已设置且attends as object count大于0时为真。 | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class School is part of the ontology._ |
| Is School | 当以下全部成立:标志“school class is in”已设置且以下至少一项成立:标志“stated school”已设置或标志“school by domain”已设置时为真。 | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Individual的“attends links”中满足“Holds”的数量。 | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:attends as subject count大于0、has grade level有值,或has role有值时为真。 | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class Student is part of the ontology._ |
| Is Student | 当以下全部成立:标志“student class is in”已设置且以下至少一项成立:标志“stated student”已设置或标志“student by domain”已设置时为真。 | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | 取自所关联的“reasoning”。 | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Individual的“attends links”中满足“Holds”且是“Subject is Student”的数量。 | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | 当以下全部成立:标志“big school class is in”已设置且以下全部成立:标志“school”已设置且big school count不小于big school min size时为真。 | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Individual的“attends links”中满足“Holds”且是“Object is Big School”的数量。 | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | 当以下全部成立:标志“big school student class is in”已设置且big school student count大于0时为真。 | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | 当以下全部成立:标志“subclass is on”已设置且标志“school”已设置时为真。 | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class Building is part of the ontology._ |
| Is Building | 当以下全部成立:标志“building class is in”已设置且以下至少一项成立:标志“stated building”已设置或标志“building by subclass”已设置时为真。 | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | 当以下全部成立:标志“child at home class is in”已设置且标志“stated child at home”已设置时为真。 | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | 当以下全部成立:标志“subclass is on”已设置且标志“child at home itself”已设置时为真。 | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | 当所关联的“reasoning”具有“No Home Stated Class is in”时为真。 | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | 当以下全部成立:标志“no home stated class is in”已设置且以下至少一项成立:标志“stated has no home stated”已设置或标志“has no home stated by subclass”已设置时为真。 | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Individual的“has home links”中具有“Home Holds”的数量。 | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Individual的“is ancestor of links”中是“Ancestor of Holds”的数量。 | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Individual的“is friend of links”中是“Friend of Holds”的数量。 | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Individual的“is parent of links”中是“Parent of Holds”的数量。 | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Individual的“is sibling of links”中是“Sibling of Holds”的数量。 | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Individual的“is spouse of links”中是“Spouse of Holds”的数量。 | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Individual的“is ancestor of links”中是“Ancestor of Holds”的数量。 | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Individual的“is friend of links”中是“Friend of Holds”的数量。 | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Individual的“is parent of links”中是“Parent of Holds”的数量。 | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:has home as subject count大于0、is ancestor of as subject count大于0、is friend of as subject count大于0、is parent of as subject count大于0、is sibling of as subject count大于0、is spouse of as subject count大于0、is ancestor of as object count大于0、is friend of as object count大于0、is parent of as object count大于0、has favorite color有值,或is juggler,接着是空字符串有值时为真。 | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | 当以下全部成立:标志“subclass is on”已设置且标志“child at home itself”已设置时为真。 | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | 当以下全部成立:标志“not a parent class is in”已设置且标志“not a parent by subclass”已设置时为真。 | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | 当以下全部成立:标志“subclass is on”已设置且以下至少一项成立:标志“has no home stated itself”已设置、标志“not a parent itself”已设置,或标志“student”已设置时为真。 | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class Person is part of the ontology._ |
| Is Person | 当以下全部成立:标志“person class is in”已设置且以下至少一项成立:标志“stated person”已设置、标志“person by domain”已设置,或标志“person by subclass”已设置时为真。 | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Individual的“has home links”中具有“Home Holds”的数量。 | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | 当以下全部成立:标志“person”已设置且has no home stated count为0时为真。 | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | 当以下全部成立:标志“no home stated class is in”已设置且以下至少一项成立:标志“has no home stated itself”已设置或标志“has no home stated by definition”已设置时为真。 | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Individual的“is parent of links”中是“Parent of Holds”的数量。 | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | 当以下全部成立:标志“person”已设置且not a parent count为0时为真。 | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | 当以下全部成立:标志“not a parent class is in”已设置且以下至少一项成立:标志“not a parent itself”已设置或标志“not a parent by definition”已设置时为真。 | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | 当以下全部成立:标志“has no home stated”已设置且标志“not a parent”已设置时为真。 | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | 当以下全部成立:标志“child at home class is in”已设置且以下至少一项成立:标志“child at home itself”已设置或标志“child at home by definition”已设置时为真。 | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Individual的“attends links”中满足“Holds”的数量。 | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | 当以下全部成立:标志“empty building class is in”已设置且以下全部成立:标志“building”已设置且empty building count为0时为真。 | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Individual的“has home links”中具有“Home Holds”的数量。 | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | Individual的“lives at links”中满足“At Holds”的数量。 | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:has home as object count大于0、lives at as object count大于0、house number有值,或on street有值时为真。 | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class House is part of the ontology._ |
| Is House | 当以下全部成立:标志“house class is in”已设置且以下至少一项成立:标志“stated house”已设置或标志“house by domain”已设置时为真。 | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | 当以下全部成立:标志“juggles class is in”已设置且以下全部成立:is juggler,接着是空字符串有值且is juggler为真时为真。 | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | 当所关联的“reasoning”是“In”时为真。 | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | 当以下全部成立:标志“teacher class is in”已设置且标志“stated teacher”已设置时为真。 | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | 当以下全部成立:标志“bandstand”已设置且标志“stated bandstand”未设置时为真。 | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | 当以下全部成立:标志“building”已设置且标志“stated building”未设置时为真。 | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | 当以下全部成立:标志“child at home”已设置且标志“stated child at home”未设置时为真。 | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | 当以下全部成立:标志“has no home stated”已设置且标志“stated has no home stated”未设置时为真。 | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | 当以下全部成立:标志“house”已设置且标志“stated house”未设置时为真。 | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | 当以下全部成立:标志“person”已设置且标志“stated person”未设置时为真。 | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | 当以下全部成立:标志“school”已设置且标志“stated school”未设置时为真。 | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | 当以下全部成立:标志“student”已设置且标志“stated student”未设置时为真。 | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | 当以下全部成立:标志“teacher”已设置且标志“stated teacher”未设置时为真。 | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | 当以下全部成立:标志“disjoint is on”已设置、标志“house”已设置,且标志“person”已设置时为真。 | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | 当以下全部成立:标志“stated bandstand”已设置且标志“bandstand class is in”已设置时为真。 | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | 当以下全部成立:标志“stated building”已设置且标志“building class is in”已设置时为真。 | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | 当以下全部成立:标志“stated child at home”已设置且标志“child at home class is in”已设置时为真。 | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | 当以下全部成立:标志“stated has no home stated”已设置且标志“no home stated class is in”已设置时为真。 | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | 当以下全部成立:标志“stated house”已设置且标志“house class is in”已设置时为真。 | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | 当以下全部成立:标志“stated person”已设置且标志“person class is in”已设置时为真。 | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | 当以下全部成立:标志“stated school”已设置且标志“school class is in”已设置时为真。 | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | 当以下全部成立:标志“stated student”已设置且标志“student class is in”已设置时为真。 | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | 当以下全部成立:标志“stated teacher”已设置且标志“teacher class is in”已设置时为真。 | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | 按 以下条件中成立的数量:标志“bandstand concluded”已设置、标志“big school”已设置、标志“big school student”已设置、标志“building concluded”已设置、标志“child at home concluded”已设置、标志“empty building”已设置、标志“has no home stated concluded”已设置、标志“house concluded”已设置、标志“juggles”已设置、标志“not a parent”已设置、标志“person concluded”已设置、标志“school concluded”已设置、标志“student concluded”已设置,且标志“teacher concluded”已设置 计算。 | _How many conclusions are counted on this row._ |
| Contradiction Count | 按优先级确定:当标志“house and person”已设置时取 1;其余情况取 0。 | _How many contradictions this row shows._ |
| Stated Count | 按 以下条件中成立的数量:标志“stated bandstand and in”已设置、标志“stated building and in”已设置、标志“stated child at home and in”已设置、标志“stated has no home stated and in”已设置、标志“stated house and in”已设置、标志“stated person and in”已设置、标志“stated school and in”已设置、标志“stated student and in”已设置、标志“stated teacher and in”已设置、has favorite color有值、has grade level有值、has role有值、house number有值、is juggler,接着是空字符串有值,且on street有值 计算。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is parent of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Is Stated As Inverse | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | 当所关联的“reasoning”是“Child of is in”时为真。 | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | 当所关联的“reasoning”是“Parent of is in”时为真。 | _Whether isParentOf is part of the ontology._ |
| Inverse is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时为真。 | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | 当以下至少一项成立:以下全部成立:标志“stated”已设置且标志“parent of is in”已设置或以下全部成立:标志“stated as inverse”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | 当所关联的“reasoning”是“Ancestor of is in”时为真。 | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“ancestor of is in”已设置、标志“parent of is in”已设置、标志“subproperty is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置、标志“ancestor of is in”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置、标志“subproperty is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | 当以下全部成立:标志“child of holds reversed”已设置且标志“stated as inverse”未设置时为真。 | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | 当以下全部成立:标志“parent of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | 与is parent of links相关的“is spouse of links”的数量。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | 当以下全部成立:标志“disjoint is on”已设置、标志“parent of holds”已设置,且is parent of meets is spouse of count大于0时为真。 | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | 当以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时为真。 | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“parent of is in”已设置时为真。 | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | 按 以下条件中成立的数量:标志“child of is concluded reversed”已设置且标志“parent of is concluded”已设置 计算。 | _How many conclusions are counted on this row._ |
| Contradiction Count | 按优先级确定:当标志“parent of clashes is spouse of”已设置时取 1;其余情况取 0。 | _How many contradictions this row shows._ |
| Stated Count | 按 以下条件中成立的数量:标志“child of is stated and in”已设置且标志“parent of is stated and in”已设置 计算。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is friend of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | 当所关联的“reasoning”是“Friend of is in”时为真。 | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时为真。 | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“friend of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | 与is friend of links相关的“is friend of links”的数量。 | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | 当以下至少一项成立:标志“friend of stated here”已设置或is friend of from is friend of links reversed count大于0时为真。 | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | 当以下全部成立:标志“friend of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时为真。 | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“friend of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“friend of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | 按 subject label,接着是“ has home ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | 当所关联的“reasoning”具有“Home is in”时为真。 | _Whether hasHome is part of the ontology._ |
| Has Home Holds | 当以下全部成立:标志“stated”已设置且标志“home is in”已设置时为真。 | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether livesAt is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 当以下全部成立:标志“stated”已设置、标志“home is in”已设置、标志“lives at is in”已设置、标志“subproperty is on”已设置,且subject不为object时为真。 | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | 当以下全部成立:标志“home holds”已设置且标志“stated”未设置时为真。 | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Has Home is Stated and in | 当以下全部成立:标志“stated”已设置且标志“home is in”已设置时为真。 | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“home is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“home is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is spouse of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | 当所关联的“reasoning”是“Spouse of is in”时为真。 | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时为真。 | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“spouse of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | 与is spouse of links相关的“is spouse of links”的数量。 | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | 当以下至少一项成立:标志“spouse of stated here”已设置或is spouse of from is spouse of links reversed count大于0时为真。 | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | 当以下全部成立:标志“spouse of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时为真。 | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“spouse of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“spouse of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | 按 subject label,接着是“ attends ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Attends is in | 当所关联的“reasoning”是“In”时为真。 | _Whether attends is part of the ontology._ |
| Attends Holds | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时为真。 | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | 当所关联的“subject”是“Student”时为真。 | _Whether the individual at Subject is a Student._ |
| Object is Big School | 当所关联的“object”是“Big School”时为真。 | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | 当以下全部成立:标志“attends holds”已设置且标志“stated”未设置时为真。 | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Attends is Stated and in | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时为真。 | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“attends is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“attends is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is ancestor of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | 当所关联的“reasoning”是“Ancestor of is in”时为真。 | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时为真。 | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | 与is ancestor of links相关的“is parent of links”的数量。 | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | 当以下至少一项成立:标志“ancestor of stated here”已设置或is ancestor of from is parent of links count大于0时为真。 | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | 一个已定义的属性。 | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | 与is ancestor of links相关的“vw is ancestor of links closure where holds directly”的数量。 | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | 当以下至少一项成立:标志“holds directly”已设置或以下全部成立:标志“transitive is on”已设置且is ancestor of reach count大于0时为真。 | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | 当以下全部成立:标志“ancestor of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时为真。 | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“ancestor of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“ancestor of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is a child at home of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | 当所关联的“reasoning”是“Child At Home of is in”时为真。 | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | 当以下全部成立:标志“stated”已设置且标志“child at home of is in”已设置时为真。 | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | 与is child at home of links相关的“is child at home of paths”的数量。 | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | 当以下至少一项成立:标志“child at home of stated here”已设置或is child at home of from is child at home of paths count大于0时为真。 | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | 当所关联的“reasoning”是“In”时为真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 当以下全部成立:标志“stated”已设置、标志“child at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且subject不为object时为真。 | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | 当以下全部成立:标志“child at home of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“child at home of is in”已设置时为真。 | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“child at home of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“child at home of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is a spouse at home of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | 当所关联的“reasoning”是“Spouse At Home of is in”时为真。 | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | 当以下全部成立:标志“stated”已设置且标志“spouse at home of is in”已设置时为真。 | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | 与is spouse at home of links相关的“is spouse at home of paths”的数量。 | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | 当以下至少一项成立:标志“spouse at home of stated here”已设置或is spouse at home of from is spouse at home of paths count大于0时为真。 | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | 当所关联的“reasoning”是“In”时为真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 当以下全部成立:标志“stated”已设置、标志“spouse at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且subject不为object时为真。 | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | 当以下全部成立:标志“spouse at home of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“spouse at home of is in”已设置时为真。 | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“spouse at home of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“spouse at home of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | 按 subject label,接着是“ lives at ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | 当以下全部成立:标志“stated”已设置且标志“lives at is in”已设置时为真。 | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | 与lives at link相关的“has home links”的数量。 | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | 与lives at link相关的“lives at paths”的数量。 | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | 当以下至少一项成立:标志“lives at stated here”已设置、lives at from has home links count大于0,或lives at from lives at paths count大于0时为真。 | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | 当以下全部成立:标志“lives at holds”已设置且标志“stated”未设置时为真。 | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Lives At is Stated and in | 当以下全部成立:标志“stated”已设置且标志“lives at is in”已设置时为真。 | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“lives at is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“lives at is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is grandparent of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | 当所关联的“reasoning”是“Grandparent of is in”时为真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时为真。 | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | 与is grandparent of links相关的“is grandparent of paths”的数量。 | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | 当以下至少一项成立:标志“grandparent of stated here”已设置或is grandparent of from is grandparent of paths count大于0时为真。 | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | 当以下全部成立:标志“grandparent of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时为真。 | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“grandparent of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“grandparent of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is sibling of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | 当所关联的“reasoning”是“Sibling of is in”时为真。 | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时为真。 | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“sibling of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | 与is sibling of links相关的“is sibling of links”的数量。 | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | 当以下至少一项成立:标志“sibling of stated here”已设置或is sibling of from is sibling of links reversed count大于0时为真。 | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | 当以下全部成立:标志“sibling of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时为真。 | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“sibling of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“sibling of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | 按 subject label,接着是“ teaches at ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | 当以下全部成立:标志“stated”已设置且标志“teaches at is in”已设置时为真。 | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | 与teaches at link相关的“teaches at paths”的数量。 | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | 当以下至少一项成立:标志“teaches at stated here”已设置或teaches at from teaches at paths count大于0时为真。 | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | 当以下全部成立:标志“teaches at holds”已设置且标志“stated”未设置时为真。 | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | 当以下全部成立:标志“stated”已设置且标志“teaches at is in”已设置时为真。 | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“teaches at is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“teaches at is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | 按 subject label,接着是“ is classmate of ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | 当所关联的“reasoning”是“Classmate of is in”时为真。 | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时为真。 | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | 当以下全部成立:标志“stated”已设置、标志“classmate of is in”已设置、标志“symmetric is on”已设置,且subject不为object时为真。 | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | 与is classmate of links相关的“is classmate of links”的数量。 | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | 当以下至少一项成立:标志“classmate of stated here”已设置或is classmate of from is classmate of links reversed count大于0时为真。 | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | 当以下全部成立:标志“classmate of holds”已设置且标志“stated”未设置时为真。 | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时为真。 | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“classmate of is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“classmate of is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | 按 subject label,接着是“ makes their home with ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | 当所关联的“reasoning”是“In”时为真。 | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | 当以下全部成立:标志“stated”已设置且标志“makes home with is in”已设置时为真。 | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | 与makes home with link相关的“is child at home of links”的数量。 | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | 与makes home with link相关的“is child at home of paths”的数量。 | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | 与makes home with link相关的“is spouse at home of links”的数量。 | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | 与makes home with link相关的“is spouse at home of paths”的数量。 | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | 当以下至少一项成立:标志“makes home with stated here”已设置、makes home with from is child at home of links count大于0、makes home with from is child at home of paths count大于0、makes home with from is spouse at home of links count大于0,或makes home with from is spouse at home of paths count大于0时为真。 | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | 一个已定义的属性。 | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | 与makes home with link相关的“vw makes home with links closure where holds directly”的数量。 | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | 当以下至少一项成立:标志“holds directly”已设置或以下全部成立:标志“transitive is on”已设置且makes home with reach count大于0时为真。 | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | 当以下全部成立:标志“makes home with holds”已设置且标志“stated”未设置时为真。 | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | 当以下全部成立:标志“stated”已设置且标志“makes home with is in”已设置时为真。 | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“makes home with is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“makes home with is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | 按 subject label,接着是“ plays at ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether playsAt is part of the ontology._ |
| Plays At Holds | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时为真。 | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | 当以下全部成立:标志“plays at holds”已设置且标志“stated”未设置时为真。 | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Plays At is Stated and in | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时为真。 | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“plays at is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“plays at is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | 按 subject label,接着是“ teaches ”,接着是object label 计算。 | _The row in words._ |
| Subject | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Is Stated | 一个已定义的属性。 | — |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | 当所关联的“reasoning”是“In”时为真。 | _Whether teaches is part of the ontology._ |
| Teaches Holds | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时为真。 | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | 当以下全部成立:标志“teaches holds”已设置且标志“stated”未设置时为真。 | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 所关联的“subject”的“name”。 | _The name of the individual the row begins at._ |
| Object Label | 所关联的“object”的“name”。 | _The name of the individual the row ends at._ |
| Teaches is Stated and in | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时为真。 | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | 按优先级确定:当标志“teaches is concluded”已设置时取 1;其余情况取 0。 | _How many conclusions are counted on this row._ |
| Stated Count | 按优先级确定:当标志“teaches is stated and in”已设置时取 1;其余情况取 0。 | _How many facts this row states._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Table** | ERB table 以其“table name”标识. | — |
| Table Name | 一个已定义的属性。 | — |
| Ontology Role | 一个已定义的属性。 | — |
| Ontology Label | 一个已定义的属性。 | — |
| Rdfs Label | 一个已定义的属性。 | — |
| Subject Field | 一个已定义的属性。 | — |
| Object Field | 一个已定义的属性。 | — |
| Value Field | 一个已定义的属性。 | — |
| Stated Field | 一个已定义的属性。 | — |
| Inverse Label | 一个已定义的属性。 | — |
| Inverse Rdfs Label | 一个已定义的属性。 | — |
| Inverse Stated Field | 一个已定义的属性。 | — |
| Is Symmetric | 一个已定义的属性。 | — |
| Is Transitive | 一个已定义的属性。 | — |
| Is Functional | 一个已定义的属性。 | — |
| Is Irreflexive | 一个已定义的属性。 | — |
| Is Asymmetric | 一个已定义的属性。 | — |
| Sub Property of | 一个已定义的属性。 | — |
| Disjoint With | 一个已定义的属性。 | — |
| Chain of | 一个已定义的属性。 | — |
| Chain From | 一个已定义的属性。 | — |
| Domain Class | 一个已定义的属性。 | — |
| Range Class | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Field** | ERB field 以其“ERB table”标识. | — |
| ERB Table | 一个已定义的属性。 | — |
| Field Name | 一个已定义的属性。 | — |
| Ontology Role | 一个已定义的属性。 | — |
| Ontology Label | 一个已定义的属性。 | — |
| Type of | 一个已定义的属性。 | — |
| Rdfs Label | 一个已定义的属性。 | — |
| Disjoint Classes | 一个已定义的属性。 | — |
| Rows are Distinct | 一个已定义的属性。 | — |
| Is Functional | 一个已定义的属性。 | — |
| Is Symmetric | 一个已定义的属性。 | — |
| Is Transitive | 一个已定义的属性。 | — |
| Is Irreflexive | 一个已定义的属性。 | — |
| Is Asymmetric | 一个已定义的属性。 | — |
| Sub Property of | 一个已定义的属性。 | — |
| Disjoint With | 一个已定义的属性。 | — |
| Domain Class | 一个已定义的属性。 | — |
| Range Class | 一个已定义的属性。 | — |
| Intersection of | 一个已定义的属性。 | — |
| On Property | 一个已定义的属性。 | — |
| On Inverse | 一个已定义的属性。 | — |
| Has Value | 一个已定义的属性。 | — |
| Some Values From | 一个已定义的属性。 | — |
| Min Count | 一个已定义的属性。 | — |
| On Class | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | 一个已定义的属性。 | — |
| Predicate | 一个已定义的属性。 | — |
| Object | 一个已定义的属性。 | — |
| Object is Literal | 一个已定义的属性。 | — |
| Datatype | 一个已定义的属性。 | — |
| Turtle | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary 以其“label”标识. | — |
| Label | 一个已定义的属性。 | — |
| Namespace | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link 以其“thing”标识. | — |
| Thing | 一个已定义的属性。 | — |
| Property | 一个已定义的属性。 | — |
| Relation | 一个已定义的属性。 | — |
| Vocabulary | 一个已定义的属性。 | — |
| Local Name | 一个已定义的属性。 | — |
| Outside Label | 一个已定义的属性。 | — |

<details open>
<summary>示例数据</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | 一个已定义的属性。 | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | 一个已定义的属性。 | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | 一个已定义的属性。 | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | 一个已定义的属性。 | _Property chain: a property follows from one link then another._ |
| Transitive is on | 一个已定义的属性。 | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | 一个已定义的属性。 | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | 一个已定义的属性。 | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | 一个已定义的属性。 | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | 一个已定义的属性。 | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | 一个已定义的属性。 | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | 一个已定义的属性。 | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | 一个已定义的属性。 | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | 一个已定义的属性。 | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 一个已定义的属性。 | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 一个已定义的属性。 | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 一个已定义的属性。 | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 一个已定义的属性。 | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 一个已定义的属性。 | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | 一个已定义的属性。 | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 一个已定义的属性。 | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | 一个已定义的属性。 | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | 一个已定义的属性。 | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 一个已定义的属性。 | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | 一个已定义的属性。 | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | 一个已定义的属性。 | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | 一个已定义的属性。 | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | 一个已定义的属性。 | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | 一个已定义的属性。 | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | 一个已定义的属性。 | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | 一个已定义的属性。 | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | 一个已定义的属性。 | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | 一个已定义的属性。 | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | 一个已定义的属性。 | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | 一个已定义的属性。 | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | 一个已定义的属性。 | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | 一个已定义的属性。 | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | 一个已定义的属性。 | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | 一个已定义的属性。 | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | 一个已定义的属性。 | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | 一个已定义的属性。 | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | 一个已定义的属性。 | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | 一个已定义的属性。 | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | 一个已定义的属性。 | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | 按 当clock instant有值时为 当以下全部成立:标志“clock is running”已设置且clock set at有值时为 clock instant之后从clock set at到当前日期和时间的秒数乘clock speed四舍五入到0位小数秒,其余情况为 clock instant,其余情况为 无值 计算。 ⚠︎ 机械 <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | 一个已定义的属性。 | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | 与reasoning相关的所有“attends links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | 与reasoning相关的所有“attends links”的“stated count”的总和。 | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | 与reasoning相关的所有“has home links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | 与reasoning相关的所有“has home links”的“stated count”的总和。 | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | 与reasoning相关的所有“individuals”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | 与reasoning相关的所有“individuals”的“contradiction count”的总和。 | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | 与reasoning相关的所有“individuals”的“stated count”的总和。 | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | 与reasoning相关的所有“is ancestor of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | 与reasoning相关的所有“is ancestor of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | 与reasoning相关的所有“is child at home of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | 与reasoning相关的所有“is child at home of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | 与reasoning相关的所有“is classmate of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | 与reasoning相关的所有“is classmate of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | 与reasoning相关的所有“is friend of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | 与reasoning相关的所有“is friend of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | 与reasoning相关的所有“is grandparent of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | 与reasoning相关的所有“is grandparent of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | 与reasoning相关的所有“is parent of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | 与reasoning相关的所有“is parent of links”的“contradiction count”的总和。 | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | 与reasoning相关的所有“is parent of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | 与reasoning相关的所有“is sibling of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | 与reasoning相关的所有“is sibling of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | 与reasoning相关的所有“is spouse at home of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | 与reasoning相关的所有“is spouse at home of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | 与reasoning相关的所有“is spouse of links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | 与reasoning相关的所有“is spouse of links”的“stated count”的总和。 | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | 与reasoning相关的所有“lives at links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | 与reasoning相关的所有“lives at links”的“stated count”的总和。 | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | 与reasoning相关的所有“makes home with links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | 与reasoning相关的所有“makes home with links”的“stated count”的总和。 | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | 与reasoning相关的所有“plays at links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | 与reasoning相关的所有“plays at links”的“stated count”的总和。 | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | 与reasoning相关的所有“teaches at links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | 与reasoning相关的所有“teaches at links”的“stated count”的总和。 | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | 与reasoning相关的所有“teaches links”的“conclusion count”的总和。 | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | 与reasoning相关的所有“teaches links”的“stated count”的总和。 | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Reasoning的“individuals”中是“Bandstand”的数量。 | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Reasoning的“individuals”中是“Big School”的数量。 | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Reasoning的“individuals”中是“Big School Student”的数量。 | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Reasoning的“individuals”中是“Building”的数量。 | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Reasoning的“individuals”中是“Child At Home”的数量。 | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Reasoning的“individuals”中是“Empty Building”的数量。 | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Reasoning的“individuals”中是“Has No Home Stated”的数量。 | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Reasoning的“individuals”中是“House”的数量。 | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Reasoning的“individuals”中是“Juggles”的数量。 | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Reasoning的“individuals”中是“Not a Parent”的数量。 | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Reasoning的“individuals”中是“Person”的数量。 | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Reasoning的“individuals”中是“School”的数量。 | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Reasoning的“individuals”中是“Student”的数量。 | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Reasoning的“individuals”中是“Teacher”的数量。 | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | 按 attends links stated count加has home links stated count加individuals stated count加is ancestor of links stated count加is child at home of links stated count加is classmate of links stated count加is friend of links stated count加is grandparent of links stated count加is parent of links stated count加is sibling of links stated count加is spouse at home of links stated count加is spouse of links stated count加lives at links stated count加makes home with links stated count加plays at links stated count加teaches at links stated count加teaches links stated count 计算。 | _How many facts are stated._ |
| Count of Conclusions | 按 attends links conclusion count加has home links conclusion count加individuals conclusion count加is ancestor of links conclusion count加is child at home of links conclusion count加is classmate of links conclusion count加is friend of links conclusion count加is grandparent of links conclusion count加is parent of links conclusion count加is sibling of links conclusion count加is spouse at home of links conclusion count加is spouse of links conclusion count加lives at links conclusion count加makes home with links conclusion count加plays at links conclusion count加teaches at links conclusion count加teaches links conclusion count 计算。 | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | 按 individuals contradiction count加is parent of links contradiction count 计算。 | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 按 0 计算。 | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 当以下全部成立:count of contradictions为0且count of violations为0时为真。 | _TRUE when nothing that must not hold does._ |

<details open>
<summary>示例数据</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:41:28+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | 按 path start label,接着是“ is a spouse at home of ”,接着是path end label 计算。 | _The row in words._ |
| Upper | 一个已定义的属性。 | _The row that makes isSpouseOf true._ |
| Path Start | 所关联的“upper”的“subject”。 | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | 所关联的“upper”的“object”。 | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | 当所关联的“upper”是“Spouse of Holds”时为真。 | _Whether the isSpouseOf fact holds._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 当path start不为path end时为真。 | _Whether the path does not come back to where it began._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | 当所关联的“path start”是“Has No Home Stated”时为真。 | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“start is has no home stated”已设置时为真。 | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | 当所关联的“reasoning”是“Spouse At Home of is in”时为真。 | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | 当以下全部成立:标志“holds”已设置且标志“spouse at home of is in”已设置时为真。 | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | 当所关联的“reasoning”是“In”时为真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 当以下全部成立:标志“holds”已设置、标志“spouse at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且path start不为path end时为真。 | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | 所关联的“upper”的“subject label”。 | _The name of the individual the path begins at._ |
| Path End Label | 所关联的“upper”的“object label”。 | _The name of the individual the path ends at._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | 按 path start label,接着是“ is grandparent of ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 | _The row in words._ |
| Upper | 一个已定义的属性。 | _The row that makes isParentOf true._ |
| Lower | 一个已定义的属性。 | _The row that makes isParentOf true._ |
| Path Start | 所关联的“upper”的“subject”。 | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | 所关联的“upper”的“object”。 | _Where the isParentOf fact ends._ |
| Lower Start | 所关联的“lower”的“subject”。 | _Where the isParentOf fact begins._ |
| Path End | 所关联的“lower”的“object”。 | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | 当所关联的“upper”是“Parent of Holds”时为真。 | _Whether the isParentOf fact holds._ |
| Lower Holds | 当所关联的“lower”是“Parent of Holds”时为真。 | _Whether the isParentOf fact holds._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 当以下全部成立:middle为lower start且path start不为path end时为真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时为真。 | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | 当所关联的“reasoning”是“Grandparent of is in”时为真。 | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | 当以下全部成立:标志“holds”已设置且标志“grandparent of is in”已设置时为真。 | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | 所关联的“upper”的“subject label”。 | _The name of the individual the path begins at._ |
| Middle Label | 所关联的“upper”的“object label”。 | _The name of the individual the path passes through._ |
| Path End Label | 所关联的“lower”的“object label”。 | _The name of the individual the path ends at._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | 按 path start label,接着是“ is a child at home of ”,接着是path end label 计算。 | _The row in words._ |
| Upper | 一个已定义的属性。 | _The row that makes isChildOf true._ |
| Path Start | 所关联的“upper”的“object”。 | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | 所关联的“upper”的“subject”。 | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | 当所关联的“upper”是“Child of Holds Reversed”时为真。 | _Whether the isChildOf fact holds._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 当path start不为path end时为真。 | _Whether the path does not come back to where it began._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | 当所关联的“path start”是“Child At Home”时为真。 | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“start is child at home”已设置时为真。 | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | 当所关联的“reasoning”是“Child At Home of is in”时为真。 | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | 当以下全部成立:标志“holds”已设置且标志“child at home of is in”已设置时为真。 | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | 当所关联的“reasoning”是“In”时为真。 | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 当以下全部成立:标志“holds”已设置、标志“child at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且path start不为path end时为真。 | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | 所关联的“upper”的“object label”。 | _The name of the individual the path begins at._ |
| Path End Label | 所关联的“upper”的“subject label”。 | _The name of the individual the path ends at._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | 按 path start label,接着是“ lives at ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 | _The row in words._ |
| Upper | 一个已定义的属性。 | _The row that makes makesHomeWith true._ |
| Lower | 一个已定义的属性。 | _The row that makes hasHome true._ |
| Path Start | 所关联的“upper”的“subject”。 | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | 所关联的“upper”的“object”。 | _Where the makesHomeWith fact ends._ |
| Lower Start | 所关联的“lower”的“subject”。 | _Where the hasHome fact begins._ |
| Path End | 所关联的“lower”的“object”。 | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | 当所关联的“upper”是“Makes Home With Holds”时为真。 | _Whether the makesHomeWith fact holds._ |
| Lower Holds | 当所关联的“lower”具有“Home Holds”时为真。 | _Whether the hasHome fact holds._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 当以下全部成立:middle为lower start且path start不为path end时为真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时为真。 | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 当以下全部成立:标志“holds”已设置且标志“lives at is in”已设置时为真。 | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | 所关联的“upper”的“subject label”。 | _The name of the individual the path begins at._ |
| Middle Label | 所关联的“upper”的“object label”。 | _The name of the individual the path passes through._ |
| Path End Label | 所关联的“lower”的“object label”。 | _The name of the individual the path ends at._ |

<details open>
<summary>示例数据</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ 表示计算列。_

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | 按 path start label,接着是“ teaches at ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 | _The row in words._ |
| Upper | 一个已定义的属性。 | _The row that makes teaches true._ |
| Lower | 一个已定义的属性。 | _The row that makes attends true._ |
| Path Start | 所关联的“upper”的“subject”。 | _Where the path begins: who the teaches fact is said of._ |
| Middle | 所关联的“upper”的“object”。 | _Where the teaches fact ends._ |
| Lower Start | 所关联的“lower”的“subject”。 | _Where the attends fact begins._ |
| Path End | 所关联的“lower”的“object”。 | _Where the path ends: what the attends fact links to._ |
| Upper Holds | 当所关联的“upper”是“Teaches Holds”时为真。 | _Whether the teaches fact holds._ |
| Lower Holds | 当所关联的“lower”是“Attends Holds”时为真。 | _Whether the attends fact holds._ |
| Reasoning | 一个已定义的属性。 | _The row of Reasoning this row reads its switches from._ |
| Meets | 当以下全部成立:middle为lower start且path start不为path end时为真。 | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 当所关联的“reasoning”是“On”时为真。 | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时为真。 | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | 当所关联的“reasoning”是“In”时为真。 | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | 当以下全部成立:标志“holds”已设置且标志“teaches at is in”已设置时为真。 | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | 所关联的“upper”的“subject label”。 | _The name of the individual the path begins at._ |
| Middle Label | 所关联的“upper”的“object label”。 | _The name of the individual the path passes through._ |
| Path End Label | 所关联的“lower”的“object label”。 | _The name of the individual the path ends at._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | 一个已定义的属性。 | _link (a property's fact) or class (a membership)._ |
| Term | 一个已定义的属性。 | _The property or the class._ |
| Words | 一个已定义的属性。 | _The term in words: its label where the ontology gives one._ |
| Table Name | 一个已定义的属性。 | _The table whose rows are its facts: one row for each._ |
| Subject Field | 一个已定义的属性。 | _The field holding who the fact is said of._ |
| Object Field | 一个已定义的属性。 | _The field holding what it links to; none for a class._ |
| Holds Field | 一个已定义的属性。 | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | 一个已定义的属性。 | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | 一个已定义的属性。 | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | 一个已定义的属性。 | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>示例数据</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | 一个已定义的属性。 | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | 一个已定义的属性。 | _The property, the two properties or the two classes the check is about._ |
| Table Name | 一个已定义的属性。 | _The table whose rows can fail it._ |
| Subject Field | 一个已定义的属性。 | _The field holding the first individual._ |
| Object Field | 一个已定义的属性。 | _The field holding the second; none for classes._ |
| Flag Field | 一个已定义的属性。 | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>示例数据</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | 一个已定义的属性。 | _What it says._ |
| Why | 一个已定义的属性。 | _Why no formula reads it._ |

| 术语 | 描述 | 补充说明 |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | 一个已定义的属性。 | _The class in words._ |
| Intersection of | 一个已定义的属性。 | _The classes a member is of, all of them (comma-separated)._ |
| On Property | 一个已定义的属性。 | _The property the definition asks about._ |
| On Inverse | 一个已定义的属性。 | _TRUE when the property is read backwards._ |
| Has Value | 一个已定义的属性。 | _The value, or the individual, the property must have._ |
| Some Values From | 一个已定义的属性。 | _The class at least one of the property's values must be of._ |
| Min Count | 一个已定义的属性。 | _The least number of the property's values._ |
| Min Count From | 一个已定义的属性。 | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | 一个已定义的属性。 | _The class the counted values must be of._ |
| Max Count | 一个已定义的属性。 | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | 一个已定义的属性。 | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | 一个已定义的属性。 | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | 一个已定义的属性。 | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | 一个已定义的属性。 | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | 一个已定义的属性。 | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>示例数据</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 事实类型

- **is parent of links**可引用一个**individual**
- **is friend of links**可引用一个**individual**
- **has home link**可引用一个**individual**
- **is spouse of links**可引用一个**individual**
- **attends link**可引用一个**individual**
- **is ancestor of links**可引用一个**individual**
- **is child at home of links**可引用一个**individual**
- **is spouse at home of links**可引用一个**individual**
- **lives at link**可引用一个**individual**
- **is grandparent of links**可引用一个**individual**
- **is sibling of links**可引用一个**individual**
- **teaches at link**可引用一个**individual**
- **is classmate of links**可引用一个**individual**
- **makes home with link**可引用一个**individual**
- **plays at link**可引用一个**individual**
- **teaches link**可引用一个**individual**
- **is spouse at home of paths**可引用一个**is spouse of links**
- **is grandparent of paths**可引用一个**is parent of links**
- **is child at home of paths**可引用一个**is parent of links**
- **lives at path**可引用一个**makes home with link**
- **lives at path**可引用一个**has home link**
- **teaches at path**可引用一个**teaches link**
- **teaches at path**可引用一个**attends link**

## 2b 可达性规则

_可达性规则是传递闭包:该关系不仅直接成立,也经由同一关系的任意链条成立。
直接断言的边是唯一的真实来源;推断出的边是它们的必然结果。_

- **Is Ancestor of Closure** —— 一个is ancestor of links可经由关系 **is ancestor of** 从另一个is ancestor of links到达
  当第二个可以从第一个出发,沿一条或多条 **is ancestor of** 边到达时
  (从其subject到其object),无论是直接断言还是传递到达。
  - 当一条边直接存在于is ancestor of links中时,它是**断言的**;当没有直接边表述它,
    但它可由断言边的链条推出时,它是**推断的**。
  - 可达对的**跳数距离**是这类链条中最短者的长度
    (直接断言的边为 1)。
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** —— 一个makes home with link可经由关系 **makes home with** 从另一个makes home with link到达
  当第二个可以从第一个出发,沿一条或多条 **makes home with** 边到达时
  (从其subject到其object),无论是直接断言还是传递到达。
  - 当一条边直接存在于makes home with links中时,它是**断言的**;当没有直接边表述它,
    但它可由断言边的链条推出时,它是**推断的**。
  - 可达对的**跳数距离**是这类链条中最短者的长度
    (直接断言的边为 1)。
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 操作性规则

_尚无操作性规则。必填字段和外键会自动蕴含结构性的"必须"规则;要声明语义义务
(必须 / 不得 / 应当),请添加一个 **Constraints** 表,其行指向计算出的布尔字段。
详见工具的 README。_

## 4 定义性规则

_所有语句都表达业务领域中的真理;它们既不是过程,也不是命令。避免使用
"当且仅当",改用"仅当",以免把单向必要条件误当作等价关系。
**⚠︎ 机械** 标记表示某条规则的确定性措辞忠实但生硬——
这是可选改写的信号,不是缺陷。_

| ID | 声明式规则 |
|----|------------------|
| **DR-1 Name** | Individual的“name”按以下优先级确定:<br>1. 当label为空时,取 individual ID;<br>2. 其余情况取 label。 |
| **DR-2 Bandstand Class is in** | individual的“bandstand class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-3 Is Bandstand** | 当以下全部成立:标志“bandstand class is in”已设置且标志“stated bandstand”已设置时,individual被视为“Bandstand”。 |
| **DR-4 Attends As Object Count** | individual的“attends as object count”为 individual的“attends links”中满足“Holds”的数量。 |
| **DR-5 Domain Range is on** | individual的“domain range is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-6 Is School by Domain** | 当以下全部成立:标志“domain range is on”已设置且attends as object count大于0时,individual被视为“School by Domain”。 |
| **DR-7 School Class is in** | individual的“school class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-8 Is School** | 当以下全部成立:标志“school class is in”已设置且以下至少一项成立:标志“stated school”已设置或标志“school by domain”已设置时,individual被视为“School”。 |
| **DR-9 Attends As Subject Count** | individual的“attends as subject count”为 individual的“attends links”中满足“Holds”的数量。 |
| **DR-10 Is Student by Domain** | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:attends as subject count大于0、has grade level有值,或has role有值时,individual被视为“Student by Domain”。 |
| **DR-11 Student Class is in** | individual的“student class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-12 Is Student** | 当以下全部成立:标志“student class is in”已设置且以下至少一项成立:标志“stated student”已设置或标志“student by domain”已设置时,individual被视为“Student”。 |
| **DR-13 Big School Min Size** | individual的“big school min size”——取自所关联的“reasoning”。 |
| **DR-14 Big School Count** | individual的“big school count”为 individual的“attends links”中满足“Holds”且是“Subject is Student”的数量。 |
| **DR-15 Big School Class is in** | individual的“big school class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-16 Is Big School** | 当以下全部成立:标志“big school class is in”已设置且以下全部成立:标志“school”已设置且big school count不小于big school min size时,individual被视为“Big School”。 |
| **DR-17 Big School Student Count** | individual的“big school student count”为 individual的“attends links”中满足“Holds”且是“Object is Big School”的数量。 |
| **DR-18 Big School Student Class is in** | individual的“big school student class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-19 Is Big School Student** | 当以下全部成立:标志“big school student class is in”已设置且big school student count大于0时,individual被视为“Big School Student”。 |
| **DR-20 Subclass is on** | individual的“subclass is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-21 Is Building by Subclass** | 当以下全部成立:标志“subclass is on”已设置且标志“school”已设置时,individual被视为“Building by Subclass”。 |
| **DR-22 Building Class is in** | individual的“building class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-23 Is Building** | 当以下全部成立:标志“building class is in”已设置且以下至少一项成立:标志“stated building”已设置或标志“building by subclass”已设置时,individual被视为“Building”。 |
| **DR-24 Child At Home Class is in** | individual的“child at home class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-25 Is Child At Home Itself** | 当以下全部成立:标志“child at home class is in”已设置且标志“stated child at home”已设置时,individual被视为“Child At Home Itself”。 |
| **DR-26 Is Has No Home Stated by Subclass** | 当以下全部成立:标志“subclass is on”已设置且标志“child at home itself”已设置时,individual被视为“Has No Home Stated by Subclass”。 |
| **DR-27 Has No Home Stated Class is in** | individual的“has no home stated class is in”在所关联的“reasoning”具有“No Home Stated Class is in”时为真。 |
| **DR-28 Is Has No Home Stated Itself** | 当以下全部成立:标志“no home stated class is in”已设置且以下至少一项成立:标志“stated has no home stated”已设置或标志“has no home stated by subclass”已设置时,individual被视为“Has No Home Stated Itself”。 |
| **DR-29 Has Home As Subject Count** | individual的“has home as subject count”为 individual的“has home links”中具有“Home Holds”的数量。 |
| **DR-30 Is Ancestor of As Subject Count** | individual的“is ancestor of as subject count”为 individual的“is ancestor of links”中是“Ancestor of Holds”的数量。 |
| **DR-31 Is Friend of As Subject Count** | individual的“is friend of as subject count”为 individual的“is friend of links”中是“Friend of Holds”的数量。 |
| **DR-32 Is Parent of As Subject Count** | individual的“is parent of as subject count”为 individual的“is parent of links”中是“Parent of Holds”的数量。 |
| **DR-33 Is Sibling of As Subject Count** | individual的“is sibling of as subject count”为 individual的“is sibling of links”中是“Sibling of Holds”的数量。 |
| **DR-34 Is Spouse of As Subject Count** | individual的“is spouse of as subject count”为 individual的“is spouse of links”中是“Spouse of Holds”的数量。 |
| **DR-35 Is Ancestor of As Object Count** | individual的“is ancestor of as object count”为 individual的“is ancestor of links”中是“Ancestor of Holds”的数量。 |
| **DR-36 Is Friend of As Object Count** | individual的“is friend of as object count”为 individual的“is friend of links”中是“Friend of Holds”的数量。 |
| **DR-37 Is Parent of As Object Count** | individual的“is parent of as object count”为 individual的“is parent of links”中是“Parent of Holds”的数量。 |
| **DR-38 Is Person by Domain** | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:has home as subject count大于0、is ancestor of as subject count大于0、is friend of as subject count大于0、is parent of as subject count大于0、is sibling of as subject count大于0、is spouse of as subject count大于0、is ancestor of as object count大于0、is friend of as object count大于0、is parent of as object count大于0、has favorite color有值,或is juggler,接着是空字符串有值时,individual被视为“Person by Domain”。 |
| **DR-39 Is Not a Parent by Subclass** | 当以下全部成立:标志“subclass is on”已设置且标志“child at home itself”已设置时,individual被视为“Not a Parent by Subclass”。 |
| **DR-40 Not a Parent Class is in** | individual的“not a parent class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-41 Is Not a Parent Itself** | 当以下全部成立:标志“not a parent class is in”已设置且标志“not a parent by subclass”已设置时,individual被视为“Not a Parent Itself”。 |
| **DR-42 Is Person by Subclass** | 当以下全部成立:标志“subclass is on”已设置且以下至少一项成立:标志“has no home stated itself”已设置、标志“not a parent itself”已设置,或标志“student”已设置时,individual被视为“Person by Subclass”。 |
| **DR-43 Person Class is in** | individual的“person class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-44 Is Person** | 当以下全部成立:标志“person class is in”已设置且以下至少一项成立:标志“stated person”已设置、标志“person by domain”已设置,或标志“person by subclass”已设置时,individual被视为“Person”。 |
| **DR-45 Has No Home Stated Count** | individual的“has no home stated count”为 individual的“has home links”中具有“Home Holds”的数量。 |
| **DR-46 Is Has No Home Stated by Definition** | 当以下全部成立:标志“person”已设置且has no home stated count为0时,individual被视为“Has No Home Stated by Definition”。 |
| **DR-47 Is Has No Home Stated** | 当以下全部成立:标志“no home stated class is in”已设置且以下至少一项成立:标志“has no home stated itself”已设置或标志“has no home stated by definition”已设置时,individual被视为“Has No Home Stated”。 |
| **DR-48 Not a Parent Count** | individual的“not a parent count”为 individual的“is parent of links”中是“Parent of Holds”的数量。 |
| **DR-49 Is Not a Parent by Definition** | 当以下全部成立:标志“person”已设置且not a parent count为0时,individual被视为“Not a Parent by Definition”。 |
| **DR-50 Is Not a Parent** | 当以下全部成立:标志“not a parent class is in”已设置且以下至少一项成立:标志“not a parent itself”已设置或标志“not a parent by definition”已设置时,individual被视为“Not a Parent”。 |
| **DR-51 Is Child At Home by Definition** | 当以下全部成立:标志“has no home stated”已设置且标志“not a parent”已设置时,individual被视为“Child At Home by Definition”。 |
| **DR-52 Is Child At Home** | 当以下全部成立:标志“child at home class is in”已设置且以下至少一项成立:标志“child at home itself”已设置或标志“child at home by definition”已设置时,individual被视为“Child At Home”。 |
| **DR-53 Empty Building Count** | individual的“empty building count”为 individual的“attends links”中满足“Holds”的数量。 |
| **DR-54 Empty Building Class is in** | individual的“empty building class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-55 Is Empty Building** | 当以下全部成立:标志“empty building class is in”已设置且以下全部成立:标志“building”已设置且empty building count为0时,individual被视为“Empty Building”。 |
| **DR-56 Has Home As Object Count** | individual的“has home as object count”为 individual的“has home links”中具有“Home Holds”的数量。 |
| **DR-57 Lives At As Object Count** | individual的“lives at as object count”为 individual的“lives at links”中满足“At Holds”的数量。 |
| **DR-58 Is House by Domain** | 当以下全部成立:标志“domain range is on”已设置且以下至少一项成立:has home as object count大于0、lives at as object count大于0、house number有值,或on street有值时,individual被视为“House by Domain”。 |
| **DR-59 House Class is in** | individual的“house class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-60 Is House** | 当以下全部成立:标志“house class is in”已设置且以下至少一项成立:标志“stated house”已设置或标志“house by domain”已设置时,individual被视为“House”。 |
| **DR-61 Juggles Class is in** | individual的“juggles class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-62 Is Juggles** | 当以下全部成立:标志“juggles class is in”已设置且以下全部成立:is juggler,接着是空字符串有值且is juggler为真时,individual被视为“Juggles”。 |
| **DR-63 Teacher Class is in** | individual的“teacher class is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-64 Is Teacher** | 当以下全部成立:标志“teacher class is in”已设置且标志“stated teacher”已设置时,individual被视为“Teacher”。 |
| **DR-65 Is Bandstand Concluded** | 当以下全部成立:标志“bandstand”已设置且标志“stated bandstand”未设置时,individual被视为“Bandstand Concluded”。 |
| **DR-66 Is Building Concluded** | 当以下全部成立:标志“building”已设置且标志“stated building”未设置时,individual被视为“Building Concluded”。 |
| **DR-67 Is Child At Home Concluded** | 当以下全部成立:标志“child at home”已设置且标志“stated child at home”未设置时,individual被视为“Child At Home Concluded”。 |
| **DR-68 Is Has No Home Stated Concluded** | 当以下全部成立:标志“has no home stated”已设置且标志“stated has no home stated”未设置时,individual被视为“Has No Home Stated Concluded”。 |
| **DR-69 Is House Concluded** | 当以下全部成立:标志“house”已设置且标志“stated house”未设置时,individual被视为“House Concluded”。 |
| **DR-70 Is Person Concluded** | 当以下全部成立:标志“person”已设置且标志“stated person”未设置时,individual被视为“Person Concluded”。 |
| **DR-71 Is School Concluded** | 当以下全部成立:标志“school”已设置且标志“stated school”未设置时,individual被视为“School Concluded”。 |
| **DR-72 Is Student Concluded** | 当以下全部成立:标志“student”已设置且标志“stated student”未设置时,individual被视为“Student Concluded”。 |
| **DR-73 Is Teacher Concluded** | 当以下全部成立:标志“teacher”已设置且标志“stated teacher”未设置时,individual被视为“Teacher Concluded”。 |
| **DR-74 Disjoint is on** | individual的“disjoint is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-75 Is House and Person** | 当以下全部成立:标志“disjoint is on”已设置、标志“house”已设置,且标志“person”已设置时,individual被视为“House and Person”。 |
| **DR-76 Is Stated Bandstand and in** | 当以下全部成立:标志“stated bandstand”已设置且标志“bandstand class is in”已设置时,individual被视为“Stated Bandstand and in”。 |
| **DR-77 Is Stated Building and in** | 当以下全部成立:标志“stated building”已设置且标志“building class is in”已设置时,individual被视为“Stated Building and in”。 |
| **DR-78 Is Stated Child At Home and in** | 当以下全部成立:标志“stated child at home”已设置且标志“child at home class is in”已设置时,individual被视为“Stated Child At Home and in”。 |
| **DR-79 Is Stated Has No Home Stated and in** | 当以下全部成立:标志“stated has no home stated”已设置且标志“no home stated class is in”已设置时,individual被视为“Stated Has No Home Stated and in”。 |
| **DR-80 Is Stated House and in** | 当以下全部成立:标志“stated house”已设置且标志“house class is in”已设置时,individual被视为“Stated House and in”。 |
| **DR-81 Is Stated Person and in** | 当以下全部成立:标志“stated person”已设置且标志“person class is in”已设置时,individual被视为“Stated Person and in”。 |
| **DR-82 Is Stated School and in** | 当以下全部成立:标志“stated school”已设置且标志“school class is in”已设置时,individual被视为“Stated School and in”。 |
| **DR-83 Is Stated Student and in** | 当以下全部成立:标志“stated student”已设置且标志“student class is in”已设置时,individual被视为“Stated Student and in”。 |
| **DR-84 Is Stated Teacher and in** | 当以下全部成立:标志“stated teacher”已设置且标志“teacher class is in”已设置时,individual被视为“Stated Teacher and in”。 |
| **DR-85 Conclusion Count** | individual的“conclusion count”按 以下条件中成立的数量:标志“bandstand concluded”已设置、标志“big school”已设置、标志“big school student”已设置、标志“building concluded”已设置、标志“child at home concluded”已设置、标志“empty building”已设置、标志“has no home stated concluded”已设置、标志“house concluded”已设置、标志“juggles”已设置、标志“not a parent”已设置、标志“person concluded”已设置、标志“school concluded”已设置、标志“student concluded”已设置,且标志“teacher concluded”已设置 计算。 |
| **DR-86 Contradiction Count** | Individual的“contradiction count”按以下优先级确定:<br>1. 当标志“house and person”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-87 Stated Count** | individual的“stated count”按 以下条件中成立的数量:标志“stated bandstand and in”已设置、标志“stated building and in”已设置、标志“stated child at home and in”已设置、标志“stated has no home stated and in”已设置、标志“stated house and in”已设置、标志“stated person and in”已设置、标志“stated school and in”已设置、标志“stated student and in”已设置、标志“stated teacher and in”已设置、has favorite color有值、has grade level有值、has role有值、house number有值、is juggler,接着是空字符串有值,且on street有值 计算。 |
| **DR-88 Name** | is parent of links的“name”按 subject label,接着是“ is parent of ”,接着是object label 计算。 |
| **DR-89 Is Child of is in** | is parent of links的“is child of is in”在所关联的“reasoning”是“Child of is in”时为真。 |
| **DR-90 Is Parent of is in** | is parent of links的“is parent of is in”在所关联的“reasoning”是“Parent of is in”时为真。 |
| **DR-91 Inverse is on** | is parent of links的“inverse is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-92 Is Child of Holds Reversed** | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时,is parent of links被视为“Child of Holds Reversed”。 |
| **DR-93 Is Parent of Holds** | 当以下至少一项成立:以下全部成立:标志“stated”已设置且标志“parent of is in”已设置或以下全部成立:标志“stated as inverse”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置,且subject不为object时,is parent of links被视为“Parent of Holds”。 |
| **DR-94 Is Ancestor of is in** | is parent of links的“is ancestor of is in”在所关联的“reasoning”是“Ancestor of is in”时为真。 |
| **DR-95 Subproperty is on** | is parent of links的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-96 Is Ancestor of Holds** | 当以下至少一项成立:以下全部成立:标志“stated”已设置、标志“ancestor of is in”已设置、标志“parent of is in”已设置、标志“subproperty is on”已设置,且subject不为object或以下全部成立:标志“stated as inverse”已设置、标志“ancestor of is in”已设置、标志“child of is in”已设置、标志“parent of is in”已设置、标志“inverse is on”已设置、标志“subproperty is on”已设置,且subject不为object时,is parent of links被视为“Ancestor of Holds”。 |
| **DR-97 Is Child of is Concluded Reversed** | 当以下全部成立:标志“child of holds reversed”已设置且标志“stated as inverse”未设置时,is parent of links被视为“Child of is Concluded Reversed”。 |
| **DR-98 Is Parent of is Concluded** | 当以下全部成立:标志“parent of holds”已设置且标志“stated”未设置时,is parent of links被视为“Parent of is Concluded”。 |
| **DR-99 Is Parent of Meets is Spouse of Count** | is parent of links的“is parent of meets is spouse of count”为 与is parent of links相关的“is spouse of links”的数量。 |
| **DR-100 Disjoint is on** | is parent of links的“disjoint is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-101 Is Parent of Clashes is Spouse of** | 当以下全部成立:标志“disjoint is on”已设置、标志“parent of holds”已设置,且is parent of meets is spouse of count大于0时,is parent of links被视为“Parent of Clashes is Spouse of”。 |
| **DR-102 Subject Label** | is parent of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-103 Object Label** | is parent of links的“object label”是所关联的“object”的“name”。 |
| **DR-104 Is Child of is Stated and in** | 当以下全部成立:标志“stated as inverse”已设置且标志“child of is in”已设置时,is parent of links被视为“Child of is Stated and in”。 |
| **DR-105 Is Parent of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“parent of is in”已设置时,is parent of links被视为“Parent of is Stated and in”。 |
| **DR-106 Conclusion Count** | is parent of links的“conclusion count”按 以下条件中成立的数量:标志“child of is concluded reversed”已设置且标志“parent of is concluded”已设置 计算。 |
| **DR-107 Contradiction Count** | Is parent of links的“contradiction count”按以下优先级确定:<br>1. 当标志“parent of clashes is spouse of”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-108 Stated Count** | is parent of links的“stated count”按 以下条件中成立的数量:标志“child of is stated and in”已设置且标志“parent of is stated and in”已设置 计算。 |
| **DR-109 Name** | is friend of links的“name”按 subject label,接着是“ is friend of ”,接着是object label 计算。 |
| **DR-110 Is Friend of is in** | is friend of links的“is friend of is in”在所关联的“reasoning”是“Friend of is in”时为真。 |
| **DR-111 Is Friend of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时,is friend of links被视为“Friend of Stated Here”。 |
| **DR-112 Symmetric is on** | is friend of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-113 Is Friend of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“friend of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is friend of links被视为“Friend of Holds Reversed”。 |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | is friend of links的“is friend of from is friend of links reversed count”为 与is friend of links相关的“is friend of links”的数量。 |
| **DR-115 Is Friend of Holds** | 当以下至少一项成立:标志“friend of stated here”已设置或is friend of from is friend of links reversed count大于0时,is friend of links被视为“Friend of Holds”。 |
| **DR-116 Is Friend of is Concluded** | 当以下全部成立:标志“friend of holds”已设置且标志“stated”未设置时,is friend of links被视为“Friend of is Concluded”。 |
| **DR-117 Subject Label** | is friend of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-118 Object Label** | is friend of links的“object label”是所关联的“object”的“name”。 |
| **DR-119 Is Friend of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“friend of is in”已设置时,is friend of links被视为“Friend of is Stated and in”。 |
| **DR-120 Conclusion Count** | Is friend of links的“conclusion count”按以下优先级确定:<br>1. 当标志“friend of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-121 Stated Count** | Is friend of links的“stated count”按以下优先级确定:<br>1. 当标志“friend of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-122 Name** | has home link的“name”按 subject label,接着是“ has home ”,接着是object label 计算。 |
| **DR-123 Has Home is in** | has home link的“has home is in”在所关联的“reasoning”具有“Home is in”时为真。 |
| **DR-124 Has Home Holds** | 当以下全部成立:标志“stated”已设置且标志“home is in”已设置时,has home link被视为具有“Home Holds”。 |
| **DR-125 Lives At is in** | has home link的“lives at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-126 Subproperty is on** | has home link的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-127 Lives At Holds** | 当以下全部成立:标志“stated”已设置、标志“home is in”已设置、标志“lives at is in”已设置、标志“subproperty is on”已设置,且subject不为object时,has home link被视为满足“At Holds”。 |
| **DR-128 Has Home is Concluded** | 当以下全部成立:标志“home holds”已设置且标志“stated”未设置时,has home link被视为具有“Home is Concluded”。 |
| **DR-129 Subject Label** | has home link的“subject label”是所关联的“subject”的“name”。 |
| **DR-130 Object Label** | has home link的“object label”是所关联的“object”的“name”。 |
| **DR-131 Has Home is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“home is in”已设置时,has home link被视为具有“Home is Stated and in”。 |
| **DR-132 Conclusion Count** | Has home link的“conclusion count”按以下优先级确定:<br>1. 当标志“home is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-133 Stated Count** | Has home link的“stated count”按以下优先级确定:<br>1. 当标志“home is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-134 Name** | is spouse of links的“name”按 subject label,接着是“ is spouse of ”,接着是object label 计算。 |
| **DR-135 Is Spouse of is in** | is spouse of links的“is spouse of is in”在所关联的“reasoning”是“Spouse of is in”时为真。 |
| **DR-136 Is Spouse of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时,is spouse of links被视为“Spouse of Stated Here”。 |
| **DR-137 Symmetric is on** | is spouse of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-138 Is Spouse of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“spouse of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is spouse of links被视为“Spouse of Holds Reversed”。 |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of links的“is spouse of from is spouse of links reversed count”为 与is spouse of links相关的“is spouse of links”的数量。 |
| **DR-140 Is Spouse of Holds** | 当以下至少一项成立:标志“spouse of stated here”已设置或is spouse of from is spouse of links reversed count大于0时,is spouse of links被视为“Spouse of Holds”。 |
| **DR-141 Is Spouse of is Concluded** | 当以下全部成立:标志“spouse of holds”已设置且标志“stated”未设置时,is spouse of links被视为“Spouse of is Concluded”。 |
| **DR-142 Subject Label** | is spouse of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-143 Object Label** | is spouse of links的“object label”是所关联的“object”的“name”。 |
| **DR-144 Is Spouse of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“spouse of is in”已设置时,is spouse of links被视为“Spouse of is Stated and in”。 |
| **DR-145 Conclusion Count** | Is spouse of links的“conclusion count”按以下优先级确定:<br>1. 当标志“spouse of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-146 Stated Count** | Is spouse of links的“stated count”按以下优先级确定:<br>1. 当标志“spouse of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-147 Name** | attends link的“name”按 subject label,接着是“ attends ”,接着是object label 计算。 |
| **DR-148 Attends is in** | attends link的“attends is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-149 Attends Holds** | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时,attends link被视为满足“Holds”。 |
| **DR-150 Subject is Student** | attends link的“subject is student”在所关联的“subject”是“Student”时为真。 |
| **DR-151 Object is Big School** | attends link的“object is big school”在所关联的“object”是“Big School”时为真。 |
| **DR-152 Attends is Concluded** | 当以下全部成立:标志“attends holds”已设置且标志“stated”未设置时,attends link被视为满足“Is Concluded”。 |
| **DR-153 Subject Label** | attends link的“subject label”是所关联的“subject”的“name”。 |
| **DR-154 Object Label** | attends link的“object label”是所关联的“object”的“name”。 |
| **DR-155 Attends is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“attends is in”已设置时,attends link被视为满足“Is Stated and in”。 |
| **DR-156 Conclusion Count** | Attends link的“conclusion count”按以下优先级确定:<br>1. 当标志“attends is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-157 Stated Count** | Attends link的“stated count”按以下优先级确定:<br>1. 当标志“attends is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-158 Name** | is ancestor of links的“name”按 subject label,接着是“ is ancestor of ”,接着是object label 计算。 |
| **DR-159 Is Ancestor of is in** | is ancestor of links的“is ancestor of is in”在所关联的“reasoning”是“Ancestor of is in”时为真。 |
| **DR-160 Is Ancestor of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时,is ancestor of links被视为“Ancestor of Stated Here”。 |
| **DR-161 Is Ancestor of From is Parent of Links Count** | is ancestor of links的“is ancestor of from is parent of links count”为 与is ancestor of links相关的“is parent of links”的数量。 |
| **DR-162 Holds Directly** | 当以下至少一项成立:标志“ancestor of stated here”已设置或is ancestor of from is parent of links count大于0时,is ancestor of links被视为满足“Directly”。 |
| **DR-163 Is Ancestor of Reach Count** | is ancestor of links的“is ancestor of reach count”为 与is ancestor of links相关的“vw is ancestor of links closure where holds directly”的数量。 |
| **DR-164 Transitive is on** | is ancestor of links的“transitive is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-165 Is Ancestor of Holds** | 当以下至少一项成立:标志“holds directly”已设置或以下全部成立:标志“transitive is on”已设置且is ancestor of reach count大于0时,is ancestor of links被视为“Ancestor of Holds”。 |
| **DR-166 Is Ancestor of is Concluded** | 当以下全部成立:标志“ancestor of holds”已设置且标志“stated”未设置时,is ancestor of links被视为“Ancestor of is Concluded”。 |
| **DR-167 Subject Label** | is ancestor of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-168 Object Label** | is ancestor of links的“object label”是所关联的“object”的“name”。 |
| **DR-169 Is Ancestor of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“ancestor of is in”已设置时,is ancestor of links被视为“Ancestor of is Stated and in”。 |
| **DR-170 Conclusion Count** | Is ancestor of links的“conclusion count”按以下优先级确定:<br>1. 当标志“ancestor of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-171 Stated Count** | Is ancestor of links的“stated count”按以下优先级确定:<br>1. 当标志“ancestor of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-172 Name** | is child at home of links的“name”按 subject label,接着是“ is a child at home of ”,接着是object label 计算。 |
| **DR-173 Is Child At Home of is in** | is child at home of links的“is child at home of is in”在所关联的“reasoning”是“Child At Home of is in”时为真。 |
| **DR-174 Is Child At Home of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“child at home of is in”已设置时,is child at home of links被视为“Child At Home of Stated Here”。 |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | is child at home of links的“is child at home of from is child at home of paths count”为 与is child at home of links相关的“is child at home of paths”的数量。 |
| **DR-176 Is Child At Home of Holds** | 当以下至少一项成立:标志“child at home of stated here”已设置或is child at home of from is child at home of paths count大于0时,is child at home of links被视为“Child At Home of Holds”。 |
| **DR-177 Makes Home With is in** | is child at home of links的“makes home with is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-178 Subproperty is on** | is child at home of links的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-179 Makes Home With Holds** | 当以下全部成立:标志“stated”已设置、标志“child at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且subject不为object时,is child at home of links被视为满足“Home With Holds”。 |
| **DR-180 Is Child At Home of is Concluded** | 当以下全部成立:标志“child at home of holds”已设置且标志“stated”未设置时,is child at home of links被视为“Child At Home of is Concluded”。 |
| **DR-181 Subject Label** | is child at home of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-182 Object Label** | is child at home of links的“object label”是所关联的“object”的“name”。 |
| **DR-183 Is Child At Home of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“child at home of is in”已设置时,is child at home of links被视为“Child At Home of is Stated and in”。 |
| **DR-184 Conclusion Count** | Is child at home of links的“conclusion count”按以下优先级确定:<br>1. 当标志“child at home of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-185 Stated Count** | Is child at home of links的“stated count”按以下优先级确定:<br>1. 当标志“child at home of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-186 Name** | is spouse at home of links的“name”按 subject label,接着是“ is a spouse at home of ”,接着是object label 计算。 |
| **DR-187 Is Spouse At Home of is in** | is spouse at home of links的“is spouse at home of is in”在所关联的“reasoning”是“Spouse At Home of is in”时为真。 |
| **DR-188 Is Spouse At Home of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“spouse at home of is in”已设置时,is spouse at home of links被视为“Spouse At Home of Stated Here”。 |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | is spouse at home of links的“is spouse at home of from is spouse at home of paths count”为 与is spouse at home of links相关的“is spouse at home of paths”的数量。 |
| **DR-190 Is Spouse At Home of Holds** | 当以下至少一项成立:标志“spouse at home of stated here”已设置或is spouse at home of from is spouse at home of paths count大于0时,is spouse at home of links被视为“Spouse At Home of Holds”。 |
| **DR-191 Makes Home With is in** | is spouse at home of links的“makes home with is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-192 Subproperty is on** | is spouse at home of links的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-193 Makes Home With Holds** | 当以下全部成立:标志“stated”已设置、标志“spouse at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且subject不为object时,is spouse at home of links被视为满足“Home With Holds”。 |
| **DR-194 Is Spouse At Home of is Concluded** | 当以下全部成立:标志“spouse at home of holds”已设置且标志“stated”未设置时,is spouse at home of links被视为“Spouse At Home of is Concluded”。 |
| **DR-195 Subject Label** | is spouse at home of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-196 Object Label** | is spouse at home of links的“object label”是所关联的“object”的“name”。 |
| **DR-197 Is Spouse At Home of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“spouse at home of is in”已设置时,is spouse at home of links被视为“Spouse At Home of is Stated and in”。 |
| **DR-198 Conclusion Count** | Is spouse at home of links的“conclusion count”按以下优先级确定:<br>1. 当标志“spouse at home of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-199 Stated Count** | Is spouse at home of links的“stated count”按以下优先级确定:<br>1. 当标志“spouse at home of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-200 Name** | lives at link的“name”按 subject label,接着是“ lives at ”,接着是object label 计算。 |
| **DR-201 Lives At is in** | lives at link的“lives at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-202 Lives At Stated Here** | 当以下全部成立:标志“stated”已设置且标志“lives at is in”已设置时,lives at link被视为满足“At Stated Here”。 |
| **DR-203 Lives At From Has Home Links Count** | lives at link的“lives at from has home links count”为 与lives at link相关的“has home links”的数量。 |
| **DR-204 Lives At From Lives At Paths Count** | lives at link的“lives at from lives at paths count”为 与lives at link相关的“lives at paths”的数量。 |
| **DR-205 Lives At Holds** | 当以下至少一项成立:标志“lives at stated here”已设置、lives at from has home links count大于0,或lives at from lives at paths count大于0时,lives at link被视为满足“At Holds”。 |
| **DR-206 Lives At is Concluded** | 当以下全部成立:标志“lives at holds”已设置且标志“stated”未设置时,lives at link被视为满足“At is Concluded”。 |
| **DR-207 Subject Label** | lives at link的“subject label”是所关联的“subject”的“name”。 |
| **DR-208 Object Label** | lives at link的“object label”是所关联的“object”的“name”。 |
| **DR-209 Lives At is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“lives at is in”已设置时,lives at link被视为满足“At is Stated and in”。 |
| **DR-210 Conclusion Count** | Lives at link的“conclusion count”按以下优先级确定:<br>1. 当标志“lives at is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-211 Stated Count** | Lives at link的“stated count”按以下优先级确定:<br>1. 当标志“lives at is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-212 Name** | is grandparent of links的“name”按 subject label,接着是“ is grandparent of ”,接着是object label 计算。 |
| **DR-213 Is Grandparent of is in** | is grandparent of links的“is grandparent of is in”在所关联的“reasoning”是“Grandparent of is in”时为真。 |
| **DR-214 Is Grandparent of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时,is grandparent of links被视为“Grandparent of Stated Here”。 |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of links的“is grandparent of from is grandparent of paths count”为 与is grandparent of links相关的“is grandparent of paths”的数量。 |
| **DR-216 Is Grandparent of Holds** | 当以下至少一项成立:标志“grandparent of stated here”已设置或is grandparent of from is grandparent of paths count大于0时,is grandparent of links被视为“Grandparent of Holds”。 |
| **DR-217 Is Grandparent of is Concluded** | 当以下全部成立:标志“grandparent of holds”已设置且标志“stated”未设置时,is grandparent of links被视为“Grandparent of is Concluded”。 |
| **DR-218 Subject Label** | is grandparent of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-219 Object Label** | is grandparent of links的“object label”是所关联的“object”的“name”。 |
| **DR-220 Is Grandparent of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“grandparent of is in”已设置时,is grandparent of links被视为“Grandparent of is Stated and in”。 |
| **DR-221 Conclusion Count** | Is grandparent of links的“conclusion count”按以下优先级确定:<br>1. 当标志“grandparent of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-222 Stated Count** | Is grandparent of links的“stated count”按以下优先级确定:<br>1. 当标志“grandparent of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-223 Name** | is sibling of links的“name”按 subject label,接着是“ is sibling of ”,接着是object label 计算。 |
| **DR-224 Is Sibling of is in** | is sibling of links的“is sibling of is in”在所关联的“reasoning”是“Sibling of is in”时为真。 |
| **DR-225 Is Sibling of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时,is sibling of links被视为“Sibling of Stated Here”。 |
| **DR-226 Symmetric is on** | is sibling of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-227 Is Sibling of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“sibling of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is sibling of links被视为“Sibling of Holds Reversed”。 |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of links的“is sibling of from is sibling of links reversed count”为 与is sibling of links相关的“is sibling of links”的数量。 |
| **DR-229 Is Sibling of Holds** | 当以下至少一项成立:标志“sibling of stated here”已设置或is sibling of from is sibling of links reversed count大于0时,is sibling of links被视为“Sibling of Holds”。 |
| **DR-230 Is Sibling of is Concluded** | 当以下全部成立:标志“sibling of holds”已设置且标志“stated”未设置时,is sibling of links被视为“Sibling of is Concluded”。 |
| **DR-231 Subject Label** | is sibling of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-232 Object Label** | is sibling of links的“object label”是所关联的“object”的“name”。 |
| **DR-233 Is Sibling of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“sibling of is in”已设置时,is sibling of links被视为“Sibling of is Stated and in”。 |
| **DR-234 Conclusion Count** | Is sibling of links的“conclusion count”按以下优先级确定:<br>1. 当标志“sibling of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-235 Stated Count** | Is sibling of links的“stated count”按以下优先级确定:<br>1. 当标志“sibling of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-236 Name** | teaches at link的“name”按 subject label,接着是“ teaches at ”,接着是object label 计算。 |
| **DR-237 Teaches At is in** | teaches at link的“teaches at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-238 Teaches At Stated Here** | 当以下全部成立:标志“stated”已设置且标志“teaches at is in”已设置时,teaches at link被视为满足“At Stated Here”。 |
| **DR-239 Teaches At From Teaches At Paths Count** | teaches at link的“teaches at from teaches at paths count”为 与teaches at link相关的“teaches at paths”的数量。 |
| **DR-240 Teaches At Holds** | 当以下至少一项成立:标志“teaches at stated here”已设置或teaches at from teaches at paths count大于0时,teaches at link被视为满足“At Holds”。 |
| **DR-241 Teaches At is Concluded** | 当以下全部成立:标志“teaches at holds”已设置且标志“stated”未设置时,teaches at link被视为满足“At is Concluded”。 |
| **DR-242 Subject Label** | teaches at link的“subject label”是所关联的“subject”的“name”。 |
| **DR-243 Object Label** | teaches at link的“object label”是所关联的“object”的“name”。 |
| **DR-244 Teaches At is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“teaches at is in”已设置时,teaches at link被视为满足“At is Stated and in”。 |
| **DR-245 Conclusion Count** | Teaches at link的“conclusion count”按以下优先级确定:<br>1. 当标志“teaches at is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-246 Stated Count** | Teaches at link的“stated count”按以下优先级确定:<br>1. 当标志“teaches at is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-247 Name** | is classmate of links的“name”按 subject label,接着是“ is classmate of ”,接着是object label 计算。 |
| **DR-248 Is Classmate of is in** | is classmate of links的“is classmate of is in”在所关联的“reasoning”是“Classmate of is in”时为真。 |
| **DR-249 Is Classmate of Stated Here** | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时,is classmate of links被视为“Classmate of Stated Here”。 |
| **DR-250 Symmetric is on** | is classmate of links的“symmetric is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-251 Is Classmate of Holds Reversed** | 当以下全部成立:标志“stated”已设置、标志“classmate of is in”已设置、标志“symmetric is on”已设置,且subject不为object时,is classmate of links被视为“Classmate of Holds Reversed”。 |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of links的“is classmate of from is classmate of links reversed count”为 与is classmate of links相关的“is classmate of links”的数量。 |
| **DR-253 Is Classmate of Holds** | 当以下至少一项成立:标志“classmate of stated here”已设置或is classmate of from is classmate of links reversed count大于0时,is classmate of links被视为“Classmate of Holds”。 |
| **DR-254 Is Classmate of is Concluded** | 当以下全部成立:标志“classmate of holds”已设置且标志“stated”未设置时,is classmate of links被视为“Classmate of is Concluded”。 |
| **DR-255 Subject Label** | is classmate of links的“subject label”是所关联的“subject”的“name”。 |
| **DR-256 Object Label** | is classmate of links的“object label”是所关联的“object”的“name”。 |
| **DR-257 Is Classmate of is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“classmate of is in”已设置时,is classmate of links被视为“Classmate of is Stated and in”。 |
| **DR-258 Conclusion Count** | Is classmate of links的“conclusion count”按以下优先级确定:<br>1. 当标志“classmate of is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-259 Stated Count** | Is classmate of links的“stated count”按以下优先级确定:<br>1. 当标志“classmate of is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-260 Name** | makes home with link的“name”按 subject label,接着是“ makes their home with ”,接着是object label 计算。 |
| **DR-261 Makes Home With is in** | makes home with link的“makes home with is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-262 Makes Home With Stated Here** | 当以下全部成立:标志“stated”已设置且标志“makes home with is in”已设置时,makes home with link被视为满足“Home With Stated Here”。 |
| **DR-263 Makes Home With From is Child At Home of Links Count** | makes home with link的“makes home with from is child at home of links count”为 与makes home with link相关的“is child at home of links”的数量。 |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | makes home with link的“makes home with from is child at home of paths count”为 与makes home with link相关的“is child at home of paths”的数量。 |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | makes home with link的“makes home with from is spouse at home of links count”为 与makes home with link相关的“is spouse at home of links”的数量。 |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | makes home with link的“makes home with from is spouse at home of paths count”为 与makes home with link相关的“is spouse at home of paths”的数量。 |
| **DR-267 Holds Directly** | 当以下至少一项成立:标志“makes home with stated here”已设置、makes home with from is child at home of links count大于0、makes home with from is child at home of paths count大于0、makes home with from is spouse at home of links count大于0,或makes home with from is spouse at home of paths count大于0时,makes home with link被视为满足“Directly”。 |
| **DR-268 Makes Home With Reach Count** | makes home with link的“makes home with reach count”为 与makes home with link相关的“vw makes home with links closure where holds directly”的数量。 |
| **DR-269 Transitive is on** | makes home with link的“transitive is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-270 Makes Home With Holds** | 当以下至少一项成立:标志“holds directly”已设置或以下全部成立:标志“transitive is on”已设置且makes home with reach count大于0时,makes home with link被视为满足“Home With Holds”。 |
| **DR-271 Makes Home With is Concluded** | 当以下全部成立:标志“makes home with holds”已设置且标志“stated”未设置时,makes home with link被视为满足“Home With is Concluded”。 |
| **DR-272 Subject Label** | makes home with link的“subject label”是所关联的“subject”的“name”。 |
| **DR-273 Object Label** | makes home with link的“object label”是所关联的“object”的“name”。 |
| **DR-274 Makes Home With is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“makes home with is in”已设置时,makes home with link被视为满足“Home With is Stated and in”。 |
| **DR-275 Conclusion Count** | Makes home with link的“conclusion count”按以下优先级确定:<br>1. 当标志“makes home with is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-276 Stated Count** | Makes home with link的“stated count”按以下优先级确定:<br>1. 当标志“makes home with is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-277 Name** | plays at link的“name”按 subject label,接着是“ plays at ”,接着是object label 计算。 |
| **DR-278 Plays At is in** | plays at link的“plays at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-279 Plays At Holds** | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时,plays at link被视为满足“At Holds”。 |
| **DR-280 Plays At is Concluded** | 当以下全部成立:标志“plays at holds”已设置且标志“stated”未设置时,plays at link被视为满足“At is Concluded”。 |
| **DR-281 Subject Label** | plays at link的“subject label”是所关联的“subject”的“name”。 |
| **DR-282 Object Label** | plays at link的“object label”是所关联的“object”的“name”。 |
| **DR-283 Plays At is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“plays at is in”已设置时,plays at link被视为满足“At is Stated and in”。 |
| **DR-284 Conclusion Count** | Plays at link的“conclusion count”按以下优先级确定:<br>1. 当标志“plays at is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-285 Stated Count** | Plays at link的“stated count”按以下优先级确定:<br>1. 当标志“plays at is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-286 Name** | teaches link的“name”按 subject label,接着是“ teaches ”,接着是object label 计算。 |
| **DR-287 Teaches is in** | teaches link的“teaches is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-288 Teaches Holds** | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时,teaches link被视为满足“Holds”。 |
| **DR-289 Teaches is Concluded** | 当以下全部成立:标志“teaches holds”已设置且标志“stated”未设置时,teaches link被视为满足“Is Concluded”。 |
| **DR-290 Subject Label** | teaches link的“subject label”是所关联的“subject”的“name”。 |
| **DR-291 Object Label** | teaches link的“object label”是所关联的“object”的“name”。 |
| **DR-292 Teaches is Stated and in** | 当以下全部成立:标志“stated”已设置且标志“teaches is in”已设置时,teaches link被视为满足“Is Stated and in”。 |
| **DR-293 Conclusion Count** | Teaches link的“conclusion count”按以下优先级确定:<br>1. 当标志“teaches is concluded”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-294 Stated Count** | Teaches link的“stated count”按以下优先级确定:<br>1. 当标志“teaches is stated and in”已设置时,取 1;<br>2. 其余情况取 0。 |
| **DR-295 World Now** | reasoning的“world now”按 当clock instant有值时为 当以下全部成立:标志“clock is running”已设置且clock set at有值时为 clock instant之后从clock set at到当前日期和时间的秒数乘clock speed四舍五入到0位小数秒,其余情况为 clock instant,其余情况为 无值 计算。 ⚠︎ 机械 <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | reasoning的“attends links conclusion count”为 与reasoning相关的所有“attends links”的“conclusion count”的总和。 |
| **DR-297 Attends Links Stated Count** | reasoning的“attends links stated count”为 与reasoning相关的所有“attends links”的“stated count”的总和。 |
| **DR-298 Has Home Links Conclusion Count** | reasoning的“has home links conclusion count”为 与reasoning相关的所有“has home links”的“conclusion count”的总和。 |
| **DR-299 Has Home Links Stated Count** | reasoning的“has home links stated count”为 与reasoning相关的所有“has home links”的“stated count”的总和。 |
| **DR-300 Individuals Conclusion Count** | reasoning的“individuals conclusion count”为 与reasoning相关的所有“individuals”的“conclusion count”的总和。 |
| **DR-301 Individuals Contradiction Count** | reasoning的“individuals contradiction count”为 与reasoning相关的所有“individuals”的“contradiction count”的总和。 |
| **DR-302 Individuals Stated Count** | reasoning的“individuals stated count”为 与reasoning相关的所有“individuals”的“stated count”的总和。 |
| **DR-303 Is Ancestor of Links Conclusion Count** | reasoning的“is ancestor of links conclusion count”为 与reasoning相关的所有“is ancestor of links”的“conclusion count”的总和。 |
| **DR-304 Is Ancestor of Links Stated Count** | reasoning的“is ancestor of links stated count”为 与reasoning相关的所有“is ancestor of links”的“stated count”的总和。 |
| **DR-305 Is Child At Home of Links Conclusion Count** | reasoning的“is child at home of links conclusion count”为 与reasoning相关的所有“is child at home of links”的“conclusion count”的总和。 |
| **DR-306 Is Child At Home of Links Stated Count** | reasoning的“is child at home of links stated count”为 与reasoning相关的所有“is child at home of links”的“stated count”的总和。 |
| **DR-307 Is Classmate of Links Conclusion Count** | reasoning的“is classmate of links conclusion count”为 与reasoning相关的所有“is classmate of links”的“conclusion count”的总和。 |
| **DR-308 Is Classmate of Links Stated Count** | reasoning的“is classmate of links stated count”为 与reasoning相关的所有“is classmate of links”的“stated count”的总和。 |
| **DR-309 Is Friend of Links Conclusion Count** | reasoning的“is friend of links conclusion count”为 与reasoning相关的所有“is friend of links”的“conclusion count”的总和。 |
| **DR-310 Is Friend of Links Stated Count** | reasoning的“is friend of links stated count”为 与reasoning相关的所有“is friend of links”的“stated count”的总和。 |
| **DR-311 Is Grandparent of Links Conclusion Count** | reasoning的“is grandparent of links conclusion count”为 与reasoning相关的所有“is grandparent of links”的“conclusion count”的总和。 |
| **DR-312 Is Grandparent of Links Stated Count** | reasoning的“is grandparent of links stated count”为 与reasoning相关的所有“is grandparent of links”的“stated count”的总和。 |
| **DR-313 Is Parent of Links Conclusion Count** | reasoning的“is parent of links conclusion count”为 与reasoning相关的所有“is parent of links”的“conclusion count”的总和。 |
| **DR-314 Is Parent of Links Contradiction Count** | reasoning的“is parent of links contradiction count”为 与reasoning相关的所有“is parent of links”的“contradiction count”的总和。 |
| **DR-315 Is Parent of Links Stated Count** | reasoning的“is parent of links stated count”为 与reasoning相关的所有“is parent of links”的“stated count”的总和。 |
| **DR-316 Is Sibling of Links Conclusion Count** | reasoning的“is sibling of links conclusion count”为 与reasoning相关的所有“is sibling of links”的“conclusion count”的总和。 |
| **DR-317 Is Sibling of Links Stated Count** | reasoning的“is sibling of links stated count”为 与reasoning相关的所有“is sibling of links”的“stated count”的总和。 |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | reasoning的“is spouse at home of links conclusion count”为 与reasoning相关的所有“is spouse at home of links”的“conclusion count”的总和。 |
| **DR-319 Is Spouse At Home of Links Stated Count** | reasoning的“is spouse at home of links stated count”为 与reasoning相关的所有“is spouse at home of links”的“stated count”的总和。 |
| **DR-320 Is Spouse of Links Conclusion Count** | reasoning的“is spouse of links conclusion count”为 与reasoning相关的所有“is spouse of links”的“conclusion count”的总和。 |
| **DR-321 Is Spouse of Links Stated Count** | reasoning的“is spouse of links stated count”为 与reasoning相关的所有“is spouse of links”的“stated count”的总和。 |
| **DR-322 Lives At Links Conclusion Count** | reasoning的“lives at links conclusion count”为 与reasoning相关的所有“lives at links”的“conclusion count”的总和。 |
| **DR-323 Lives At Links Stated Count** | reasoning的“lives at links stated count”为 与reasoning相关的所有“lives at links”的“stated count”的总和。 |
| **DR-324 Makes Home With Links Conclusion Count** | reasoning的“makes home with links conclusion count”为 与reasoning相关的所有“makes home with links”的“conclusion count”的总和。 |
| **DR-325 Makes Home With Links Stated Count** | reasoning的“makes home with links stated count”为 与reasoning相关的所有“makes home with links”的“stated count”的总和。 |
| **DR-326 Plays At Links Conclusion Count** | reasoning的“plays at links conclusion count”为 与reasoning相关的所有“plays at links”的“conclusion count”的总和。 |
| **DR-327 Plays At Links Stated Count** | reasoning的“plays at links stated count”为 与reasoning相关的所有“plays at links”的“stated count”的总和。 |
| **DR-328 Teaches At Links Conclusion Count** | reasoning的“teaches at links conclusion count”为 与reasoning相关的所有“teaches at links”的“conclusion count”的总和。 |
| **DR-329 Teaches At Links Stated Count** | reasoning的“teaches at links stated count”为 与reasoning相关的所有“teaches at links”的“stated count”的总和。 |
| **DR-330 Teaches Links Conclusion Count** | reasoning的“teaches links conclusion count”为 与reasoning相关的所有“teaches links”的“conclusion count”的总和。 |
| **DR-331 Teaches Links Stated Count** | reasoning的“teaches links stated count”为 与reasoning相关的所有“teaches links”的“stated count”的总和。 |
| **DR-332 Bandstand Member Count** | reasoning的“bandstand member count”为 reasoning的“individuals”中是“Bandstand”的数量。 |
| **DR-333 Big School Member Count** | reasoning的“big school member count”为 reasoning的“individuals”中是“Big School”的数量。 |
| **DR-334 Big School Student Member Count** | reasoning的“big school student member count”为 reasoning的“individuals”中是“Big School Student”的数量。 |
| **DR-335 Building Member Count** | reasoning的“building member count”为 reasoning的“individuals”中是“Building”的数量。 |
| **DR-336 Child At Home Member Count** | reasoning的“child at home member count”为 reasoning的“individuals”中是“Child At Home”的数量。 |
| **DR-337 Empty Building Member Count** | reasoning的“empty building member count”为 reasoning的“individuals”中是“Empty Building”的数量。 |
| **DR-338 Has No Home Stated Member Count** | reasoning的“has no home stated member count”为 reasoning的“individuals”中是“Has No Home Stated”的数量。 |
| **DR-339 House Member Count** | reasoning的“house member count”为 reasoning的“individuals”中是“House”的数量。 |
| **DR-340 Juggles Member Count** | reasoning的“juggles member count”为 reasoning的“individuals”中是“Juggles”的数量。 |
| **DR-341 Not a Parent Member Count** | reasoning的“not a parent member count”为 reasoning的“individuals”中是“Not a Parent”的数量。 |
| **DR-342 Person Member Count** | reasoning的“person member count”为 reasoning的“individuals”中是“Person”的数量。 |
| **DR-343 School Member Count** | reasoning的“school member count”为 reasoning的“individuals”中是“School”的数量。 |
| **DR-344 Student Member Count** | reasoning的“student member count”为 reasoning的“individuals”中是“Student”的数量。 |
| **DR-345 Teacher Member Count** | reasoning的“teacher member count”为 reasoning的“individuals”中是“Teacher”的数量。 |
| **DR-346 Count of Stated Facts** | reasoning的“count of stated facts”按 attends links stated count加has home links stated count加individuals stated count加is ancestor of links stated count加is child at home of links stated count加is classmate of links stated count加is friend of links stated count加is grandparent of links stated count加is parent of links stated count加is sibling of links stated count加is spouse at home of links stated count加is spouse of links stated count加lives at links stated count加makes home with links stated count加plays at links stated count加teaches at links stated count加teaches links stated count 计算。 |
| **DR-347 Count of Conclusions** | reasoning的“count of conclusions”按 attends links conclusion count加has home links conclusion count加individuals conclusion count加is ancestor of links conclusion count加is child at home of links conclusion count加is classmate of links conclusion count加is friend of links conclusion count加is grandparent of links conclusion count加is parent of links conclusion count加is sibling of links conclusion count加is spouse at home of links conclusion count加is spouse of links conclusion count加lives at links conclusion count加makes home with links conclusion count加plays at links conclusion count加teaches at links conclusion count加teaches links conclusion count 计算。 |
| **DR-348 Count of Contradictions** | reasoning的“count of contradictions”按 individuals contradiction count加is parent of links contradiction count 计算。 |
| **DR-349 Count of Violations** | reasoning的“count of violations”按 0 计算。 |
| **DR-350 Is Consistent** | 当以下全部成立:count of contradictions为0且count of violations为0时,reasoning被视为“Consistent”。 |
| **DR-351 Name** | is spouse at home of paths的“name”按 path start label,接着是“ is a spouse at home of ”,接着是path end label 计算。 |
| **DR-352 Path Start** | is spouse at home of paths的“path start”是所关联的“upper”的“subject”。 |
| **DR-353 Path End** | is spouse at home of paths的“path end”是所关联的“upper”的“object”。 |
| **DR-354 Upper Holds** | is spouse at home of paths的“upper holds”在所关联的“upper”是“Spouse of Holds”时为真。 |
| **DR-355 Meets** | 当path start不为path end时,is spouse at home of paths被视为满足“”。 |
| **DR-356 Chain is on** | is spouse at home of paths的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-357 Start is Has No Home Stated** | is spouse at home of paths的“start is has no home stated”在所关联的“path start”是“Has No Home Stated”时为真。 |
| **DR-358 Holds** | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“start is has no home stated”已设置时,is spouse at home of paths被视为满足“”。 |
| **DR-359 Is Spouse At Home of is in** | is spouse at home of paths的“is spouse at home of is in”在所关联的“reasoning”是“Spouse At Home of is in”时为真。 |
| **DR-360 Is Spouse At Home of Holds** | 当以下全部成立:标志“holds”已设置且标志“spouse at home of is in”已设置时,is spouse at home of paths被视为“Spouse At Home of Holds”。 |
| **DR-361 Makes Home With is in** | is spouse at home of paths的“makes home with is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-362 Subproperty is on** | is spouse at home of paths的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-363 Makes Home With Holds** | 当以下全部成立:标志“holds”已设置、标志“spouse at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且path start不为path end时,is spouse at home of paths被视为满足“Home With Holds”。 |
| **DR-364 Path Start Label** | is spouse at home of paths的“path start label”是所关联的“upper”的“subject label”。 |
| **DR-365 Path End Label** | is spouse at home of paths的“path end label”是所关联的“upper”的“object label”。 |
| **DR-366 Name** | is grandparent of paths的“name”按 path start label,接着是“ is grandparent of ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 |
| **DR-367 Path Start** | is grandparent of paths的“path start”是所关联的“upper”的“subject”。 |
| **DR-368 Middle** | is grandparent of paths的“middle”是所关联的“upper”的“object”。 |
| **DR-369 Lower Start** | is grandparent of paths的“lower start”是所关联的“lower”的“subject”。 |
| **DR-370 Path End** | is grandparent of paths的“path end”是所关联的“lower”的“object”。 |
| **DR-371 Upper Holds** | is grandparent of paths的“upper holds”在所关联的“upper”是“Parent of Holds”时为真。 |
| **DR-372 Lower Holds** | is grandparent of paths的“lower holds”在所关联的“lower”是“Parent of Holds”时为真。 |
| **DR-373 Meets** | 当以下全部成立:middle为lower start且path start不为path end时,is grandparent of paths被视为满足“”。 |
| **DR-374 Chain is on** | is grandparent of paths的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-375 Holds** | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时,is grandparent of paths被视为满足“”。 |
| **DR-376 Is Grandparent of is in** | is grandparent of paths的“is grandparent of is in”在所关联的“reasoning”是“Grandparent of is in”时为真。 |
| **DR-377 Is Grandparent of Holds** | 当以下全部成立:标志“holds”已设置且标志“grandparent of is in”已设置时,is grandparent of paths被视为“Grandparent of Holds”。 |
| **DR-378 Path Start Label** | is grandparent of paths的“path start label”是所关联的“upper”的“subject label”。 |
| **DR-379 Middle Label** | is grandparent of paths的“middle label”是所关联的“upper”的“object label”。 |
| **DR-380 Path End Label** | is grandparent of paths的“path end label”是所关联的“lower”的“object label”。 |
| **DR-381 Name** | is child at home of paths的“name”按 path start label,接着是“ is a child at home of ”,接着是path end label 计算。 |
| **DR-382 Path Start** | is child at home of paths的“path start”是所关联的“upper”的“object”。 |
| **DR-383 Path End** | is child at home of paths的“path end”是所关联的“upper”的“subject”。 |
| **DR-384 Upper Holds** | is child at home of paths的“upper holds”在所关联的“upper”是“Child of Holds Reversed”时为真。 |
| **DR-385 Meets** | 当path start不为path end时,is child at home of paths被视为满足“”。 |
| **DR-386 Chain is on** | is child at home of paths的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-387 Start is Child At Home** | is child at home of paths的“start is child at home”在所关联的“path start”是“Child At Home”时为真。 |
| **DR-388 Holds** | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“start is child at home”已设置时,is child at home of paths被视为满足“”。 |
| **DR-389 Is Child At Home of is in** | is child at home of paths的“is child at home of is in”在所关联的“reasoning”是“Child At Home of is in”时为真。 |
| **DR-390 Is Child At Home of Holds** | 当以下全部成立:标志“holds”已设置且标志“child at home of is in”已设置时,is child at home of paths被视为“Child At Home of Holds”。 |
| **DR-391 Makes Home With is in** | is child at home of paths的“makes home with is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-392 Subproperty is on** | is child at home of paths的“subproperty is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-393 Makes Home With Holds** | 当以下全部成立:标志“holds”已设置、标志“child at home of is in”已设置、标志“makes home with is in”已设置、标志“subproperty is on”已设置,且path start不为path end时,is child at home of paths被视为满足“Home With Holds”。 |
| **DR-394 Path Start Label** | is child at home of paths的“path start label”是所关联的“upper”的“object label”。 |
| **DR-395 Path End Label** | is child at home of paths的“path end label”是所关联的“upper”的“subject label”。 |
| **DR-396 Name** | lives at path的“name”按 path start label,接着是“ lives at ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 |
| **DR-397 Path Start** | lives at path的“path start”是所关联的“upper”的“subject”。 |
| **DR-398 Middle** | lives at path的“middle”是所关联的“upper”的“object”。 |
| **DR-399 Lower Start** | lives at path的“lower start”是所关联的“lower”的“subject”。 |
| **DR-400 Path End** | lives at path的“path end”是所关联的“lower”的“object”。 |
| **DR-401 Upper Holds** | lives at path的“upper holds”在所关联的“upper”是“Makes Home With Holds”时为真。 |
| **DR-402 Lower Holds** | lives at path的“lower holds”在所关联的“lower”具有“Home Holds”时为真。 |
| **DR-403 Meets** | 当以下全部成立:middle为lower start且path start不为path end时,lives at path被视为满足“”。 |
| **DR-404 Chain is on** | lives at path的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-405 Holds** | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时,lives at path被视为满足“”。 |
| **DR-406 Lives At is in** | lives at path的“lives at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-407 Lives At Holds** | 当以下全部成立:标志“holds”已设置且标志“lives at is in”已设置时,lives at path被视为满足“At Holds”。 |
| **DR-408 Path Start Label** | lives at path的“path start label”是所关联的“upper”的“subject label”。 |
| **DR-409 Middle Label** | lives at path的“middle label”是所关联的“upper”的“object label”。 |
| **DR-410 Path End Label** | lives at path的“path end label”是所关联的“lower”的“object label”。 |
| **DR-411 Name** | teaches at path的“name”按 path start label,接着是“ teaches at ”,接着是path end label,接着是“ through ”,接着是middle label 计算。 |
| **DR-412 Path Start** | teaches at path的“path start”是所关联的“upper”的“subject”。 |
| **DR-413 Middle** | teaches at path的“middle”是所关联的“upper”的“object”。 |
| **DR-414 Lower Start** | teaches at path的“lower start”是所关联的“lower”的“subject”。 |
| **DR-415 Path End** | teaches at path的“path end”是所关联的“lower”的“object”。 |
| **DR-416 Upper Holds** | teaches at path的“upper holds”在所关联的“upper”是“Teaches Holds”时为真。 |
| **DR-417 Lower Holds** | teaches at path的“lower holds”在所关联的“lower”是“Attends Holds”时为真。 |
| **DR-418 Meets** | 当以下全部成立:middle为lower start且path start不为path end时,teaches at path被视为满足“”。 |
| **DR-419 Chain is on** | teaches at path的“chain is on”在所关联的“reasoning”是“On”时为真。 |
| **DR-420 Holds** | 当以下全部成立:标志“meets”已设置、标志“chain is on”已设置、标志“upper holds”已设置,且标志“lower holds”已设置时,teaches at path被视为满足“”。 |
| **DR-421 Teaches At is in** | teaches at path的“teaches at is in”在所关联的“reasoning”是“In”时为真。 |
| **DR-422 Teaches At Holds** | 当以下全部成立:标志“holds”已设置且标志“teaches at is in”已设置时,teaches at path被视为满足“At Holds”。 |
| **DR-423 Path Start Label** | teaches at path的“path start label”是所关联的“upper”的“subject label”。 |
| **DR-424 Middle Label** | teaches at path的“middle label”是所关联的“upper”的“object label”。 |
| **DR-425 Path End Label** | teaches at path的“path end label”是所关联的“lower”的“object label”。 |

## 5 到模式的可追溯性

_表达式列是规则在 文档 记法中的定义——
与规则手册存储的逻辑相同,只是为业务读者书写。_

| 模式元素 | 类别 | 表达式 |
|----------------|------|------------|
| **Individuals.Name** | 公式 | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | 查找 | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | 公式 | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | 汇总 | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | 查找 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | 公式 | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | 查找 | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | 公式 | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | 汇总 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | 公式 | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | 查找 | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | 公式 | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | 查找 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | 汇总 | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | 查找 | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | 公式 | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | 汇总 | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | 查找 | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | 公式 | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | 查找 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | 公式 | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | 查找 | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | 公式 | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | 查找 | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | 公式 | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | 公式 | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | 查找 | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | 公式 | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | 汇总 | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | 汇总 | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | 汇总 | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | 汇总 | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | 汇总 | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | 汇总 | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | 汇总 | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | 汇总 | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | 汇总 | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | 公式 | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | 公式 | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | 查找 | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | 公式 | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | 公式 | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | 查找 | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | 公式 | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | 汇总 | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | 公式 | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | 公式 | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | 汇总 | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | 公式 | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | 公式 | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | 公式 | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | 公式 | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | 汇总 | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | 查找 | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | 公式 | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | 汇总 | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | 汇总 | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | 公式 | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | 查找 | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | 公式 | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | 查找 | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | 公式 | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | 查找 | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | 公式 | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | 公式 | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | 公式 | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | 公式 | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | 公式 | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | 公式 | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | 公式 | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | 公式 | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | 公式 | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | 公式 | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | 查找 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | 公式 | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | 公式 | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | 公式 | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | 公式 | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | 公式 | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | 公式 | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | 公式 | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | 公式 | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | 公式 | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | 公式 | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | 公式 | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | 公式 | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | 公式 | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | 查找 | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | 查找 | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | 查找 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | 公式 | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | 公式 | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | 查找 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | 公式 | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | 公式 | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | 公式 | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | 汇总 | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | 查找 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | 公式 | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | 公式 | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | 公式 | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | 公式 | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | 公式 | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | 公式 | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | 查找 | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | 公式 | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | 公式 | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | 汇总 | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | 公式 | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | 公式 | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | 公式 | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | 公式 | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | 公式 | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | 公式 | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | 查找 | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | 公式 | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | 查找 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | 公式 | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | 公式 | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | 公式 | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | 公式 | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | 公式 | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | 查找 | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | 公式 | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | 公式 | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | 汇总 | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | 公式 | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | 公式 | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | 公式 | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | 公式 | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | 公式 | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | 公式 | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | 查找 | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | 公式 | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | 查找 | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | 查找 | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | 公式 | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | 公式 | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | 公式 | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | 公式 | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | 查找 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | 公式 | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | 汇总 | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | 公式 | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | 汇总 | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | 查找 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | 公式 | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | 公式 | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | 公式 | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | 公式 | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | 公式 | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | 查找 | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | 公式 | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | 汇总 | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | 公式 | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | 查找 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | 公式 | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | 公式 | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | 公式 | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | 公式 | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | 公式 | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | 查找 | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | 公式 | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | 汇总 | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | 公式 | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | 查找 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | 公式 | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | 公式 | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | 公式 | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | 公式 | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | 公式 | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | 公式 | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | 查找 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | 公式 | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | 汇总 | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | 汇总 | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | 公式 | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | 公式 | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | 公式 | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | 公式 | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | 公式 | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | 查找 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | 公式 | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | 汇总 | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | 公式 | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | 公式 | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | 公式 | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | 公式 | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | 公式 | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | 查找 | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | 公式 | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | 公式 | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | 汇总 | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | 公式 | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | 公式 | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | 公式 | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | 公式 | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | 公式 | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | 公式 | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | 查找 | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | 公式 | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | 汇总 | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | 公式 | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | 公式 | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | 公式 | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | 公式 | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | 公式 | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | 公式 | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | 查找 | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | 公式 | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | 查找 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | 公式 | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | 汇总 | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | 公式 | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | 公式 | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | 公式 | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | 公式 | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | 公式 | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | 公式 | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | 查找 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | 公式 | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | 汇总 | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | 汇总 | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | 汇总 | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | 汇总 | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | 公式 | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | 汇总 | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | 查找 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | 公式 | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | 公式 | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | 公式 | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | 公式 | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | 公式 | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | 公式 | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | 查找 | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | 公式 | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | 公式 | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | 公式 | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | 公式 | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | 公式 | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | 公式 | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | 查找 | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | 公式 | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | 公式 | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | 查找 | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | 查找 | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | 公式 | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | 公式 | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | 公式 | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | 公式 | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | 汇总 | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | 汇总 | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | 汇总 | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | 汇总 | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | 汇总 | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | 汇总 | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | 汇总 | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | 汇总 | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | 汇总 | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | 汇总 | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | 汇总 | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | 汇总 | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | 汇总 | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | 汇总 | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | 汇总 | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | 汇总 | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | 汇总 | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | 汇总 | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | 汇总 | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | 汇总 | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | 汇总 | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | 汇总 | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | 汇总 | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | 汇总 | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | 汇总 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 汇总 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | 汇总 | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | 汇总 | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | 汇总 | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | 汇总 | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 汇总 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 汇总 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | 汇总 | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | 汇总 | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | 汇总 | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | 汇总 | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | 汇总 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 公式 | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 公式 | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 公式 | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 公式 | `0` |
| **Reasoning.IsConsistent** | 公式 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | 公式 | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | 查找 | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | 查找 | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | 查找 | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | 公式 | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | 查找 | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | 公式 | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | 查找 | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | 公式 | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | 查找 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | 公式 | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | 查找 | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | 查找 | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | 公式 | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | 查找 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | 查找 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | 查找 | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | 查找 | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | 查找 | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | 查找 | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | 公式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | 公式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | 查找 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | 公式 | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | 查找 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | 查找 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | 查找 | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | 公式 | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | 查找 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | 查找 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | 查找 | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | 公式 | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | 查找 | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | 公式 | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | 查找 | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | 公式 | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | 查找 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | 查找 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | 公式 | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | 查找 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | 查找 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | 公式 | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | 查找 | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | 查找 | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | 查找 | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | 查找 | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | 查找 | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | 查找 | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | 公式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | 公式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | 查找 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | 公式 | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | 查找 | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | 查找 | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | 查找 | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | 公式 | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | 查找 | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | 查找 | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | 查找 | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | 查找 | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | 查找 | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | 查找 | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | 公式 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | 查找 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | 公式 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | 查找 | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | 公式 | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | 查找 | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | 查找 | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | 查找 | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®**——由 **Ronald G. Ross** 创立、遵循 **SBVR** 约定的声明式业务规则表示法——即将推出。在此之前，本页显示常规文档。 [www.RonRoss.info](https://www.RonRoss.info)
