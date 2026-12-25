# 📘 Effortless Open Worlds, with a rulebook underneath — 문서

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> 룰북에서 생성한 선언적 비즈니스 규칙입니다. 아래의 모든 문장은 비즈니스 영역에서
> 성립하는 사실을 서술하며, 절차나 명령이 아닙니다. 룰북의 수식이 단일 진실 공급원이고,
> 이 문서는 그 수식을 평이한 문장으로 풀어 쓴 것입니다.

## 1 비즈니스 용어

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | 우선순위에 따라 결정됩니다: ‘label’ 값이 비어 있는 경우에는 ‘individual ID’; 그 밖의 경우에는 ‘label’. | _The individual's label, or its id when it has none._ |
| Label | 정의된 속성입니다. | _Its rdfs:label._ |
| Is Stated Bandstand | 정의된 속성입니다. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | 정의된 속성입니다. | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | 정의된 속성입니다. | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | 정의된 속성입니다. | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | 정의된 속성입니다. | _Stated to be a House (rdf:type)._ |
| Is Stated Person | 정의된 속성입니다. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | 정의된 속성입니다. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | 정의된 속성입니다. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | 정의된 속성입니다. | _Stated to be a Teacher (rdf:type)._ |
| See Also | 정의된 속성입니다. | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | 정의된 속성입니다. | _hasFavoriteColor._ |
| Has Grade Level | 정의된 속성입니다. | _hasGradeLevel._ |
| Has Role | 정의된 속성입니다. | _hasRole._ |
| House Number | 정의된 속성입니다. | _houseNumber._ |
| Is Juggler | 정의된 속성입니다. | _isJuggler._ |
| On Street | 정의된 속성입니다. | _onStreet._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | 다음 모두에 해당하는 경우(‘bandstand class is in’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 ‘attends as object count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class School is part of the ontology._ |
| Is School | 다음 모두에 해당하는 경우(‘school class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 또는 ‘school by domain’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘attends as subject count’ 값이 0보다 큰 경우, ‘has grade level’ 값이 있는 경우 또는 ‘has role’ 값이 있는 경우))에 참입니다. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class Student is part of the ontology._ |
| Is Student | 다음 모두에 해당하는 경우(‘student class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 또는 ‘student by domain’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | 연결된 ‘reasoning’ 레코드에서 가져온 값입니다. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘subject is student’에 해당하는 것의 개수. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | 다음 모두에 해당하는 경우(‘big school class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘big school count’ 값이 ‘big school min size’ 이상인 경우))에 참입니다. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘object is big school’에 해당하는 것의 개수. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | 다음 모두에 해당하는 경우(‘big school student class is in’ 플래그가 설정된 경우 및 ‘big school student count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘school’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class Building is part of the ontology._ |
| Is Building | 다음 모두에 해당하는 경우(‘building class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 또는 ‘building by subclass’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | 다음 모두에 해당하는 경우(‘child at home class is in’ 플래그가 설정된 경우 및 ‘stated child at home’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘child at home itself’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | 연결된 ‘reasoning’ 레코드가 ‘no home stated class is in’ 항목이 있는 경우에 참입니다. | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | 다음 모두에 해당하는 경우(‘no home stated class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated has no home stated’ 플래그가 설정된 경우 또는 ‘has no home stated by subclass’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘has home links’ 레코드 중 ‘home holds’ 항목이 있는 것의 개수. | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘is ancestor of links’ 레코드 중 ‘ancestor of holds’에 해당하는 것의 개수. | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘is friend of links’ 레코드 중 ‘friend of holds’에 해당하는 것의 개수. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘parent of holds’에 해당하는 것의 개수. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘is sibling of links’ 레코드 중 ‘sibling of holds’에 해당하는 것의 개수. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | 해당 ‘individual’ 레코드에 연결된 ‘is spouse of links’ 레코드 중 ‘spouse of holds’에 해당하는 것의 개수. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘is ancestor of links’ 레코드 중 ‘ancestor of holds’에 해당하는 것의 개수. | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘is friend of links’ 레코드 중 ‘friend of holds’에 해당하는 것의 개수. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘parent of holds’에 해당하는 것의 개수. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has home as subject count’ 값이 0보다 큰 경우, ‘is ancestor of as subject count’ 값이 0보다 큰 경우, ‘is friend of as subject count’ 값이 0보다 큰 경우, ‘is parent of as subject count’ 값이 0보다 큰 경우, ‘is sibling of as subject count’ 값이 0보다 큰 경우, ‘is spouse of as subject count’ 값이 0보다 큰 경우, ‘is ancestor of as object count’ 값이 0보다 큰 경우, ‘is friend of as object count’ 값이 0보다 큰 경우, ‘is parent of as object count’ 값이 0보다 큰 경우, ‘has favorite color’ 값이 있는 경우 또는 ‘is juggler’, 이어서 빈 문자열 값이 있는 경우))에 참입니다. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘child at home itself’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | 다음 모두에 해당하는 경우(‘not a parent class is in’ 플래그가 설정된 경우 및 ‘not a parent by subclass’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has no home stated itself’ 플래그가 설정된 경우, ‘not a parent itself’ 플래그가 설정된 경우 또는 ‘student’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class Person is part of the ontology._ |
| Is Person | 다음 모두에 해당하는 경우(‘person class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated person’ 플래그가 설정된 경우, ‘person by domain’ 플래그가 설정된 경우 또는 ‘person by subclass’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | 해당 ‘individual’ 레코드에 연결된 ‘has home links’ 레코드 중 ‘home holds’ 항목이 있는 것의 개수. | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘has no home stated count’ 값이 0인 경우)에 참입니다. | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | 다음 모두에 해당하는 경우(‘no home stated class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has no home stated itself’ 플래그가 설정된 경우 또는 ‘has no home stated by definition’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | 해당 ‘individual’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘parent of holds’에 해당하는 것의 개수. | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘not a parent count’ 값이 0인 경우)에 참입니다. | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | 다음 모두에 해당하는 경우(‘not a parent class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘not a parent itself’ 플래그가 설정된 경우 또는 ‘not a parent by definition’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | 다음 모두에 해당하는 경우(‘has no home stated’ 플래그가 설정된 경우 및 ‘not a parent’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | 다음 모두에 해당하는 경우(‘child at home class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘child at home itself’ 플래그가 설정된 경우 또는 ‘child at home by definition’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | 다음 모두에 해당하는 경우(‘empty building class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘empty building count’ 값이 0인 경우))에 참입니다. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘has home links’ 레코드 중 ‘home holds’ 항목이 있는 것의 개수. | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘lives at links’ 레코드 중 ‘lives at holds’ 조건에 해당하는 것의 개수. | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has home as object count’ 값이 0보다 큰 경우, ‘lives at as object count’ 값이 0보다 큰 경우, ‘house number’ 값이 있는 경우 또는 ‘on street’ 값이 있는 경우))에 참입니다. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class House is part of the ontology._ |
| Is House | 다음 모두에 해당하는 경우(‘house class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated house’ 플래그가 설정된 경우 또는 ‘house by domain’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | 다음 모두에 해당하는 경우(‘juggles class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘is juggler’, 이어서 빈 문자열 값이 있는 경우 및 ‘is juggler’ 값이 참인 경우))에 참입니다. | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | 다음 모두에 해당하는 경우(‘teacher class is in’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | 다음 모두에 해당하는 경우(‘bandstand’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘stated building’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | 다음 모두에 해당하는 경우(‘child at home’ 플래그가 설정된 경우 및 ‘stated child at home’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | 다음 모두에 해당하는 경우(‘has no home stated’ 플래그가 설정된 경우 및 ‘stated has no home stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | 다음 모두에 해당하는 경우(‘house’ 플래그가 설정된 경우 및 ‘stated house’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘stated person’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘stated school’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | 다음 모두에 해당하는 경우(‘student’ 플래그가 설정된 경우 및 ‘stated student’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | 다음 모두에 해당하는 경우(‘teacher’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘house’ 플래그가 설정된 경우 및 ‘person’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | 다음 모두에 해당하는 경우(‘stated bandstand’ 플래그가 설정된 경우 및 ‘bandstand class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | 다음 모두에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 및 ‘building class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | 다음 모두에 해당하는 경우(‘stated child at home’ 플래그가 설정된 경우 및 ‘child at home class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | 다음 모두에 해당하는 경우(‘stated has no home stated’ 플래그가 설정된 경우 및 ‘no home stated class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | 다음 모두에 해당하는 경우(‘stated house’ 플래그가 설정된 경우 및 ‘house class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | 다음 모두에 해당하는 경우(‘stated person’ 플래그가 설정된 경우 및 ‘person class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | 다음 모두에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 및 ‘school class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | 다음 모두에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 및 ‘student class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | 다음 모두에 해당하는 경우(‘stated teacher’ 플래그가 설정된 경우 및 ‘teacher class is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘bandstand concluded’ 플래그가 설정된 경우, ‘big school’ 플래그가 설정된 경우, ‘big school student’ 플래그가 설정된 경우, ‘building concluded’ 플래그가 설정된 경우, ‘child at home concluded’ 플래그가 설정된 경우, ‘empty building’ 플래그가 설정된 경우, ‘has no home stated concluded’ 플래그가 설정된 경우, ‘house concluded’ 플래그가 설정된 경우, ‘juggles’ 플래그가 설정된 경우, ‘not a parent’ 플래그가 설정된 경우, ‘person concluded’ 플래그가 설정된 경우, ‘school concluded’ 플래그가 설정된 경우, ‘student concluded’ 플래그가 설정된 경우 및 ‘teacher concluded’ 플래그가 설정된 경우). | _How many conclusions are counted on this row._ |
| Contradiction Count | 우선순위에 따라 결정됩니다: ‘house and person’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many contradictions this row shows._ |
| Stated Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘stated bandstand and in’ 플래그가 설정된 경우, ‘stated building and in’ 플래그가 설정된 경우, ‘stated child at home and in’ 플래그가 설정된 경우, ‘stated has no home stated and in’ 플래그가 설정된 경우, ‘stated house and in’ 플래그가 설정된 경우, ‘stated person and in’ 플래그가 설정된 경우, ‘stated school and in’ 플래그가 설정된 경우, ‘stated student and in’ 플래그가 설정된 경우, ‘stated teacher and in’ 플래그가 설정된 경우, ‘has favorite color’ 값이 있는 경우, ‘has grade level’ 값이 있는 경우, ‘has role’ 값이 있는 경우, ‘house number’ 값이 있는 경우, ‘is juggler’, 이어서 빈 문자열 값이 있는 경우 및 ‘on street’ 값이 있는 경우). | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is parent of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Is Stated As Inverse | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | 연결된 ‘reasoning’ 레코드가 ‘child of is in’에 해당하는 경우에 참입니다. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | 연결된 ‘reasoning’ 레코드가 ‘parent of is in’에 해당하는 경우에 참입니다. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우))에 참입니다. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우))에 참입니다. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우))에 참입니다. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | 다음 모두에 해당하는 경우(‘child of holds reversed’ 플래그가 설정된 경우 및 ‘stated as inverse’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | 다음 모두에 해당하는 경우(‘parent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | 해당 ‘is parent of links’ 레코드에 연결된 ‘is spouse of links’ 레코드의 개수. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘parent of holds’ 플래그가 설정된 경우 및 ‘is parent of meets is spouse of count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is concluded reversed’ 플래그가 설정된 경우 및 ‘parent of is concluded’ 플래그가 설정된 경우). | _How many conclusions are counted on this row._ |
| Contradiction Count | 우선순위에 따라 결정됩니다: ‘parent of clashes is spouse of’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many contradictions this row shows._ |
| Stated Count | 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is stated and in’ 플래그가 설정된 경우 및 ‘parent of is stated and in’ 플래그가 설정된 경우). | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is friend of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | 연결된 ‘reasoning’ 레코드가 ‘friend of is in’에 해당하는 경우에 참입니다. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘friend of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | 해당 ‘is friend of links’ 레코드에 연결된 ‘is friend of links’ 레코드의 개수. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | 다음 중 하나 이상에 해당하는 경우(‘friend of stated here’ 플래그가 설정된 경우 또는 ‘is friend of from is friend of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | 다음 모두에 해당하는 경우(‘friend of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘friend of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘friend of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ has home ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | 연결된 ‘reasoning’ 레코드가 ‘home is in’ 항목이 있는 경우에 참입니다. | _Whether hasHome is part of the ontology._ |
| Has Home Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘home is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | 다음 모두에 해당하는 경우(‘home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘home is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘home is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is spouse of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | 연결된 ‘reasoning’ 레코드가 ‘spouse of is in’에 해당하는 경우에 참입니다. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | 해당 ‘is spouse of links’ 레코드에 연결된 ‘is spouse of links’ 레코드의 개수. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | 다음 중 하나 이상에 해당하는 경우(‘spouse of stated here’ 플래그가 설정된 경우 또는 ‘is spouse of from is spouse of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | 다음 모두에 해당하는 경우(‘spouse of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘spouse of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘spouse of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ attends ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether attends is part of the ontology._ |
| Attends Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | 연결된 ‘subject’ 레코드가 ‘student’에 해당하는 경우에 참입니다. | _Whether the individual at Subject is a Student._ |
| Object is Big School | 연결된 ‘object’ 레코드가 ‘big school’에 해당하는 경우에 참입니다. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | 다음 모두에 해당하는 경우(‘attends holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Attends is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘attends is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘attends is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is ancestor of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | 해당 ‘is ancestor of links’ 레코드에 연결된 ‘is parent of links’ 레코드의 개수. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | 다음 중 하나 이상에 해당하는 경우(‘ancestor of stated here’ 플래그가 설정된 경우 또는 ‘is ancestor of from is parent of links count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | 정의된 속성입니다. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | 해당 ‘is ancestor of links’ 레코드에 연결된 ‘vw is ancestor of links closure where holds directly’ 레코드의 개수. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘is ancestor of reach count’ 값이 0보다 큰 경우))에 참입니다. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | 다음 모두에 해당하는 경우(‘ancestor of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘ancestor of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘ancestor of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is a child at home of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | 연결된 ‘reasoning’ 레코드가 ‘child at home of is in’에 해당하는 경우에 참입니다. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘child at home of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | 해당 ‘is child at home of links’ 레코드에 연결된 ‘is child at home of paths’ 레코드의 개수. | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | 다음 중 하나 이상에 해당하는 경우(‘child at home of stated here’ 플래그가 설정된 경우 또는 ‘is child at home of from is child at home of paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | 다음 모두에 해당하는 경우(‘child at home of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘child at home of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘child at home of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘child at home of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is a spouse at home of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | 연결된 ‘reasoning’ 레코드가 ‘spouse at home of is in’에 해당하는 경우에 참입니다. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse at home of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | 해당 ‘is spouse at home of links’ 레코드에 연결된 ‘is spouse at home of paths’ 레코드의 개수. | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | 다음 중 하나 이상에 해당하는 경우(‘spouse at home of stated here’ 플래그가 설정된 경우 또는 ‘is spouse at home of from is spouse at home of paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | 다음 모두에 해당하는 경우(‘spouse at home of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse at home of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘spouse at home of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘spouse at home of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | 해당 ‘lives at link’ 레코드에 연결된 ‘has home links’ 레코드의 개수. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | 해당 ‘lives at link’ 레코드에 연결된 ‘lives at paths’ 레코드의 개수. | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | 다음 중 하나 이상에 해당하는 경우(‘lives at stated here’ 플래그가 설정된 경우, ‘lives at from has home links count’ 값이 0보다 큰 경우 또는 ‘lives at from lives at paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | 다음 모두에 해당하는 경우(‘lives at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘lives at is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘lives at is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is grandparent of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | 해당 ‘is grandparent of links’ 레코드에 연결된 ‘is grandparent of paths’ 레코드의 개수. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | 다음 중 하나 이상에 해당하는 경우(‘grandparent of stated here’ 플래그가 설정된 경우 또는 ‘is grandparent of from is grandparent of paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | 다음 모두에 해당하는 경우(‘grandparent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘grandparent of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘grandparent of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is sibling of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | 연결된 ‘reasoning’ 레코드가 ‘sibling of is in’에 해당하는 경우에 참입니다. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘sibling of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | 해당 ‘is sibling of links’ 레코드에 연결된 ‘is sibling of links’ 레코드의 개수. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | 다음 중 하나 이상에 해당하는 경우(‘sibling of stated here’ 플래그가 설정된 경우 또는 ‘is sibling of from is sibling of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | 다음 모두에 해당하는 경우(‘sibling of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘sibling of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘sibling of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches at ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | 해당 ‘teaches at link’ 레코드에 연결된 ‘teaches at paths’ 레코드의 개수. | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | 다음 중 하나 이상에 해당하는 경우(‘teaches at stated here’ 플래그가 설정된 경우 또는 ‘teaches at from teaches at paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | 다음 모두에 해당하는 경우(‘teaches at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘teaches at is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘teaches at is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is classmate of ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | 연결된 ‘reasoning’ 레코드가 ‘classmate of is in’에 해당하는 경우에 참입니다. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘classmate of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | 해당 ‘is classmate of links’ 레코드에 연결된 ‘is classmate of links’ 레코드의 개수. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | 다음 중 하나 이상에 해당하는 경우(‘classmate of stated here’ 플래그가 설정된 경우 또는 ‘is classmate of from is classmate of links reversed count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | 다음 모두에 해당하는 경우(‘classmate of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘classmate of is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘classmate of is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ makes their home with ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘makes home with is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | 해당 ‘makes home with link’ 레코드에 연결된 ‘is child at home of links’ 레코드의 개수. | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | 해당 ‘makes home with link’ 레코드에 연결된 ‘is child at home of paths’ 레코드의 개수. | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | 해당 ‘makes home with link’ 레코드에 연결된 ‘is spouse at home of links’ 레코드의 개수. | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | 해당 ‘makes home with link’ 레코드에 연결된 ‘is spouse at home of paths’ 레코드의 개수. | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | 다음 중 하나 이상에 해당하는 경우(‘makes home with stated here’ 플래그가 설정된 경우, ‘makes home with from is child at home of links count’ 값이 0보다 큰 경우, ‘makes home with from is child at home of paths count’ 값이 0보다 큰 경우, ‘makes home with from is spouse at home of links count’ 값이 0보다 큰 경우 또는 ‘makes home with from is spouse at home of paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | 정의된 속성입니다. | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | 해당 ‘makes home with link’ 레코드에 연결된 ‘vw makes home with links closure where holds directly’ 레코드의 개수. | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘makes home with reach count’ 값이 0보다 큰 경우))에 참입니다. | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | 다음 모두에 해당하는 경우(‘makes home with holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘makes home with is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘makes home with is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘makes home with is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ plays at ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | 다음 모두에 해당하는 경우(‘plays at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘plays at is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘plays at is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether teaches is part of the ontology._ |
| Teaches Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | 다음 모두에 해당하는 경우(‘teaches holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘teaches is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘teaches is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Table** | ‘ERB table’ 레코드는 ‘table name’ 값으로 식별됩니다. | — |
| Table Name | 정의된 속성입니다. | — |
| Ontology Role | 정의된 속성입니다. | — |
| Ontology Label | 정의된 속성입니다. | — |
| Rdfs Label | 정의된 속성입니다. | — |
| Subject Field | 정의된 속성입니다. | — |
| Object Field | 정의된 속성입니다. | — |
| Value Field | 정의된 속성입니다. | — |
| Stated Field | 정의된 속성입니다. | — |
| Inverse Label | 정의된 속성입니다. | — |
| Inverse Rdfs Label | 정의된 속성입니다. | — |
| Inverse Stated Field | 정의된 속성입니다. | — |
| Is Symmetric | 정의된 속성입니다. | — |
| Is Transitive | 정의된 속성입니다. | — |
| Is Functional | 정의된 속성입니다. | — |
| Is Irreflexive | 정의된 속성입니다. | — |
| Is Asymmetric | 정의된 속성입니다. | — |
| Sub Property of | 정의된 속성입니다. | — |
| Disjoint With | 정의된 속성입니다. | — |
| Chain of | 정의된 속성입니다. | — |
| Chain From | 정의된 속성입니다. | — |
| Domain Class | 정의된 속성입니다. | — |
| Range Class | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Field** | ‘ERB field’ 레코드는 ‘ERB table’ 값으로 식별됩니다. | — |
| ERB Table | 정의된 속성입니다. | — |
| Field Name | 정의된 속성입니다. | — |
| Ontology Role | 정의된 속성입니다. | — |
| Ontology Label | 정의된 속성입니다. | — |
| Type of | 정의된 속성입니다. | — |
| Rdfs Label | 정의된 속성입니다. | — |
| Disjoint Classes | 정의된 속성입니다. | — |
| Rows are Distinct | 정의된 속성입니다. | — |
| Is Functional | 정의된 속성입니다. | — |
| Is Symmetric | 정의된 속성입니다. | — |
| Is Transitive | 정의된 속성입니다. | — |
| Is Irreflexive | 정의된 속성입니다. | — |
| Is Asymmetric | 정의된 속성입니다. | — |
| Sub Property of | 정의된 속성입니다. | — |
| Disjoint With | 정의된 속성입니다. | — |
| Domain Class | 정의된 속성입니다. | — |
| Range Class | 정의된 속성입니다. | — |
| Intersection of | 정의된 속성입니다. | — |
| On Property | 정의된 속성입니다. | — |
| On Inverse | 정의된 속성입니다. | — |
| Has Value | 정의된 속성입니다. | — |
| Some Values From | 정의된 속성입니다. | — |
| Min Count | 정의된 속성입니다. | — |
| On Class | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | 정의된 속성입니다. | — |
| Predicate | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Object is Literal | 정의된 속성입니다. | — |
| Datatype | 정의된 속성입니다. | — |
| Turtle | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Vocabulary** | ‘vocabulary’ 레코드는 ‘label’ 값으로 식별됩니다. | — |
| Label | 정의된 속성입니다. | — |
| Namespace | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Vocabulary Link** | ‘vocabulary link’ 레코드는 ‘thing’ 값으로 식별됩니다. | — |
| Thing | 정의된 속성입니다. | — |
| Property | 정의된 속성입니다. | — |
| Relation | 정의된 속성입니다. | — |
| Vocabulary | 정의된 속성입니다. | — |
| Local Name | 정의된 속성입니다. | — |
| Outside Label | 정의된 속성입니다. | — |

<details open>
<summary>예시 데이터</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | 정의된 속성입니다. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | 정의된 속성입니다. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | 정의된 속성입니다. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | 정의된 속성입니다. | _Property chain: a property follows from one link then another._ |
| Transitive is on | 정의된 속성입니다. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | 정의된 속성입니다. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | 정의된 속성입니다. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | 정의된 속성입니다. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | 정의된 속성입니다. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | 정의된 속성입니다. | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | 정의된 속성입니다. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | 정의된 속성입니다. | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | 정의된 속성입니다. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 정의된 속성입니다. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 정의된 속성입니다. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 정의된 속성입니다. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 정의된 속성입니다. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 정의된 속성입니다. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | 정의된 속성입니다. | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 정의된 속성입니다. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | 정의된 속성입니다. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | 정의된 속성입니다. | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 정의된 속성입니다. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | 정의된 속성입니다. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | 정의된 속성입니다. | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | 정의된 속성입니다. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | 정의된 속성입니다. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | 정의된 속성입니다. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | 정의된 속성입니다. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | 정의된 속성입니다. | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | 정의된 속성입니다. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | 정의된 속성입니다. | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | 정의된 속성입니다. | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | 정의된 속성입니다. | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | 정의된 속성입니다. | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | 정의된 속성입니다. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | 정의된 속성입니다. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | 정의된 속성입니다. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | 정의된 속성입니다. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | 정의된 속성입니다. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | 정의된 속성입니다. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | 정의된 속성입니다. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | 정의된 속성입니다. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | 다음과 같이 계산됩니다: ‘clock instant’ 값이 있는 경우에는 다음 모두에 해당하는 경우(‘clock is running’ 플래그가 설정된 경우 및 ‘clock set at’ 값이 있는 경우)에는 ‘clock instant’에서 ‘clock set at’부터 현재 날짜 및 시각까지의 기간(초 단위) 곱하기 ‘clock speed’의 소수점 이하 0자리 반올림 결과초 후, 그 밖의 경우에는 ‘clock instant’, 그 밖의 경우에는 값 없음. ⚠︎ 기계적 표현 <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | 정의된 속성입니다. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘has home links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘has home links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘contradiction count’. | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is child at home of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is child at home of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘contradiction count’. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse at home of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse at home of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘makes home with links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘makes home with links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘bandstand’에 해당하는 것의 개수. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘big school’에 해당하는 것의 개수. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘big school student’에 해당하는 것의 개수. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘building’에 해당하는 것의 개수. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘child at home’에 해당하는 것의 개수. | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘empty building’에 해당하는 것의 개수. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘has no home stated’에 해당하는 것의 개수. | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘house’에 해당하는 것의 개수. | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘juggles’에 해당하는 것의 개수. | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘not a parent’에 해당하는 것의 개수. | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘person’에 해당하는 것의 개수. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘school’에 해당하는 것의 개수. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘student’에 해당하는 것의 개수. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘teacher’에 해당하는 것의 개수. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | 다음과 같이 계산됩니다: ‘attends links stated count’ 더하기 ‘has home links stated count’ 더하기 ‘individuals stated count’ 더하기 ‘is ancestor of links stated count’ 더하기 ‘is child at home of links stated count’ 더하기 ‘is classmate of links stated count’ 더하기 ‘is friend of links stated count’ 더하기 ‘is grandparent of links stated count’ 더하기 ‘is parent of links stated count’ 더하기 ‘is sibling of links stated count’ 더하기 ‘is spouse at home of links stated count’ 더하기 ‘is spouse of links stated count’ 더하기 ‘lives at links stated count’ 더하기 ‘makes home with links stated count’ 더하기 ‘plays at links stated count’ 더하기 ‘teaches at links stated count’ 더하기 ‘teaches links stated count’. | _How many facts are stated._ |
| Count of Conclusions | 다음과 같이 계산됩니다: ‘attends links conclusion count’ 더하기 ‘has home links conclusion count’ 더하기 ‘individuals conclusion count’ 더하기 ‘is ancestor of links conclusion count’ 더하기 ‘is child at home of links conclusion count’ 더하기 ‘is classmate of links conclusion count’ 더하기 ‘is friend of links conclusion count’ 더하기 ‘is grandparent of links conclusion count’ 더하기 ‘is parent of links conclusion count’ 더하기 ‘is sibling of links conclusion count’ 더하기 ‘is spouse at home of links conclusion count’ 더하기 ‘is spouse of links conclusion count’ 더하기 ‘lives at links conclusion count’ 더하기 ‘makes home with links conclusion count’ 더하기 ‘plays at links conclusion count’ 더하기 ‘teaches at links conclusion count’ 더하기 ‘teaches links conclusion count’. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | 다음과 같이 계산됩니다: ‘individuals contradiction count’ 더하기 ‘is parent of links contradiction count’. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 다음과 같이 계산됩니다: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 다음 모두에 해당하는 경우(‘count of contradictions’ 값이 0인 경우 및 ‘count of violations’ 값이 0인 경우)에 참입니다. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>예시 데이터</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:51:00+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is a spouse at home of ”, 이어서 ‘path end label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes isSpouseOf true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘spouse of holds’에 해당하는 경우에 참입니다. | _Whether the isSpouseOf fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | ‘path start’ 값이 ‘path end’ 이외의 값인 경우에 참입니다. | _Whether the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | 연결된 ‘path start’ 레코드가 ‘has no home stated’에 해당하는 경우에 참입니다. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘start is has no home stated’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | 연결된 ‘reasoning’ 레코드가 ‘spouse at home of is in’에 해당하는 경우에 참입니다. | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘spouse at home of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘spouse at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path begins at._ |
| Path End Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is grandparent of ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes isParentOf true._ |
| Lower | 정의된 속성입니다. | _The row that makes isParentOf true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the isParentOf fact ends._ |
| Lower Start | 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. | _Where the isParentOf fact begins._ |
| Path End | 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. | _Whether the isParentOf fact holds._ |
| Lower Holds | 연결된 ‘lower’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. | _Whether the isParentOf fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path begins at._ |
| Middle Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path passes through._ |
| Path End Label | 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is a child at home of ”, 이어서 ‘path end label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes isChildOf true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘child of holds reversed’에 해당하는 경우에 참입니다. | _Whether the isChildOf fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | ‘path start’ 값이 ‘path end’ 이외의 값인 경우에 참입니다. | _Whether the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | 연결된 ‘path start’ 레코드가 ‘child at home’에 해당하는 경우에 참입니다. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘start is child at home’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | 연결된 ‘reasoning’ 레코드가 ‘child at home of is in’에 해당하는 경우에 참입니다. | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘child at home of is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘child at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path begins at._ |
| Path End Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ lives at ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes makesHomeWith true._ |
| Lower | 정의된 속성입니다. | _The row that makes hasHome true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the makesHomeWith fact ends._ |
| Lower Start | 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. | _Where the hasHome fact begins._ |
| Path End | 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘makes home with holds’에 해당하는 경우에 참입니다. | _Whether the makesHomeWith fact holds._ |
| Lower Holds | 연결된 ‘lower’ 레코드가 ‘home holds’ 항목이 있는 경우에 참입니다. | _Whether the hasHome fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path begins at._ |
| Middle Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path passes through._ |
| Path End Label | 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ teaches at ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes teaches true._ |
| Lower | 정의된 속성입니다. | _The row that makes attends true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path begins: who the teaches fact is said of._ |
| Middle | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the teaches fact ends._ |
| Lower Start | 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. | _Where the attends fact begins._ |
| Path End | 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the attends fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘teaches holds’에 해당하는 경우에 참입니다. | _Whether the teaches fact holds._ |
| Lower Holds | 연결된 ‘lower’ 레코드가 ‘attends holds’에 해당하는 경우에 참입니다. | _Whether the attends fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path begins at._ |
| Middle Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path passes through._ |
| Path End Label | 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | 정의된 속성입니다. | _link (a property's fact) or class (a membership)._ |
| Term | 정의된 속성입니다. | _The property or the class._ |
| Words | 정의된 속성입니다. | _The term in words: its label where the ontology gives one._ |
| Table Name | 정의된 속성입니다. | _The table whose rows are its facts: one row for each._ |
| Subject Field | 정의된 속성입니다. | _The field holding who the fact is said of._ |
| Object Field | 정의된 속성입니다. | _The field holding what it links to; none for a class._ |
| Holds Field | 정의된 속성입니다. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | 정의된 속성입니다. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | 정의된 속성입니다. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | 정의된 속성입니다. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>예시 데이터</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | 정의된 속성입니다. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | 정의된 속성입니다. | _The property, the two properties or the two classes the check is about._ |
| Table Name | 정의된 속성입니다. | _The table whose rows can fail it._ |
| Subject Field | 정의된 속성입니다. | _The field holding the first individual._ |
| Object Field | 정의된 속성입니다. | _The field holding the second; none for classes._ |
| Flag Field | 정의된 속성입니다. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>예시 데이터</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | 정의된 속성입니다. | _What it says._ |
| Why | 정의된 속성입니다. | _Why no formula reads it._ |

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | 정의된 속성입니다. | _The class in words._ |
| Intersection of | 정의된 속성입니다. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | 정의된 속성입니다. | _The property the definition asks about._ |
| On Inverse | 정의된 속성입니다. | _TRUE when the property is read backwards._ |
| Has Value | 정의된 속성입니다. | _The value, or the individual, the property must have._ |
| Some Values From | 정의된 속성입니다. | _The class at least one of the property's values must be of._ |
| Min Count | 정의된 속성입니다. | _The least number of the property's values._ |
| Min Count From | 정의된 속성입니다. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | 정의된 속성입니다. | _The class the counted values must be of._ |
| Max Count | 정의된 속성입니다. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | 정의된 속성입니다. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | 정의된 속성입니다. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | 정의된 속성입니다. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | 정의된 속성입니다. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | 정의된 속성입니다. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>예시 데이터</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 사실 유형

- **is parent of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is friend of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **has home link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is spouse of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **attends link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is ancestor of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is child at home of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is spouse at home of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **lives at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is grandparent of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is sibling of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **teaches at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is classmate of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **makes home with link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **plays at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **teaches link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is spouse at home of paths** 레코드는 **is spouse of links** 레코드를 하나 참조할 수 있습니다
- **is grandparent of paths** 레코드는 **is parent of links** 레코드를 하나 참조할 수 있습니다
- **is child at home of paths** 레코드는 **is parent of links** 레코드를 하나 참조할 수 있습니다
- **lives at path** 레코드는 **makes home with link** 레코드를 하나 참조할 수 있습니다
- **lives at path** 레코드는 **has home link** 레코드를 하나 참조할 수 있습니다
- **teaches at path** 레코드는 **teaches link** 레코드를 하나 참조할 수 있습니다
- **teaches at path** 레코드는 **attends link** 레코드를 하나 참조할 수 있습니다

## 2b 도달 가능성 규칙

_도달 가능성 규칙은 추이적 폐포(transitive closure)입니다. 직접 맺어진 관계뿐 아니라
같은 관계가 여러 번 이어진 연쇄를 통해서도 성립하는 관계를 말합니다. 명시된 간선이
단일 진실 공급원이며, 추론된 간선은 거기에서 필연적으로 도출되는 결과입니다._

- **Is Ancestor of Closure** — 한 ‘is ancestor of links’ 레코드는 **is ancestor of** 관계를 통해 다른 ‘is ancestor of links’ 레코드에서 도달할 수 있습니다.
  첫 번째 레코드에서 **is ancestor of** 간선을 하나 이상 따라가 두 번째 레코드에 이를 수 있는 경우를 말하며
  (간선의 ‘subject’ 값에서 ‘object’ 값 방향), 직접 명시된 것이든 추이적으로 도달한 것이든 모두 해당합니다.
  - ‘is ancestor of links’ 테이블에 직접 존재하는 간선은 **명시된** 간선이며,
    직접 간선은 없지만 명시된 간선의 연쇄에서 도출되는 간선은 **추론된** 간선입니다.
  - 도달 가능한 쌍의 **홉 거리**는 그러한 연쇄 중 가장 짧은 것의 길이입니다
    (직접 명시된 간선의 경우 1).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — 한 ‘makes home with link’ 레코드는 **makes home with** 관계를 통해 다른 ‘makes home with link’ 레코드에서 도달할 수 있습니다.
  첫 번째 레코드에서 **makes home with** 간선을 하나 이상 따라가 두 번째 레코드에 이를 수 있는 경우를 말하며
  (간선의 ‘subject’ 값에서 ‘object’ 값 방향), 직접 명시된 것이든 추이적으로 도달한 것이든 모두 해당합니다.
  - ‘makes home with links’ 테이블에 직접 존재하는 간선은 **명시된** 간선이며,
    직접 간선은 없지만 명시된 간선의 연쇄에서 도출되는 간선은 **추론된** 간선입니다.
  - 도달 가능한 쌍의 **홉 거리**는 그러한 연쇄 중 가장 짧은 것의 길이입니다
    (직접 명시된 간선의 경우 1).
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 운영 규칙

_아직 운영 규칙이 없습니다. 필수 필드와 외래 키가 있으면 구조적 `해야 합니다` 규칙이
자동으로 도출됩니다. 의미적 의무(`해야 합니다` / `해서는 안 됩니다` / `하는 것이 좋습니다`)를 선언하려면
불리언 계산 필드를 가리키는 행으로 이루어진 **Constraints** 테이블을 추가하십시오.
열 구성은 도구의 README를 참조하십시오._

## 4 정의 규칙

_모든 문장은 비즈니스 영역에서 성립하는 사실을 서술하며, 절차나 명령이 아닙니다.
한 방향의 필요조건이 동치로 오해되지 않도록 “iff”(필요충분조건) 대신 “경우에만”이라는
표현을 사용합니다. **⚠︎ 기계적 표현** 표시는 규칙에서 그대로 생성한 문장이 정확하기는 하지만
어색한 규칙에 붙습니다. 원하면 문장을 다듬어도 좋다는 표시일 뿐, 결함이 아닙니다._

| ID | 선언적 규칙 |
|----|------------------|
| **DR-1 Name** | ‘individual’ 레코드의 ‘name’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘label’ 값이 비어 있는 경우: ‘individual ID’<br>2. 그 밖의 경우: ‘label’. |
| **DR-2 Bandstand Class is in** | ‘individual’ 레코드의 ‘bandstand class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-3 Is Bandstand** | 다음 모두에 해당하는 경우(‘bandstand class is in’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘bandstand’에 해당하는 것으로 간주됩니다. |
| **DR-4 Attends As Object Count** | ‘individual’ 레코드의 ‘attends as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-5 Domain Range is on** | ‘individual’ 레코드의 ‘domain range is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-6 Is School by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 ‘attends as object count’ 값이 0보다 큰 경우), ‘individual’ 레코드는 ‘school by domain’에 해당하는 것으로 간주됩니다. |
| **DR-7 School Class is in** | ‘individual’ 레코드의 ‘school class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-8 Is School** | 다음 모두에 해당하는 경우(‘school class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 또는 ‘school by domain’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘school’에 해당하는 것으로 간주됩니다. |
| **DR-9 Attends As Subject Count** | ‘individual’ 레코드의 ‘attends as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-10 Is Student by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘attends as subject count’ 값이 0보다 큰 경우, ‘has grade level’ 값이 있는 경우 또는 ‘has role’ 값이 있는 경우)), ‘individual’ 레코드는 ‘student by domain’에 해당하는 것으로 간주됩니다. |
| **DR-11 Student Class is in** | ‘individual’ 레코드의 ‘student class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-12 Is Student** | 다음 모두에 해당하는 경우(‘student class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 또는 ‘student by domain’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘student’에 해당하는 것으로 간주됩니다. |
| **DR-13 Big School Min Size** | ‘individual’ 레코드의 ‘big school min size’ 값은 연결된 ‘reasoning’ 레코드에서 가져옵니다. |
| **DR-14 Big School Count** | ‘individual’ 레코드의 ‘big school count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘subject is student’에 해당하는 것의 개수입니다. |
| **DR-15 Big School Class is in** | ‘individual’ 레코드의 ‘big school class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-16 Is Big School** | 다음 모두에 해당하는 경우(‘big school class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘big school count’ 값이 ‘big school min size’ 이상인 경우)), ‘individual’ 레코드는 ‘big school’에 해당하는 것으로 간주됩니다. |
| **DR-17 Big School Student Count** | ‘individual’ 레코드의 ‘big school student count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것이면서 ‘object is big school’에 해당하는 것의 개수입니다. |
| **DR-18 Big School Student Class is in** | ‘individual’ 레코드의 ‘big school student class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-19 Is Big School Student** | 다음 모두에 해당하는 경우(‘big school student class is in’ 플래그가 설정된 경우 및 ‘big school student count’ 값이 0보다 큰 경우), ‘individual’ 레코드는 ‘big school student’에 해당하는 것으로 간주됩니다. |
| **DR-20 Subclass is on** | ‘individual’ 레코드의 ‘subclass is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-21 Is Building by Subclass** | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘school’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘building by subclass’에 해당하는 것으로 간주됩니다. |
| **DR-22 Building Class is in** | ‘individual’ 레코드의 ‘building class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-23 Is Building** | 다음 모두에 해당하는 경우(‘building class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 또는 ‘building by subclass’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘building’에 해당하는 것으로 간주됩니다. |
| **DR-24 Child At Home Class is in** | ‘individual’ 레코드의 ‘child at home class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-25 Is Child At Home Itself** | 다음 모두에 해당하는 경우(‘child at home class is in’ 플래그가 설정된 경우 및 ‘stated child at home’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘child at home itself’에 해당하는 것으로 간주됩니다. |
| **DR-26 Is Has No Home Stated by Subclass** | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘child at home itself’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘has no home stated by subclass’에 해당하는 것으로 간주됩니다. |
| **DR-27 Has No Home Stated Class is in** | ‘individual’ 레코드의 ‘has no home stated class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘no home stated class is in’ 항목이 있는 경우에 참입니다. |
| **DR-28 Is Has No Home Stated Itself** | 다음 모두에 해당하는 경우(‘no home stated class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated has no home stated’ 플래그가 설정된 경우 또는 ‘has no home stated by subclass’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘has no home stated itself’에 해당하는 것으로 간주됩니다. |
| **DR-29 Has Home As Subject Count** | ‘individual’ 레코드의 ‘has home as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘has home links’ 레코드 중 ‘home holds’ 항목이 있는 것의 개수입니다. |
| **DR-30 Is Ancestor of As Subject Count** | ‘individual’ 레코드의 ‘is ancestor of as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is ancestor of links’ 레코드 중 ‘ancestor of holds’에 해당하는 것의 개수입니다. |
| **DR-31 Is Friend of As Subject Count** | ‘individual’ 레코드의 ‘is friend of as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is friend of links’ 레코드 중 ‘friend of holds’에 해당하는 것의 개수입니다. |
| **DR-32 Is Parent of As Subject Count** | ‘individual’ 레코드의 ‘is parent of as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘parent of holds’에 해당하는 것의 개수입니다. |
| **DR-33 Is Sibling of As Subject Count** | ‘individual’ 레코드의 ‘is sibling of as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is sibling of links’ 레코드 중 ‘sibling of holds’에 해당하는 것의 개수입니다. |
| **DR-34 Is Spouse of As Subject Count** | ‘individual’ 레코드의 ‘is spouse of as subject count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is spouse of links’ 레코드 중 ‘spouse of holds’에 해당하는 것의 개수입니다. |
| **DR-35 Is Ancestor of As Object Count** | ‘individual’ 레코드의 ‘is ancestor of as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is ancestor of links’ 레코드 중 ‘ancestor of holds’에 해당하는 것의 개수입니다. |
| **DR-36 Is Friend of As Object Count** | ‘individual’ 레코드의 ‘is friend of as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is friend of links’ 레코드 중 ‘friend of holds’에 해당하는 것의 개수입니다. |
| **DR-37 Is Parent of As Object Count** | ‘individual’ 레코드의 ‘is parent of as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘parent of holds’에 해당하는 것의 개수입니다. |
| **DR-38 Is Person by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has home as subject count’ 값이 0보다 큰 경우, ‘is ancestor of as subject count’ 값이 0보다 큰 경우, ‘is friend of as subject count’ 값이 0보다 큰 경우, ‘is parent of as subject count’ 값이 0보다 큰 경우, ‘is sibling of as subject count’ 값이 0보다 큰 경우, ‘is spouse of as subject count’ 값이 0보다 큰 경우, ‘is ancestor of as object count’ 값이 0보다 큰 경우, ‘is friend of as object count’ 값이 0보다 큰 경우, ‘is parent of as object count’ 값이 0보다 큰 경우, ‘has favorite color’ 값이 있는 경우 또는 ‘is juggler’, 이어서 빈 문자열 값이 있는 경우)), ‘individual’ 레코드는 ‘person by domain’에 해당하는 것으로 간주됩니다. |
| **DR-39 Is Not a Parent by Subclass** | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 ‘child at home itself’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘not a parent by subclass’에 해당하는 것으로 간주됩니다. |
| **DR-40 Not a Parent Class is in** | ‘individual’ 레코드의 ‘not a parent class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-41 Is Not a Parent Itself** | 다음 모두에 해당하는 경우(‘not a parent class is in’ 플래그가 설정된 경우 및 ‘not a parent by subclass’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘not a parent itself’에 해당하는 것으로 간주됩니다. |
| **DR-42 Is Person by Subclass** | 다음 모두에 해당하는 경우(‘subclass is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has no home stated itself’ 플래그가 설정된 경우, ‘not a parent itself’ 플래그가 설정된 경우 또는 ‘student’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘person by subclass’에 해당하는 것으로 간주됩니다. |
| **DR-43 Person Class is in** | ‘individual’ 레코드의 ‘person class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-44 Is Person** | 다음 모두에 해당하는 경우(‘person class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated person’ 플래그가 설정된 경우, ‘person by domain’ 플래그가 설정된 경우 또는 ‘person by subclass’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘person’에 해당하는 것으로 간주됩니다. |
| **DR-45 Has No Home Stated Count** | ‘individual’ 레코드의 ‘has no home stated count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘has home links’ 레코드 중 ‘home holds’ 항목이 있는 것의 개수입니다. |
| **DR-46 Is Has No Home Stated by Definition** | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘has no home stated count’ 값이 0인 경우), ‘individual’ 레코드는 ‘has no home stated by definition’에 해당하는 것으로 간주됩니다. |
| **DR-47 Is Has No Home Stated** | 다음 모두에 해당하는 경우(‘no home stated class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has no home stated itself’ 플래그가 설정된 경우 또는 ‘has no home stated by definition’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘has no home stated’에 해당하는 것으로 간주됩니다. |
| **DR-48 Not a Parent Count** | ‘individual’ 레코드의 ‘not a parent count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘is parent of links’ 레코드 중 ‘parent of holds’에 해당하는 것의 개수입니다. |
| **DR-49 Is Not a Parent by Definition** | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘not a parent count’ 값이 0인 경우), ‘individual’ 레코드는 ‘not a parent by definition’에 해당하는 것으로 간주됩니다. |
| **DR-50 Is Not a Parent** | 다음 모두에 해당하는 경우(‘not a parent class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘not a parent itself’ 플래그가 설정된 경우 또는 ‘not a parent by definition’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘not a parent’에 해당하는 것으로 간주됩니다. |
| **DR-51 Is Child At Home by Definition** | 다음 모두에 해당하는 경우(‘has no home stated’ 플래그가 설정된 경우 및 ‘not a parent’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘child at home by definition’에 해당하는 것으로 간주됩니다. |
| **DR-52 Is Child At Home** | 다음 모두에 해당하는 경우(‘child at home class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘child at home itself’ 플래그가 설정된 경우 또는 ‘child at home by definition’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘child at home’에 해당하는 것으로 간주됩니다. |
| **DR-53 Empty Building Count** | ‘individual’ 레코드의 ‘empty building count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘attends links’ 레코드 중 ‘attends holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-54 Empty Building Class is in** | ‘individual’ 레코드의 ‘empty building class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-55 Is Empty Building** | 다음 모두에 해당하는 경우(‘empty building class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘empty building count’ 값이 0인 경우)), ‘individual’ 레코드는 ‘empty building’에 해당하는 것으로 간주됩니다. |
| **DR-56 Has Home As Object Count** | ‘individual’ 레코드의 ‘has home as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘has home links’ 레코드 중 ‘home holds’ 항목이 있는 것의 개수입니다. |
| **DR-57 Lives At As Object Count** | ‘individual’ 레코드의 ‘lives at as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘lives at links’ 레코드 중 ‘lives at holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-58 Is House by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has home as object count’ 값이 0보다 큰 경우, ‘lives at as object count’ 값이 0보다 큰 경우, ‘house number’ 값이 있는 경우 또는 ‘on street’ 값이 있는 경우)), ‘individual’ 레코드는 ‘house by domain’에 해당하는 것으로 간주됩니다. |
| **DR-59 House Class is in** | ‘individual’ 레코드의 ‘house class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-60 Is House** | 다음 모두에 해당하는 경우(‘house class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated house’ 플래그가 설정된 경우 또는 ‘house by domain’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘house’에 해당하는 것으로 간주됩니다. |
| **DR-61 Juggles Class is in** | ‘individual’ 레코드의 ‘juggles class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-62 Is Juggles** | 다음 모두에 해당하는 경우(‘juggles class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘is juggler’, 이어서 빈 문자열 값이 있는 경우 및 ‘is juggler’ 값이 참인 경우)), ‘individual’ 레코드는 ‘juggles’에 해당하는 것으로 간주됩니다. |
| **DR-63 Teacher Class is in** | ‘individual’ 레코드의 ‘teacher class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-64 Is Teacher** | 다음 모두에 해당하는 경우(‘teacher class is in’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘teacher’에 해당하는 것으로 간주됩니다. |
| **DR-65 Is Bandstand Concluded** | 다음 모두에 해당하는 경우(‘bandstand’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘bandstand concluded’에 해당하는 것으로 간주됩니다. |
| **DR-66 Is Building Concluded** | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘stated building’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘building concluded’에 해당하는 것으로 간주됩니다. |
| **DR-67 Is Child At Home Concluded** | 다음 모두에 해당하는 경우(‘child at home’ 플래그가 설정된 경우 및 ‘stated child at home’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘child at home concluded’에 해당하는 것으로 간주됩니다. |
| **DR-68 Is Has No Home Stated Concluded** | 다음 모두에 해당하는 경우(‘has no home stated’ 플래그가 설정된 경우 및 ‘stated has no home stated’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘has no home stated concluded’에 해당하는 것으로 간주됩니다. |
| **DR-69 Is House Concluded** | 다음 모두에 해당하는 경우(‘house’ 플래그가 설정된 경우 및 ‘stated house’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘house concluded’에 해당하는 것으로 간주됩니다. |
| **DR-70 Is Person Concluded** | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘stated person’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘person concluded’에 해당하는 것으로 간주됩니다. |
| **DR-71 Is School Concluded** | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘stated school’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘school concluded’에 해당하는 것으로 간주됩니다. |
| **DR-72 Is Student Concluded** | 다음 모두에 해당하는 경우(‘student’ 플래그가 설정된 경우 및 ‘stated student’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘student concluded’에 해당하는 것으로 간주됩니다. |
| **DR-73 Is Teacher Concluded** | 다음 모두에 해당하는 경우(‘teacher’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘teacher concluded’에 해당하는 것으로 간주됩니다. |
| **DR-74 Disjoint is on** | ‘individual’ 레코드의 ‘disjoint is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-75 Is House and Person** | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘house’ 플래그가 설정된 경우 및 ‘person’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘house and person’에 해당하는 것으로 간주됩니다. |
| **DR-76 Is Stated Bandstand and in** | 다음 모두에 해당하는 경우(‘stated bandstand’ 플래그가 설정된 경우 및 ‘bandstand class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated bandstand and in’에 해당하는 것으로 간주됩니다. |
| **DR-77 Is Stated Building and in** | 다음 모두에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 및 ‘building class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated building and in’에 해당하는 것으로 간주됩니다. |
| **DR-78 Is Stated Child At Home and in** | 다음 모두에 해당하는 경우(‘stated child at home’ 플래그가 설정된 경우 및 ‘child at home class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated child at home and in’에 해당하는 것으로 간주됩니다. |
| **DR-79 Is Stated Has No Home Stated and in** | 다음 모두에 해당하는 경우(‘stated has no home stated’ 플래그가 설정된 경우 및 ‘no home stated class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated has no home stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-80 Is Stated House and in** | 다음 모두에 해당하는 경우(‘stated house’ 플래그가 설정된 경우 및 ‘house class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated house and in’에 해당하는 것으로 간주됩니다. |
| **DR-81 Is Stated Person and in** | 다음 모두에 해당하는 경우(‘stated person’ 플래그가 설정된 경우 및 ‘person class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated person and in’에 해당하는 것으로 간주됩니다. |
| **DR-82 Is Stated School and in** | 다음 모두에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 및 ‘school class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated school and in’에 해당하는 것으로 간주됩니다. |
| **DR-83 Is Stated Student and in** | 다음 모두에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 및 ‘student class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated student and in’에 해당하는 것으로 간주됩니다. |
| **DR-84 Is Stated Teacher and in** | 다음 모두에 해당하는 경우(‘stated teacher’ 플래그가 설정된 경우 및 ‘teacher class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated teacher and in’에 해당하는 것으로 간주됩니다. |
| **DR-85 Conclusion Count** | ‘individual’ 레코드의 ‘conclusion count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘bandstand concluded’ 플래그가 설정된 경우, ‘big school’ 플래그가 설정된 경우, ‘big school student’ 플래그가 설정된 경우, ‘building concluded’ 플래그가 설정된 경우, ‘child at home concluded’ 플래그가 설정된 경우, ‘empty building’ 플래그가 설정된 경우, ‘has no home stated concluded’ 플래그가 설정된 경우, ‘house concluded’ 플래그가 설정된 경우, ‘juggles’ 플래그가 설정된 경우, ‘not a parent’ 플래그가 설정된 경우, ‘person concluded’ 플래그가 설정된 경우, ‘school concluded’ 플래그가 설정된 경우, ‘student concluded’ 플래그가 설정된 경우 및 ‘teacher concluded’ 플래그가 설정된 경우). |
| **DR-86 Contradiction Count** | ‘individual’ 레코드의 ‘contradiction count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘house and person’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-87 Stated Count** | ‘individual’ 레코드의 ‘stated count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘stated bandstand and in’ 플래그가 설정된 경우, ‘stated building and in’ 플래그가 설정된 경우, ‘stated child at home and in’ 플래그가 설정된 경우, ‘stated has no home stated and in’ 플래그가 설정된 경우, ‘stated house and in’ 플래그가 설정된 경우, ‘stated person and in’ 플래그가 설정된 경우, ‘stated school and in’ 플래그가 설정된 경우, ‘stated student and in’ 플래그가 설정된 경우, ‘stated teacher and in’ 플래그가 설정된 경우, ‘has favorite color’ 값이 있는 경우, ‘has grade level’ 값이 있는 경우, ‘has role’ 값이 있는 경우, ‘house number’ 값이 있는 경우, ‘is juggler’, 이어서 빈 문자열 값이 있는 경우 및 ‘on street’ 값이 있는 경우). |
| **DR-88 Name** | ‘is parent of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is parent of ”, 이어서 ‘object label’. |
| **DR-89 Is Child of is in** | ‘is parent of links’ 레코드의 ‘is child of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘child of is in’에 해당하는 경우에 참입니다. |
| **DR-90 Is Parent of is in** | ‘is parent of links’ 레코드의 ‘is parent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘parent of is in’에 해당하는 경우에 참입니다. |
| **DR-91 Inverse is on** | ‘is parent of links’ 레코드의 ‘inverse is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-92 Is Child of Holds Reversed** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우)), ‘is parent of links’ 레코드는 ‘child of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-93 Is Parent of Holds** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)), ‘is parent of links’ 레코드는 ‘parent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-94 Is Ancestor of is in** | ‘is parent of links’ 레코드의 ‘is ancestor of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. |
| **DR-95 Subproperty is on** | ‘is parent of links’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-96 Is Ancestor of Holds** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)), ‘is parent of links’ 레코드는 ‘ancestor of holds’에 해당하는 것으로 간주됩니다. |
| **DR-97 Is Child of is Concluded Reversed** | 다음 모두에 해당하는 경우(‘child of holds reversed’ 플래그가 설정된 경우 및 ‘stated as inverse’ 플래그가 설정되지 않은 경우), ‘is parent of links’ 레코드는 ‘child of is concluded reversed’에 해당하는 것으로 간주됩니다. |
| **DR-98 Is Parent of is Concluded** | 다음 모두에 해당하는 경우(‘parent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is parent of links’ 레코드는 ‘parent of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-99 Is Parent of Meets is Spouse of Count** | ‘is parent of links’ 레코드의 ‘is parent of meets is spouse of count’ 값은 해당 ‘is parent of links’ 레코드에 연결된 ‘is spouse of links’ 레코드의 개수입니다. |
| **DR-100 Disjoint is on** | ‘is parent of links’ 레코드의 ‘disjoint is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-101 Is Parent of Clashes is Spouse of** | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘parent of holds’ 플래그가 설정된 경우 및 ‘is parent of meets is spouse of count’ 값이 0보다 큰 경우), ‘is parent of links’ 레코드는 ‘parent of clashes is spouse of’에 해당하는 것으로 간주됩니다. |
| **DR-102 Subject Label** | ‘is parent of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-103 Object Label** | ‘is parent of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-104 Is Child of is Stated and in** | 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우), ‘is parent of links’ 레코드는 ‘child of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-105 Is Parent of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우), ‘is parent of links’ 레코드는 ‘parent of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-106 Conclusion Count** | ‘is parent of links’ 레코드의 ‘conclusion count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is concluded reversed’ 플래그가 설정된 경우 및 ‘parent of is concluded’ 플래그가 설정된 경우). |
| **DR-107 Contradiction Count** | ‘is parent of links’ 레코드의 ‘contradiction count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘parent of clashes is spouse of’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-108 Stated Count** | ‘is parent of links’ 레코드의 ‘stated count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is stated and in’ 플래그가 설정된 경우 및 ‘parent of is stated and in’ 플래그가 설정된 경우). |
| **DR-109 Name** | ‘is friend of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is friend of ”, 이어서 ‘object label’. |
| **DR-110 Is Friend of is in** | ‘is friend of links’ 레코드의 ‘is friend of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘friend of is in’에 해당하는 경우에 참입니다. |
| **DR-111 Is Friend of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우), ‘is friend of links’ 레코드는 ‘friend of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-112 Symmetric is on** | ‘is friend of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-113 Is Friend of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘friend of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is friend of links’ 레코드는 ‘friend of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | ‘is friend of links’ 레코드의 ‘is friend of from is friend of links reversed count’ 값은 해당 ‘is friend of links’ 레코드에 연결된 ‘is friend of links’ 레코드의 개수입니다. |
| **DR-115 Is Friend of Holds** | 다음 중 하나 이상에 해당하는 경우(‘friend of stated here’ 플래그가 설정된 경우 또는 ‘is friend of from is friend of links reversed count’ 값이 0보다 큰 경우), ‘is friend of links’ 레코드는 ‘friend of holds’에 해당하는 것으로 간주됩니다. |
| **DR-116 Is Friend of is Concluded** | 다음 모두에 해당하는 경우(‘friend of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is friend of links’ 레코드는 ‘friend of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-117 Subject Label** | ‘is friend of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-118 Object Label** | ‘is friend of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-119 Is Friend of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우), ‘is friend of links’ 레코드는 ‘friend of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-120 Conclusion Count** | ‘is friend of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘friend of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-121 Stated Count** | ‘is friend of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘friend of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-122 Name** | ‘has home link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ has home ”, 이어서 ‘object label’. |
| **DR-123 Has Home is in** | ‘has home link’ 레코드의 ‘has home is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘home is in’ 항목이 있는 경우에 참입니다. |
| **DR-124 Has Home Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우), ‘has home link’ 레코드는 ‘home holds’ 항목이 있는 것으로 간주됩니다. |
| **DR-125 Lives At is in** | ‘has home link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-126 Subproperty is on** | ‘has home link’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-127 Lives At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘home is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘has home link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-128 Has Home is Concluded** | 다음 모두에 해당하는 경우(‘home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘has home link’ 레코드는 ‘home is concluded’ 항목이 있는 것으로 간주됩니다. |
| **DR-129 Subject Label** | ‘has home link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-130 Object Label** | ‘has home link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-131 Has Home is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우), ‘has home link’ 레코드는 ‘home is stated and in’ 항목이 있는 것으로 간주됩니다. |
| **DR-132 Conclusion Count** | ‘has home link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘home is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-133 Stated Count** | ‘has home link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘home is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-134 Name** | ‘is spouse of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is spouse of ”, 이어서 ‘object label’. |
| **DR-135 Is Spouse of is in** | ‘is spouse of links’ 레코드의 ‘is spouse of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘spouse of is in’에 해당하는 경우에 참입니다. |
| **DR-136 Is Spouse of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우), ‘is spouse of links’ 레코드는 ‘spouse of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-137 Symmetric is on** | ‘is spouse of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-138 Is Spouse of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is spouse of links’ 레코드는 ‘spouse of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | ‘is spouse of links’ 레코드의 ‘is spouse of from is spouse of links reversed count’ 값은 해당 ‘is spouse of links’ 레코드에 연결된 ‘is spouse of links’ 레코드의 개수입니다. |
| **DR-140 Is Spouse of Holds** | 다음 중 하나 이상에 해당하는 경우(‘spouse of stated here’ 플래그가 설정된 경우 또는 ‘is spouse of from is spouse of links reversed count’ 값이 0보다 큰 경우), ‘is spouse of links’ 레코드는 ‘spouse of holds’에 해당하는 것으로 간주됩니다. |
| **DR-141 Is Spouse of is Concluded** | 다음 모두에 해당하는 경우(‘spouse of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is spouse of links’ 레코드는 ‘spouse of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-142 Subject Label** | ‘is spouse of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-143 Object Label** | ‘is spouse of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-144 Is Spouse of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우), ‘is spouse of links’ 레코드는 ‘spouse of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-145 Conclusion Count** | ‘is spouse of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-146 Stated Count** | ‘is spouse of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-147 Name** | ‘attends link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ attends ”, 이어서 ‘object label’. |
| **DR-148 Attends is in** | ‘attends link’ 레코드의 ‘attends is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-149 Attends Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우), ‘attends link’ 레코드는 ‘attends holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-150 Subject is Student** | ‘attends link’ 레코드의 ‘subject is student’ 값은 연결된 ‘subject’ 레코드가 ‘student’에 해당하는 경우에 참입니다. |
| **DR-151 Object is Big School** | ‘attends link’ 레코드의 ‘object is big school’ 값은 연결된 ‘object’ 레코드가 ‘big school’에 해당하는 경우에 참입니다. |
| **DR-152 Attends is Concluded** | 다음 모두에 해당하는 경우(‘attends holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘attends link’ 레코드는 ‘attends is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-153 Subject Label** | ‘attends link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-154 Object Label** | ‘attends link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-155 Attends is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우), ‘attends link’ 레코드는 ‘attends is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-156 Conclusion Count** | ‘attends link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘attends is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-157 Stated Count** | ‘attends link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘attends is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-158 Name** | ‘is ancestor of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is ancestor of ”, 이어서 ‘object label’. |
| **DR-159 Is Ancestor of is in** | ‘is ancestor of links’ 레코드의 ‘is ancestor of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. |
| **DR-160 Is Ancestor of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-161 Is Ancestor of From is Parent of Links Count** | ‘is ancestor of links’ 레코드의 ‘is ancestor of from is parent of links count’ 값은 해당 ‘is ancestor of links’ 레코드에 연결된 ‘is parent of links’ 레코드의 개수입니다. |
| **DR-162 Holds Directly** | 다음 중 하나 이상에 해당하는 경우(‘ancestor of stated here’ 플래그가 설정된 경우 또는 ‘is ancestor of from is parent of links count’ 값이 0보다 큰 경우), ‘is ancestor of links’ 레코드는 ‘holds directly’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-163 Is Ancestor of Reach Count** | ‘is ancestor of links’ 레코드의 ‘is ancestor of reach count’ 값은 해당 ‘is ancestor of links’ 레코드에 연결된 ‘vw is ancestor of links closure where holds directly’ 레코드의 개수입니다. |
| **DR-164 Transitive is on** | ‘is ancestor of links’ 레코드의 ‘transitive is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-165 Is Ancestor of Holds** | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘is ancestor of reach count’ 값이 0보다 큰 경우)), ‘is ancestor of links’ 레코드는 ‘ancestor of holds’에 해당하는 것으로 간주됩니다. |
| **DR-166 Is Ancestor of is Concluded** | 다음 모두에 해당하는 경우(‘ancestor of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-167 Subject Label** | ‘is ancestor of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-168 Object Label** | ‘is ancestor of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-169 Is Ancestor of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-170 Conclusion Count** | ‘is ancestor of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘ancestor of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-171 Stated Count** | ‘is ancestor of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘ancestor of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-172 Name** | ‘is child at home of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is a child at home of ”, 이어서 ‘object label’. |
| **DR-173 Is Child At Home of is in** | ‘is child at home of links’ 레코드의 ‘is child at home of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘child at home of is in’에 해당하는 경우에 참입니다. |
| **DR-174 Is Child At Home of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘child at home of is in’ 플래그가 설정된 경우), ‘is child at home of links’ 레코드는 ‘child at home of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | ‘is child at home of links’ 레코드의 ‘is child at home of from is child at home of paths count’ 값은 해당 ‘is child at home of links’ 레코드에 연결된 ‘is child at home of paths’ 레코드의 개수입니다. |
| **DR-176 Is Child At Home of Holds** | 다음 중 하나 이상에 해당하는 경우(‘child at home of stated here’ 플래그가 설정된 경우 또는 ‘is child at home of from is child at home of paths count’ 값이 0보다 큰 경우), ‘is child at home of links’ 레코드는 ‘child at home of holds’에 해당하는 것으로 간주됩니다. |
| **DR-177 Makes Home With is in** | ‘is child at home of links’ 레코드의 ‘makes home with is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-178 Subproperty is on** | ‘is child at home of links’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-179 Makes Home With Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is child at home of links’ 레코드는 ‘makes home with holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-180 Is Child At Home of is Concluded** | 다음 모두에 해당하는 경우(‘child at home of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is child at home of links’ 레코드는 ‘child at home of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-181 Subject Label** | ‘is child at home of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-182 Object Label** | ‘is child at home of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-183 Is Child At Home of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘child at home of is in’ 플래그가 설정된 경우), ‘is child at home of links’ 레코드는 ‘child at home of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-184 Conclusion Count** | ‘is child at home of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘child at home of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-185 Stated Count** | ‘is child at home of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘child at home of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-186 Name** | ‘is spouse at home of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is a spouse at home of ”, 이어서 ‘object label’. |
| **DR-187 Is Spouse At Home of is in** | ‘is spouse at home of links’ 레코드의 ‘is spouse at home of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘spouse at home of is in’에 해당하는 경우에 참입니다. |
| **DR-188 Is Spouse At Home of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse at home of is in’ 플래그가 설정된 경우), ‘is spouse at home of links’ 레코드는 ‘spouse at home of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | ‘is spouse at home of links’ 레코드의 ‘is spouse at home of from is spouse at home of paths count’ 값은 해당 ‘is spouse at home of links’ 레코드에 연결된 ‘is spouse at home of paths’ 레코드의 개수입니다. |
| **DR-190 Is Spouse At Home of Holds** | 다음 중 하나 이상에 해당하는 경우(‘spouse at home of stated here’ 플래그가 설정된 경우 또는 ‘is spouse at home of from is spouse at home of paths count’ 값이 0보다 큰 경우), ‘is spouse at home of links’ 레코드는 ‘spouse at home of holds’에 해당하는 것으로 간주됩니다. |
| **DR-191 Makes Home With is in** | ‘is spouse at home of links’ 레코드의 ‘makes home with is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-192 Subproperty is on** | ‘is spouse at home of links’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-193 Makes Home With Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is spouse at home of links’ 레코드는 ‘makes home with holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-194 Is Spouse At Home of is Concluded** | 다음 모두에 해당하는 경우(‘spouse at home of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is spouse at home of links’ 레코드는 ‘spouse at home of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-195 Subject Label** | ‘is spouse at home of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-196 Object Label** | ‘is spouse at home of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-197 Is Spouse At Home of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse at home of is in’ 플래그가 설정된 경우), ‘is spouse at home of links’ 레코드는 ‘spouse at home of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-198 Conclusion Count** | ‘is spouse at home of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse at home of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-199 Stated Count** | ‘is spouse at home of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse at home of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-200 Name** | ‘lives at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at ”, 이어서 ‘object label’. |
| **DR-201 Lives At is in** | ‘lives at link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-202 Lives At Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우), ‘lives at link’ 레코드는 ‘lives at stated here’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-203 Lives At From Has Home Links Count** | ‘lives at link’ 레코드의 ‘lives at from has home links count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘has home links’ 레코드의 개수입니다. |
| **DR-204 Lives At From Lives At Paths Count** | ‘lives at link’ 레코드의 ‘lives at from lives at paths count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘lives at paths’ 레코드의 개수입니다. |
| **DR-205 Lives At Holds** | 다음 중 하나 이상에 해당하는 경우(‘lives at stated here’ 플래그가 설정된 경우, ‘lives at from has home links count’ 값이 0보다 큰 경우 또는 ‘lives at from lives at paths count’ 값이 0보다 큰 경우), ‘lives at link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-206 Lives At is Concluded** | 다음 모두에 해당하는 경우(‘lives at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘lives at link’ 레코드는 ‘lives at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-207 Subject Label** | ‘lives at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-208 Object Label** | ‘lives at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-209 Lives At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우), ‘lives at link’ 레코드는 ‘lives at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-210 Conclusion Count** | ‘lives at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘lives at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-211 Stated Count** | ‘lives at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘lives at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-212 Name** | ‘is grandparent of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is grandparent of ”, 이어서 ‘object label’. |
| **DR-213 Is Grandparent of is in** | ‘is grandparent of links’ 레코드의 ‘is grandparent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. |
| **DR-214 Is Grandparent of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | ‘is grandparent of links’ 레코드의 ‘is grandparent of from is grandparent of paths count’ 값은 해당 ‘is grandparent of links’ 레코드에 연결된 ‘is grandparent of paths’ 레코드의 개수입니다. |
| **DR-216 Is Grandparent of Holds** | 다음 중 하나 이상에 해당하는 경우(‘grandparent of stated here’ 플래그가 설정된 경우 또는 ‘is grandparent of from is grandparent of paths count’ 값이 0보다 큰 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-217 Is Grandparent of is Concluded** | 다음 모두에 해당하는 경우(‘grandparent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-218 Subject Label** | ‘is grandparent of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-219 Object Label** | ‘is grandparent of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-220 Is Grandparent of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-221 Conclusion Count** | ‘is grandparent of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘grandparent of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-222 Stated Count** | ‘is grandparent of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘grandparent of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-223 Name** | ‘is sibling of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is sibling of ”, 이어서 ‘object label’. |
| **DR-224 Is Sibling of is in** | ‘is sibling of links’ 레코드의 ‘is sibling of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘sibling of is in’에 해당하는 경우에 참입니다. |
| **DR-225 Is Sibling of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우), ‘is sibling of links’ 레코드는 ‘sibling of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-226 Symmetric is on** | ‘is sibling of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-227 Is Sibling of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘sibling of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is sibling of links’ 레코드는 ‘sibling of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | ‘is sibling of links’ 레코드의 ‘is sibling of from is sibling of links reversed count’ 값은 해당 ‘is sibling of links’ 레코드에 연결된 ‘is sibling of links’ 레코드의 개수입니다. |
| **DR-229 Is Sibling of Holds** | 다음 중 하나 이상에 해당하는 경우(‘sibling of stated here’ 플래그가 설정된 경우 또는 ‘is sibling of from is sibling of links reversed count’ 값이 0보다 큰 경우), ‘is sibling of links’ 레코드는 ‘sibling of holds’에 해당하는 것으로 간주됩니다. |
| **DR-230 Is Sibling of is Concluded** | 다음 모두에 해당하는 경우(‘sibling of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is sibling of links’ 레코드는 ‘sibling of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-231 Subject Label** | ‘is sibling of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-232 Object Label** | ‘is sibling of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-233 Is Sibling of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우), ‘is sibling of links’ 레코드는 ‘sibling of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-234 Conclusion Count** | ‘is sibling of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘sibling of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-235 Stated Count** | ‘is sibling of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘sibling of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-236 Name** | ‘teaches at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches at ”, 이어서 ‘object label’. |
| **DR-237 Teaches At is in** | ‘teaches at link’ 레코드의 ‘teaches at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-238 Teaches At Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우), ‘teaches at link’ 레코드는 ‘teaches at stated here’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-239 Teaches At From Teaches At Paths Count** | ‘teaches at link’ 레코드의 ‘teaches at from teaches at paths count’ 값은 해당 ‘teaches at link’ 레코드에 연결된 ‘teaches at paths’ 레코드의 개수입니다. |
| **DR-240 Teaches At Holds** | 다음 중 하나 이상에 해당하는 경우(‘teaches at stated here’ 플래그가 설정된 경우 또는 ‘teaches at from teaches at paths count’ 값이 0보다 큰 경우), ‘teaches at link’ 레코드는 ‘teaches at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-241 Teaches At is Concluded** | 다음 모두에 해당하는 경우(‘teaches at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘teaches at link’ 레코드는 ‘teaches at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-242 Subject Label** | ‘teaches at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-243 Object Label** | ‘teaches at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-244 Teaches At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우), ‘teaches at link’ 레코드는 ‘teaches at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-245 Conclusion Count** | ‘teaches at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-246 Stated Count** | ‘teaches at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-247 Name** | ‘is classmate of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is classmate of ”, 이어서 ‘object label’. |
| **DR-248 Is Classmate of is in** | ‘is classmate of links’ 레코드의 ‘is classmate of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘classmate of is in’에 해당하는 경우에 참입니다. |
| **DR-249 Is Classmate of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우), ‘is classmate of links’ 레코드는 ‘classmate of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-250 Symmetric is on** | ‘is classmate of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-251 Is Classmate of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘classmate of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is classmate of links’ 레코드는 ‘classmate of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | ‘is classmate of links’ 레코드의 ‘is classmate of from is classmate of links reversed count’ 값은 해당 ‘is classmate of links’ 레코드에 연결된 ‘is classmate of links’ 레코드의 개수입니다. |
| **DR-253 Is Classmate of Holds** | 다음 중 하나 이상에 해당하는 경우(‘classmate of stated here’ 플래그가 설정된 경우 또는 ‘is classmate of from is classmate of links reversed count’ 값이 0보다 큰 경우), ‘is classmate of links’ 레코드는 ‘classmate of holds’에 해당하는 것으로 간주됩니다. |
| **DR-254 Is Classmate of is Concluded** | 다음 모두에 해당하는 경우(‘classmate of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is classmate of links’ 레코드는 ‘classmate of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-255 Subject Label** | ‘is classmate of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-256 Object Label** | ‘is classmate of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-257 Is Classmate of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우), ‘is classmate of links’ 레코드는 ‘classmate of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-258 Conclusion Count** | ‘is classmate of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘classmate of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-259 Stated Count** | ‘is classmate of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘classmate of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-260 Name** | ‘makes home with link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ makes their home with ”, 이어서 ‘object label’. |
| **DR-261 Makes Home With is in** | ‘makes home with link’ 레코드의 ‘makes home with is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-262 Makes Home With Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘makes home with is in’ 플래그가 설정된 경우), ‘makes home with link’ 레코드는 ‘makes home with stated here’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-263 Makes Home With From is Child At Home of Links Count** | ‘makes home with link’ 레코드의 ‘makes home with from is child at home of links count’ 값은 해당 ‘makes home with link’ 레코드에 연결된 ‘is child at home of links’ 레코드의 개수입니다. |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | ‘makes home with link’ 레코드의 ‘makes home with from is child at home of paths count’ 값은 해당 ‘makes home with link’ 레코드에 연결된 ‘is child at home of paths’ 레코드의 개수입니다. |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | ‘makes home with link’ 레코드의 ‘makes home with from is spouse at home of links count’ 값은 해당 ‘makes home with link’ 레코드에 연결된 ‘is spouse at home of links’ 레코드의 개수입니다. |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | ‘makes home with link’ 레코드의 ‘makes home with from is spouse at home of paths count’ 값은 해당 ‘makes home with link’ 레코드에 연결된 ‘is spouse at home of paths’ 레코드의 개수입니다. |
| **DR-267 Holds Directly** | 다음 중 하나 이상에 해당하는 경우(‘makes home with stated here’ 플래그가 설정된 경우, ‘makes home with from is child at home of links count’ 값이 0보다 큰 경우, ‘makes home with from is child at home of paths count’ 값이 0보다 큰 경우, ‘makes home with from is spouse at home of links count’ 값이 0보다 큰 경우 또는 ‘makes home with from is spouse at home of paths count’ 값이 0보다 큰 경우), ‘makes home with link’ 레코드는 ‘holds directly’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-268 Makes Home With Reach Count** | ‘makes home with link’ 레코드의 ‘makes home with reach count’ 값은 해당 ‘makes home with link’ 레코드에 연결된 ‘vw makes home with links closure where holds directly’ 레코드의 개수입니다. |
| **DR-269 Transitive is on** | ‘makes home with link’ 레코드의 ‘transitive is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-270 Makes Home With Holds** | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘makes home with reach count’ 값이 0보다 큰 경우)), ‘makes home with link’ 레코드는 ‘makes home with holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-271 Makes Home With is Concluded** | 다음 모두에 해당하는 경우(‘makes home with holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘makes home with link’ 레코드는 ‘makes home with is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-272 Subject Label** | ‘makes home with link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-273 Object Label** | ‘makes home with link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-274 Makes Home With is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘makes home with is in’ 플래그가 설정된 경우), ‘makes home with link’ 레코드는 ‘makes home with is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-275 Conclusion Count** | ‘makes home with link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘makes home with is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-276 Stated Count** | ‘makes home with link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘makes home with is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-277 Name** | ‘plays at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ plays at ”, 이어서 ‘object label’. |
| **DR-278 Plays At is in** | ‘plays at link’ 레코드의 ‘plays at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-279 Plays At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우), ‘plays at link’ 레코드는 ‘plays at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-280 Plays At is Concluded** | 다음 모두에 해당하는 경우(‘plays at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘plays at link’ 레코드는 ‘plays at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-281 Subject Label** | ‘plays at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-282 Object Label** | ‘plays at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-283 Plays At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우), ‘plays at link’ 레코드는 ‘plays at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-284 Conclusion Count** | ‘plays at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘plays at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-285 Stated Count** | ‘plays at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘plays at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-286 Name** | ‘teaches link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches ”, 이어서 ‘object label’. |
| **DR-287 Teaches is in** | ‘teaches link’ 레코드의 ‘teaches is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-288 Teaches Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우), ‘teaches link’ 레코드는 ‘teaches holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-289 Teaches is Concluded** | 다음 모두에 해당하는 경우(‘teaches holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘teaches link’ 레코드는 ‘teaches is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-290 Subject Label** | ‘teaches link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-291 Object Label** | ‘teaches link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-292 Teaches is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우), ‘teaches link’ 레코드는 ‘teaches is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-293 Conclusion Count** | ‘teaches link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-294 Stated Count** | ‘teaches link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-295 World Now** | ‘reasoning’ 레코드의 ‘world now’ 값은 다음과 같이 계산됩니다: ‘clock instant’ 값이 있는 경우에는 다음 모두에 해당하는 경우(‘clock is running’ 플래그가 설정된 경우 및 ‘clock set at’ 값이 있는 경우)에는 ‘clock instant’에서 ‘clock set at’부터 현재 날짜 및 시각까지의 기간(초 단위) 곱하기 ‘clock speed’의 소수점 이하 0자리 반올림 결과초 후, 그 밖의 경우에는 ‘clock instant’, 그 밖의 경우에는 값 없음. ⚠︎ 기계적 표현 <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | ‘reasoning’ 레코드의 ‘attends links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-297 Attends Links Stated Count** | ‘reasoning’ 레코드의 ‘attends links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘stated count’입니다. |
| **DR-298 Has Home Links Conclusion Count** | ‘reasoning’ 레코드의 ‘has home links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘has home links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-299 Has Home Links Stated Count** | ‘reasoning’ 레코드의 ‘has home links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘has home links’ 레코드의 총 ‘stated count’입니다. |
| **DR-300 Individuals Conclusion Count** | ‘reasoning’ 레코드의 ‘individuals conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-301 Individuals Contradiction Count** | ‘reasoning’ 레코드의 ‘individuals contradiction count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘contradiction count’입니다. |
| **DR-302 Individuals Stated Count** | ‘reasoning’ 레코드의 ‘individuals stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘stated count’입니다. |
| **DR-303 Is Ancestor of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is ancestor of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-304 Is Ancestor of Links Stated Count** | ‘reasoning’ 레코드의 ‘is ancestor of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-305 Is Child At Home of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is child at home of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is child at home of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-306 Is Child At Home of Links Stated Count** | ‘reasoning’ 레코드의 ‘is child at home of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is child at home of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-307 Is Classmate of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is classmate of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-308 Is Classmate of Links Stated Count** | ‘reasoning’ 레코드의 ‘is classmate of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-309 Is Friend of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is friend of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-310 Is Friend of Links Stated Count** | ‘reasoning’ 레코드의 ‘is friend of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-311 Is Grandparent of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is grandparent of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-312 Is Grandparent of Links Stated Count** | ‘reasoning’ 레코드의 ‘is grandparent of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-313 Is Parent of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is parent of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-314 Is Parent of Links Contradiction Count** | ‘reasoning’ 레코드의 ‘is parent of links contradiction count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘contradiction count’입니다. |
| **DR-315 Is Parent of Links Stated Count** | ‘reasoning’ 레코드의 ‘is parent of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-316 Is Sibling of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is sibling of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-317 Is Sibling of Links Stated Count** | ‘reasoning’ 레코드의 ‘is sibling of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is spouse at home of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse at home of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-319 Is Spouse At Home of Links Stated Count** | ‘reasoning’ 레코드의 ‘is spouse at home of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse at home of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-320 Is Spouse of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is spouse of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-321 Is Spouse of Links Stated Count** | ‘reasoning’ 레코드의 ‘is spouse of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-322 Lives At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘lives at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-323 Lives At Links Stated Count** | ‘reasoning’ 레코드의 ‘lives at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-324 Makes Home With Links Conclusion Count** | ‘reasoning’ 레코드의 ‘makes home with links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘makes home with links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-325 Makes Home With Links Stated Count** | ‘reasoning’ 레코드의 ‘makes home with links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘makes home with links’ 레코드의 총 ‘stated count’입니다. |
| **DR-326 Plays At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘plays at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-327 Plays At Links Stated Count** | ‘reasoning’ 레코드의 ‘plays at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-328 Teaches At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘teaches at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-329 Teaches At Links Stated Count** | ‘reasoning’ 레코드의 ‘teaches at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-330 Teaches Links Conclusion Count** | ‘reasoning’ 레코드의 ‘teaches links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-331 Teaches Links Stated Count** | ‘reasoning’ 레코드의 ‘teaches links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘stated count’입니다. |
| **DR-332 Bandstand Member Count** | ‘reasoning’ 레코드의 ‘bandstand member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘bandstand’에 해당하는 것의 개수입니다. |
| **DR-333 Big School Member Count** | ‘reasoning’ 레코드의 ‘big school member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘big school’에 해당하는 것의 개수입니다. |
| **DR-334 Big School Student Member Count** | ‘reasoning’ 레코드의 ‘big school student member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘big school student’에 해당하는 것의 개수입니다. |
| **DR-335 Building Member Count** | ‘reasoning’ 레코드의 ‘building member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘building’에 해당하는 것의 개수입니다. |
| **DR-336 Child At Home Member Count** | ‘reasoning’ 레코드의 ‘child at home member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘child at home’에 해당하는 것의 개수입니다. |
| **DR-337 Empty Building Member Count** | ‘reasoning’ 레코드의 ‘empty building member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘empty building’에 해당하는 것의 개수입니다. |
| **DR-338 Has No Home Stated Member Count** | ‘reasoning’ 레코드의 ‘has no home stated member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘has no home stated’에 해당하는 것의 개수입니다. |
| **DR-339 House Member Count** | ‘reasoning’ 레코드의 ‘house member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘house’에 해당하는 것의 개수입니다. |
| **DR-340 Juggles Member Count** | ‘reasoning’ 레코드의 ‘juggles member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘juggles’에 해당하는 것의 개수입니다. |
| **DR-341 Not a Parent Member Count** | ‘reasoning’ 레코드의 ‘not a parent member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘not a parent’에 해당하는 것의 개수입니다. |
| **DR-342 Person Member Count** | ‘reasoning’ 레코드의 ‘person member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘person’에 해당하는 것의 개수입니다. |
| **DR-343 School Member Count** | ‘reasoning’ 레코드의 ‘school member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘school’에 해당하는 것의 개수입니다. |
| **DR-344 Student Member Count** | ‘reasoning’ 레코드의 ‘student member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘student’에 해당하는 것의 개수입니다. |
| **DR-345 Teacher Member Count** | ‘reasoning’ 레코드의 ‘teacher member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘teacher’에 해당하는 것의 개수입니다. |
| **DR-346 Count of Stated Facts** | ‘reasoning’ 레코드의 ‘count of stated facts’ 값은 다음과 같이 계산됩니다: ‘attends links stated count’ 더하기 ‘has home links stated count’ 더하기 ‘individuals stated count’ 더하기 ‘is ancestor of links stated count’ 더하기 ‘is child at home of links stated count’ 더하기 ‘is classmate of links stated count’ 더하기 ‘is friend of links stated count’ 더하기 ‘is grandparent of links stated count’ 더하기 ‘is parent of links stated count’ 더하기 ‘is sibling of links stated count’ 더하기 ‘is spouse at home of links stated count’ 더하기 ‘is spouse of links stated count’ 더하기 ‘lives at links stated count’ 더하기 ‘makes home with links stated count’ 더하기 ‘plays at links stated count’ 더하기 ‘teaches at links stated count’ 더하기 ‘teaches links stated count’. |
| **DR-347 Count of Conclusions** | ‘reasoning’ 레코드의 ‘count of conclusions’ 값은 다음과 같이 계산됩니다: ‘attends links conclusion count’ 더하기 ‘has home links conclusion count’ 더하기 ‘individuals conclusion count’ 더하기 ‘is ancestor of links conclusion count’ 더하기 ‘is child at home of links conclusion count’ 더하기 ‘is classmate of links conclusion count’ 더하기 ‘is friend of links conclusion count’ 더하기 ‘is grandparent of links conclusion count’ 더하기 ‘is parent of links conclusion count’ 더하기 ‘is sibling of links conclusion count’ 더하기 ‘is spouse at home of links conclusion count’ 더하기 ‘is spouse of links conclusion count’ 더하기 ‘lives at links conclusion count’ 더하기 ‘makes home with links conclusion count’ 더하기 ‘plays at links conclusion count’ 더하기 ‘teaches at links conclusion count’ 더하기 ‘teaches links conclusion count’. |
| **DR-348 Count of Contradictions** | ‘reasoning’ 레코드의 ‘count of contradictions’ 값은 다음과 같이 계산됩니다: ‘individuals contradiction count’ 더하기 ‘is parent of links contradiction count’. |
| **DR-349 Count of Violations** | ‘reasoning’ 레코드의 ‘count of violations’ 값은 다음과 같이 계산됩니다: 0. |
| **DR-350 Is Consistent** | 다음 모두에 해당하는 경우(‘count of contradictions’ 값이 0인 경우 및 ‘count of violations’ 값이 0인 경우), ‘reasoning’ 레코드는 ‘consistent’에 해당하는 것으로 간주됩니다. |
| **DR-351 Name** | ‘is spouse at home of paths’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is a spouse at home of ”, 이어서 ‘path end label’. |
| **DR-352 Path Start** | ‘is spouse at home of paths’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-353 Path End** | ‘is spouse at home of paths’ 레코드의 ‘path end’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-354 Upper Holds** | ‘is spouse at home of paths’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘spouse of holds’에 해당하는 경우에 참입니다. |
| **DR-355 Meets** | ‘path start’ 값이 ‘path end’ 이외의 값인 경우, ‘is spouse at home of paths’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-356 Chain is on** | ‘is spouse at home of paths’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-357 Start is Has No Home Stated** | ‘is spouse at home of paths’ 레코드의 ‘start is has no home stated’ 값은 연결된 ‘path start’ 레코드가 ‘has no home stated’에 해당하는 경우에 참입니다. |
| **DR-358 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘start is has no home stated’ 플래그가 설정된 경우), ‘is spouse at home of paths’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-359 Is Spouse At Home of is in** | ‘is spouse at home of paths’ 레코드의 ‘is spouse at home of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘spouse at home of is in’에 해당하는 경우에 참입니다. |
| **DR-360 Is Spouse At Home of Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘spouse at home of is in’ 플래그가 설정된 경우), ‘is spouse at home of paths’ 레코드는 ‘spouse at home of holds’에 해당하는 것으로 간주됩니다. |
| **DR-361 Makes Home With is in** | ‘is spouse at home of paths’ 레코드의 ‘makes home with is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-362 Subproperty is on** | ‘is spouse at home of paths’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-363 Makes Home With Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘spouse at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘is spouse at home of paths’ 레코드는 ‘makes home with holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-364 Path Start Label** | ‘is spouse at home of paths’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-365 Path End Label** | ‘is spouse at home of paths’ 레코드의 ‘path end label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-366 Name** | ‘is grandparent of paths’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is grandparent of ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-367 Path Start** | ‘is grandparent of paths’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-368 Middle** | ‘is grandparent of paths’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-369 Lower Start** | ‘is grandparent of paths’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-370 Path End** | ‘is grandparent of paths’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-371 Upper Holds** | ‘is grandparent of paths’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. |
| **DR-372 Lower Holds** | ‘is grandparent of paths’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. |
| **DR-373 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘is grandparent of paths’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-374 Chain is on** | ‘is grandparent of paths’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-375 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우), ‘is grandparent of paths’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-376 Is Grandparent of is in** | ‘is grandparent of paths’ 레코드의 ‘is grandparent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. |
| **DR-377 Is Grandparent of Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of paths’ 레코드는 ‘grandparent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-378 Path Start Label** | ‘is grandparent of paths’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-379 Middle Label** | ‘is grandparent of paths’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-380 Path End Label** | ‘is grandparent of paths’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |
| **DR-381 Name** | ‘is child at home of paths’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is a child at home of ”, 이어서 ‘path end label’. |
| **DR-382 Path Start** | ‘is child at home of paths’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-383 Path End** | ‘is child at home of paths’ 레코드의 ‘path end’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-384 Upper Holds** | ‘is child at home of paths’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘child of holds reversed’에 해당하는 경우에 참입니다. |
| **DR-385 Meets** | ‘path start’ 값이 ‘path end’ 이외의 값인 경우, ‘is child at home of paths’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-386 Chain is on** | ‘is child at home of paths’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-387 Start is Child At Home** | ‘is child at home of paths’ 레코드의 ‘start is child at home’ 값은 연결된 ‘path start’ 레코드가 ‘child at home’에 해당하는 경우에 참입니다. |
| **DR-388 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘start is child at home’ 플래그가 설정된 경우), ‘is child at home of paths’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-389 Is Child At Home of is in** | ‘is child at home of paths’ 레코드의 ‘is child at home of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘child at home of is in’에 해당하는 경우에 참입니다. |
| **DR-390 Is Child At Home of Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘child at home of is in’ 플래그가 설정된 경우), ‘is child at home of paths’ 레코드는 ‘child at home of holds’에 해당하는 것으로 간주됩니다. |
| **DR-391 Makes Home With is in** | ‘is child at home of paths’ 레코드의 ‘makes home with is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-392 Subproperty is on** | ‘is child at home of paths’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-393 Makes Home With Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘child at home of is in’ 플래그가 설정된 경우, ‘makes home with is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘is child at home of paths’ 레코드는 ‘makes home with holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-394 Path Start Label** | ‘is child at home of paths’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-395 Path End Label** | ‘is child at home of paths’ 레코드의 ‘path end label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-396 Name** | ‘lives at path’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ lives at ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-397 Path Start** | ‘lives at path’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-398 Middle** | ‘lives at path’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-399 Lower Start** | ‘lives at path’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-400 Path End** | ‘lives at path’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-401 Upper Holds** | ‘lives at path’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘makes home with holds’에 해당하는 경우에 참입니다. |
| **DR-402 Lower Holds** | ‘lives at path’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘home holds’ 항목이 있는 경우에 참입니다. |
| **DR-403 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘lives at path’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-404 Chain is on** | ‘lives at path’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-405 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우), ‘lives at path’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-406 Lives At is in** | ‘lives at path’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-407 Lives At Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우), ‘lives at path’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-408 Path Start Label** | ‘lives at path’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-409 Middle Label** | ‘lives at path’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-410 Path End Label** | ‘lives at path’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |
| **DR-411 Name** | ‘teaches at path’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ teaches at ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-412 Path Start** | ‘teaches at path’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-413 Middle** | ‘teaches at path’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-414 Lower Start** | ‘teaches at path’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-415 Path End** | ‘teaches at path’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-416 Upper Holds** | ‘teaches at path’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘teaches holds’에 해당하는 경우에 참입니다. |
| **DR-417 Lower Holds** | ‘teaches at path’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘attends holds’에 해당하는 경우에 참입니다. |
| **DR-418 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘teaches at path’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-419 Chain is on** | ‘teaches at path’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-420 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우), ‘teaches at path’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-421 Teaches At is in** | ‘teaches at path’ 레코드의 ‘teaches at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-422 Teaches At Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우), ‘teaches at path’ 레코드는 ‘teaches at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-423 Path Start Label** | ‘teaches at path’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-424 Middle Label** | ‘teaches at path’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-425 Path End Label** | ‘teaches at path’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |

## 5 스키마 추적성

_표현식 열은 문서 표기법으로 적은 규칙의 정의입니다.
룰북에 저장된 것과 같은 논리를 비즈니스 독자를 위해 풀어 쓴 것입니다._

| 스키마 요소 | 종류 | 표현식 |
|----------------|------|------------|
| **Individuals.Name** | 수식 | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | 조회 | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | 수식 | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | 집계 | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | 조회 | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | 수식 | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | 조회 | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | 수식 | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | 집계 | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | 수식 | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | 조회 | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | 수식 | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | 조회 | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | 집계 | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | 조회 | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | 수식 | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | 집계 | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | 조회 | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | 수식 | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | 조회 | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | 수식 | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | 조회 | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | 수식 | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | 조회 | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | 수식 | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | 수식 | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | 조회 | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | 수식 | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | 집계 | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | 집계 | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | 집계 | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | 집계 | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | 집계 | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | 집계 | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | 집계 | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | 집계 | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | 집계 | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | 수식 | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | 수식 | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | 조회 | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | 수식 | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | 수식 | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | 조회 | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | 수식 | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | 집계 | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | 수식 | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | 수식 | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | 집계 | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | 수식 | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | 수식 | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | 수식 | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | 수식 | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | 집계 | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | 조회 | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | 수식 | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | 집계 | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | 집계 | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | 수식 | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | 조회 | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | 수식 | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | 조회 | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | 수식 | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | 조회 | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | 수식 | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | 수식 | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | 수식 | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | 수식 | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | 수식 | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | 수식 | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | 수식 | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | 수식 | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | 수식 | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | 수식 | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | 조회 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | 수식 | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | 수식 | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | 수식 | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | 수식 | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | 수식 | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | 수식 | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | 수식 | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | 수식 | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | 수식 | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | 수식 | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | 수식 | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | 수식 | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | 수식 | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | 조회 | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | 조회 | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | 조회 | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | 수식 | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | 수식 | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | 조회 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | 수식 | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | 수식 | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | 수식 | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | 집계 | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | 조회 | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | 수식 | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | 수식 | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | 수식 | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | 수식 | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | 수식 | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | 수식 | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | 조회 | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | 수식 | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | 수식 | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | 집계 | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | 수식 | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | 수식 | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | 수식 | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | 수식 | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | 수식 | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | 수식 | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | 조회 | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | 수식 | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | 수식 | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | 수식 | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | 수식 | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | 수식 | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | 수식 | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | 조회 | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | 수식 | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | 수식 | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | 집계 | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | 수식 | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | 수식 | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | 수식 | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | 수식 | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | 수식 | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | 수식 | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | 조회 | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | 수식 | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | 조회 | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | 조회 | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | 수식 | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | 수식 | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | 수식 | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | 수식 | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | 조회 | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | 수식 | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | 집계 | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | 수식 | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | 집계 | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | 조회 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | 수식 | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | 수식 | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | 수식 | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | 수식 | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | 수식 | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | 조회 | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | 수식 | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | 집계 | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | 수식 | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | 조회 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | 수식 | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | 수식 | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | 수식 | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | 수식 | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | 수식 | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | 조회 | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | 수식 | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | 집계 | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | 수식 | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | 조회 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | 수식 | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | 수식 | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | 수식 | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | 수식 | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | 수식 | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | 수식 | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | 수식 | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | 집계 | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | 집계 | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | 수식 | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | 수식 | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | 수식 | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | 수식 | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | 수식 | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | 조회 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | 수식 | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | 집계 | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | 수식 | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | 수식 | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | 수식 | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | 수식 | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | 수식 | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | 조회 | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | 수식 | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | 수식 | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | 집계 | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | 수식 | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | 수식 | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | 수식 | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | 수식 | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | 수식 | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | 수식 | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | 조회 | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | 수식 | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | 집계 | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | 수식 | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | 수식 | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | 수식 | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | 수식 | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | 수식 | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | 수식 | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | 조회 | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | 수식 | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | 조회 | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | 수식 | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | 집계 | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | 수식 | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | 수식 | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | 수식 | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | 수식 | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | 수식 | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | 수식 | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | 조회 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | 수식 | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | 집계 | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | 집계 | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | 집계 | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | 집계 | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | 수식 | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | 집계 | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | 조회 | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | 수식 | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | 수식 | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | 수식 | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | 수식 | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | 수식 | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | 수식 | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | 조회 | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | 수식 | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | 수식 | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | 수식 | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | 수식 | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | 수식 | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | 수식 | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | 조회 | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | 수식 | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | 수식 | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | 수식 | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | 수식 | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | 수식 | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | 수식 | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | 집계 | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | 집계 | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | 집계 | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | 집계 | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | 집계 | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | 집계 | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | 집계 | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | 집계 | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | 집계 | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | 집계 | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | 집계 | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | 집계 | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | 집계 | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | 집계 | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | 집계 | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | 집계 | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | 집계 | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | 집계 | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | 집계 | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | 집계 | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | 집계 | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | 집계 | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | 집계 | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | 집계 | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | 집계 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 집계 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | 집계 | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | 집계 | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | 집계 | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | 집계 | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 집계 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 집계 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | 집계 | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | 집계 | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | 집계 | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | 집계 | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | 집계 | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | 수식 | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 수식 | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 수식 | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 수식 | `0` |
| **Reasoning.IsConsistent** | 수식 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | 수식 | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | 조회 | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | 조회 | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | 조회 | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | 수식 | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | 조회 | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | 조회 | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | 수식 | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | 조회 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | 수식 | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | 조회 | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | 조회 | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | 수식 | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | 조회 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | 조회 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | 조회 | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | 조회 | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | 조회 | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | 조회 | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | 수식 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | 조회 | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | 수식 | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | 조회 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | 조회 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | 조회 | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | 수식 | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | 조회 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | 조회 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | 조회 | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | 수식 | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | 조회 | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | 조회 | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | 수식 | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | 조회 | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | 수식 | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | 조회 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | 조회 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | 수식 | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | 조회 | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | 조회 | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | 조회 | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | 조회 | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | 조회 | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | 조회 | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | 수식 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | 수식 | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | 조회 | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | 조회 | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | 조회 | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | 수식 | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | 조회 | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | 조회 | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | 조회 | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | 조회 | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | 조회 | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | 조회 | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | 수식 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | 조회 | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | 수식 | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | 조회 | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | 조회 | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | 조회 | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross**가 만든, **SBVR** 관례를 따르는 선언형 비즈니스 규칙 표기법 — 은(는) 곧 제공됩니다. 그때까지 이 페이지는 일반 문서를 보여 줍니다. [www.RonRoss.info](https://www.RonRoss.info)
