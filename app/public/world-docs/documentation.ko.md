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
| Keeps House At As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘keeps house at links’ 레코드 중 ‘keeps house at holds’ 조건에 해당하는 것의 개수. | _How many keepsHouseAt facts hold with this individual as their object._ |
| Lives At As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘lives at links’ 레코드 중 ‘lives at holds’ 조건에 해당하는 것의 개수. | _How many livesAt facts hold with this individual as their object._ |
| Parent Home As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘parent home links’ 레코드 중 ‘parent home holds’에 해당하는 것의 개수. | _How many parentHome facts hold with this individual as their object._ |
| Spouse Home As Object Count | 해당 ‘individual’ 레코드에 연결된 ‘spouse home links’ 레코드 중 ‘spouse home holds’에 해당하는 것의 개수. | _How many spouseHome facts hold with this individual as their object._ |
| Is House by Domain | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has home as object count’ 값이 0보다 큰 경우, ‘keeps house at as object count’ 값이 0보다 큰 경우, ‘lives at as object count’ 값이 0보다 큰 경우, ‘parent home as object count’ 값이 0보다 큰 경우, ‘spouse home as object count’ 값이 0보다 큰 경우, ‘house number’ 값이 있는 경우 또는 ‘on street’ 값이 있는 경우))에 참입니다. | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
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

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Keeps House At As Object Count ƒ | Lives At As Object Count ƒ | Parent Home As Object Count ƒ | Spouse Home As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | 0 | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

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
| Keeps House At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘home is in’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘home is in’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | 다음 모두에 해당하는 경우(‘home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Has Home is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘home is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘home is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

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
| **Parent Home Link** | parentHome: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at a parent's home ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Parent Home is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether parentHome is part of the ontology._ |
| Parent Home Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states parentHome from Subject to Object._ |
| Parent Home From Parent Home Paths Count | 해당 ‘parent home link’ 레코드에 연결된 ‘parent home paths’ 레코드의 개수. | _How many rows of ParentHomePaths make parentHome true between this row's two ends._ |
| Parent Home Holds | 다음 중 하나 이상에 해당하는 경우(‘parent home stated here’ 플래그가 설정된 경우 또는 ‘parent home from parent home paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘parent home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Parent Home is Concluded | 다음 모두에 해당하는 경우(‘parent home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when parentHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Parent Home is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states parentHome and parentHome is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘parent home is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘parent home is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Parent Home is in ƒ | Parent Home Stated Here ƒ | Parent Home From Parent Home Paths Count ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Parent Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Parent Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo lives at a parent's home 3 Market Sq | false | true | — | 0 | — | true | true | — | — | Cleo | 3 Market Sq | false | 0 | 0 |
| Donny lives at a parent's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Donny | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at a parent's home 14 Old Mill Rd | false | true | — | 0 | — | true | true | — | — | Martin | 14 Old Mill Rd | false | 0 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Spouse Home Link** | spouseHome: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at their spouse's home ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Spouse Home is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states spouseHome from Subject to Object._ |
| Spouse Home From Spouse Home Paths Count | 해당 ‘spouse home link’ 레코드에 연결된 ‘spouse home paths’ 레코드의 개수. | _How many rows of SpouseHomePaths make spouseHome true between this row's two ends._ |
| Spouse Home Holds | 다음 중 하나 이상에 해당하는 경우(‘spouse home stated here’ 플래그가 설정된 경우 또는 ‘spouse home from spouse home paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table._ |
| Keeps House At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Spouse Home is Concluded | 다음 모두에 해당하는 경우(‘spouse home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when spouseHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Spouse Home is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states spouseHome and spouseHome is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘spouse home is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘spouse home is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Spouse Home is in ƒ | Spouse Home Stated Here ƒ | Spouse Home From Spouse Home Paths Count ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Spouse Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Spouse Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Clara | 12 Old Mill Rd | false | 0 | 0 |
| Martin lives at their spouse's home 12 Old Mill Rd | false | true | — | 0 | — | true | true | — | true | — | — | Martin | 12 Old Mill Rd | false | 0 | 0 |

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
| **Keeps House At Link** | keepsHouseAt: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ keeps house at ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Keeps House At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether keepsHouseAt is part of the ontology._ |
| Keeps House At Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘keeps house at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states keepsHouseAt from Subject to Object._ |
| Keeps House At From Has Home Links Count | 해당 ‘keeps house at link’ 레코드에 연결된 ‘has home links’ 레코드의 개수. | _How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Links Count | 해당 ‘keeps house at link’ 레코드에 연결된 ‘spouse home links’ 레코드의 개수. | _How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends._ |
| Keeps House At From Spouse Home Paths Count | 해당 ‘keeps house at link’ 레코드에 연결된 ‘spouse home paths’ 레코드의 개수. | _How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends._ |
| Keeps House At Holds | 다음 중 하나 이상에 해당하는 경우(‘keeps house at stated here’ 플래그가 설정된 경우, ‘keeps house at from has home links count’ 값이 0보다 큰 경우, ‘keeps house at from spouse home links count’ 값이 0보다 큰 경우 또는 ‘keeps house at from spouse home paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Keeps House At is Concluded | 다음 모두에 해당하는 경우(‘keeps house at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Keeps House At is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘keeps house at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘keeps house at is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘keeps house at is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Keeps House At is in ƒ | Keeps House At Stated Here ƒ | Keeps House At From Has Home Links Count ƒ | Keeps House At From Spouse Home Links Count ƒ | Keeps House At From Spouse Home Paths Count ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Keeps House At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Keeps House At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara keeps house at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo keeps house at 3 Market Sq | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax keeps house at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | true | true | true | — | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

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
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at ”, 이어서 ‘object label’. | _The row in words._ |
| Subject | 정의된 속성입니다. | — |
| Object | 정의된 속성입니다. | — |
| Is Stated | 정의된 속성입니다. | — |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | 해당 ‘lives at link’ 레코드에 연결된 ‘has home links’ 레코드의 개수. | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Keeps House At Links Count | 해당 ‘lives at link’ 레코드에 연결된 ‘keeps house at links’ 레코드의 개수. | _How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Links Count | 해당 ‘lives at link’ 레코드에 연결된 ‘parent home links’ 레코드의 개수. | _How many rows of ParentHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Parent Home Paths Count | 해당 ‘lives at link’ 레코드에 연결된 ‘parent home paths’ 레코드의 개수. | _How many rows of ParentHomePaths make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Links Count | 해당 ‘lives at link’ 레코드에 연결된 ‘spouse home links’ 레코드의 개수. | _How many rows of SpouseHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Spouse Home Paths Count | 해당 ‘lives at link’ 레코드에 연결된 ‘spouse home paths’ 레코드의 개수. | _How many rows of SpouseHomePaths make livesAt true between this row's two ends._ |
| Lives At Holds | 다음 중 하나 이상에 해당하는 경우(‘lives at stated here’ 플래그가 설정된 경우, ‘lives at from has home links count’ 값이 0보다 큰 경우, ‘lives at from keeps house at links count’ 값이 0보다 큰 경우, ‘lives at from parent home links count’ 값이 0보다 큰 경우, ‘lives at from parent home paths count’ 값이 0보다 큰 경우, ‘lives at from spouse home links count’ 값이 0보다 큰 경우 또는 ‘lives at from spouse home paths count’ 값이 0보다 큰 경우)에 참입니다. | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | 다음 모두에 해당하는 경우(‘lives at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우)에 참입니다. | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row begins at._ |
| Object Label | 연결된 ‘object’ 레코드의 ‘name’ 값입니다. | _The name of the individual the row ends at._ |
| Lives At is Stated and in | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | 우선순위에 따라 결정됩니다: ‘lives at is concluded’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many conclusions are counted on this row._ |
| Stated Count | 우선순위에 따라 결정됩니다: ‘lives at is stated and in’ 플래그가 설정된 경우에는 1; 그 밖의 경우에는 0. | _How many facts this row states._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Keeps House At Links Count ƒ | Lives At From Parent Home Links Count ƒ | Lives At From Parent Home Paths Count ƒ | Lives At From Spouse Home Links Count ƒ | Lives At From Spouse Home Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |
| Dax lives at 16 Old Mill Rd | false | true | — | 1 | 0 | 0 | 0 | 0 | 0 | true | true | Dax | 16 Old Mill Rd | false | 1 | 0 |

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

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Teaches At is in ƒ | Teaches At Stated Here ƒ | Teaches At From Teaches At Paths Count ƒ | Teaches At Holds ƒ | Teaches At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary | false | true | — | 4 | true | true | Ms. Carter | Bremen Elementary | false | 1 | 0 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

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

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Is Classmate of is in ƒ | Is Classmate of Stated Here ƒ | Symmetric is on ƒ | Is Classmate of Holds Reversed ƒ | Is Classmate of From is Classmate of Links Reversed Count ƒ | Is Classmate of Holds ƒ | Is Classmate of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Classmate of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is classmate of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is classmate of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |
| Dax is classmate of Donny | false | true | — | true | — | 1 | true | true | Dax | Donny | false | 1 | 0 |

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

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Plays At is in ƒ | Plays At Holds ƒ | Plays At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Plays At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Cleo plays at Town Square Bandstand | true | true | true | — | Cleo | Town Square Bandstand | true | 0 | 1 |
| Dax plays at Town Square Bandstand | true | true | true | — | Dax | Town Square Bandstand | true | 0 | 1 |
| Donny plays at Town Square Bandstand | true | true | true | — | Donny | Town Square Bandstand | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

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

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Is Stated | Teaches is in ƒ | Teaches Holds ƒ | Teaches is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Teaches is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches Cleo | true | true | true | — | Ms. Carter | Cleo | true | 0 | 1 |
| Ms. Carter teaches Dax | true | true | true | — | Ms. Carter | Dax | true | 0 | 1 |
| Ms. Carter teaches Donny | true | true | true | — | Ms. Carter | Donny | true | 0 | 1 |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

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
| Is Child of is in | 정의된 속성입니다. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | 정의된 속성입니다. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | 정의된 속성입니다. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | 정의된 속성입니다. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | 정의된 속성입니다. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | 정의된 속성입니다. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | 정의된 속성입니다. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Keeps House At is in | 정의된 속성입니다. | _Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | 정의된 속성입니다. | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Parent Home is in | 정의된 속성입니다. | _Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | 정의된 속성입니다. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Spouse Home is in | 정의된 속성입니다. | _Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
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
| Is Spouse of Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Keeps House At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘keeps house at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of KeepsHouseAtLinks._ |
| Keeps House At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘keeps house at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of KeepsHouseAtLinks._ |
| Lives At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of LivesAtLinks._ |
| Parent Home Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘parent home links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of ParentHomeLinks._ |
| Parent Home Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘parent home links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of ParentHomeLinks._ |
| Plays At Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Spouse Home Links Conclusion Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘spouse home links’ 레코드의 총 ‘conclusion count’. | _How many conclusions are counted on this row, over every row of SpouseHomeLinks._ |
| Spouse Home Links Stated Count | 해당 ‘reasoning’ 레코드에 연결된 모든 ‘spouse home links’ 레코드의 총 ‘stated count’. | _How many facts this row states, over every row of SpouseHomeLinks._ |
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
| Count of Stated Facts | 다음과 같이 계산됩니다: ‘attends links stated count’ 더하기 ‘has home links stated count’ 더하기 ‘individuals stated count’ 더하기 ‘is ancestor of links stated count’ 더하기 ‘is classmate of links stated count’ 더하기 ‘is friend of links stated count’ 더하기 ‘is grandparent of links stated count’ 더하기 ‘is parent of links stated count’ 더하기 ‘is sibling of links stated count’ 더하기 ‘is spouse of links stated count’ 더하기 ‘keeps house at links stated count’ 더하기 ‘lives at links stated count’ 더하기 ‘parent home links stated count’ 더하기 ‘plays at links stated count’ 더하기 ‘spouse home links stated count’ 더하기 ‘teaches at links stated count’ 더하기 ‘teaches links stated count’. | _How many facts are stated._ |
| Count of Conclusions | 다음과 같이 계산됩니다: ‘attends links conclusion count’ 더하기 ‘has home links conclusion count’ 더하기 ‘individuals conclusion count’ 더하기 ‘is ancestor of links conclusion count’ 더하기 ‘is classmate of links conclusion count’ 더하기 ‘is friend of links conclusion count’ 더하기 ‘is grandparent of links conclusion count’ 더하기 ‘is parent of links conclusion count’ 더하기 ‘is sibling of links conclusion count’ 더하기 ‘is spouse of links conclusion count’ 더하기 ‘keeps house at links conclusion count’ 더하기 ‘lives at links conclusion count’ 더하기 ‘parent home links conclusion count’ 더하기 ‘plays at links conclusion count’ 더하기 ‘spouse home links conclusion count’ 더하기 ‘teaches at links conclusion count’ 더하기 ‘teaches links conclusion count’. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | 다음과 같이 계산됩니다: ‘individuals contradiction count’ 더하기 ‘is parent of links contradiction count’. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 다음과 같이 계산됩니다: 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | 다음 모두에 해당하는 경우(‘count of contradictions’ 값이 0인 경우 및 ‘count of violations’ 값이 0인 경우)에 참입니다. | _TRUE when nothing that must not hold does._ |
| Count of Unsatisfiable Classes | 다음과 같이 계산됩니다: 0. | _How many classes can have no member (each a kind of two disjoint classes)._ |

<details open>
<summary>예시 데이터</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Keeps House At is in | Lives At is in | Parent Home is in | Plays At is in | Spouse Home is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Keeps House At Links Conclusion Count ƒ | Keeps House At Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Parent Home Links Conclusion Count ƒ | Parent Home Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Spouse Home Links Conclusion Count ƒ | Spouse Home Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ | Count of Unsatisfiable Classes ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | true | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2027-01-01T19:39:48+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 2 | 2 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 8 | 0 | 8 | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 1 | 0 | 0 | 4 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 50 | 51 | 0 | 0 | true | 0 |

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
| **Spouse Home Path** | spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ lives at their spouse's home ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes isSpouseOf true._ |
| Lower | 정의된 속성입니다. | _The row that makes hasHome true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the path begins: who the isSpouseOf fact is said of._ |
| Middle | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the isSpouseOf fact ends._ |
| Lower Start | 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. | _Where the hasHome fact begins._ |
| Path End | 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘spouse of holds’에 해당하는 경우에 참입니다. | _Whether the isSpouseOf fact holds._ |
| Lower Holds | 연결된 ‘lower’ 레코드가 ‘home holds’ 항목이 있는 경우에 참입니다. | _Whether the hasHome fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | 연결된 ‘path start’ 레코드가 ‘has no home stated’에 해당하는 경우에 참입니다. | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우, ‘lower holds’ 플래그가 설정된 경우 및 ‘start is has no home stated’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Spouse Home is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether spouseHome is part of the ontology._ |
| Spouse Home Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘spouse home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states spouseHome from PathStart to PathEnd._ |
| Keeps House At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether keepsHouseAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Keeps House At Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path begins at._ |
| Middle Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path passes through._ |
| Path End Label | 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Spouse Home is in ƒ | Spouse Home Holds ƒ | Keeps House At is in ƒ | Subproperty is on ƒ | Keeps House At Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at their spouse's home 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Martin lives at their spouse's home 12 Old Mill Rd through Clara | Martin | Clara | Clara | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | true | — | Martin | Clara | 12 Old Mill Rd |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

| 용어 | 설명 | 부연 설명 |
|------|-------------|-------------------|
| **Parent Home Path** | parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do. | — |
| Name | 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ lives at a parent's home ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. | _The row in words._ |
| Upper | 정의된 속성입니다. | _The row that makes isChildOf true._ |
| Lower | 정의된 속성입니다. | _The row that makes keepsHouseAt true._ |
| Path Start | 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. | _Where the path begins: who the isChildOf fact is said of._ |
| Middle | 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. | _Where the isChildOf fact ends._ |
| Lower Start | 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. | _Where the keepsHouseAt fact begins._ |
| Path End | 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. | _Where the path ends: what the keepsHouseAt fact links to._ |
| Upper Holds | 연결된 ‘upper’ 레코드가 ‘child of holds reversed’에 해당하는 경우에 참입니다. | _Whether the isChildOf fact holds._ |
| Lower Holds | 연결된 ‘lower’ 레코드가 ‘keeps house at holds’에 해당하는 경우에 참입니다. | _Whether the keepsHouseAt fact holds._ |
| Reasoning | 정의된 속성입니다. | _The row of Reasoning this row reads its switches from._ |
| Meets | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | 연결된 ‘path start’ 레코드가 ‘child at home’에 해당하는 경우에 참입니다. | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우, ‘lower holds’ 플래그가 설정된 경우 및 ‘start is child at home’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Parent Home is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether parentHome is part of the ontology._ |
| Parent Home Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘parent home is in’ 플래그가 설정된 경우)에 참입니다. | _TRUE when this row states parentHome from PathStart to PathEnd._ |
| Lives At is in | 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. | _Whether livesAt is part of the ontology._ |
| Subproperty is on | 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘parent home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우)에 참입니다. | _TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path begins at._ |
| Middle Label | 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. | _The name of the individual the path passes through._ |
| Path End Label | 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. | _The name of the individual the path ends at._ |

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Parent Home is in ƒ | Parent Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny lives at a parent's home 12 Old Mill Rd through Martin | Donny | Martin | Martin | Home12OldMillRd | true | true | true | true | — | — | true | — | true | true | — | Donny | Martin | 12 Old Mill Rd |
| Cleo lives at a parent's home 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter | 3 Market Sq |
| Rory lives at a parent's home 3 Market Sq through Ms. Carter | Rory | MsCarter | MsCarter | Home3MarketSq | true | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter | 3 Market Sq |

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

<details open>
<summary>예시 데이터</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Teaches At is in ƒ | Teaches At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Ms. Carter teaches at Bremen Elementary through Cleo | MsCarter | Cleo | Cleo | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Cleo | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Dax | MsCarter | Dax | Dax | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Dax | Bremen Elementary |
| Ms. Carter teaches at Bremen Elementary through Donny | MsCarter | Donny | Donny | BremenElementary | true | true | true | true | true | true | true | Ms. Carter | Donny | Bremen Elementary |

_ƒ 표시는 계산된 열을 나타냅니다._

</details>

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
| Kind | 정의된 속성입니다. | _disjoint, disjoint-classes, closure, irreflexive or asymmetric._ |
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
| **ERB Class Check** | What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either. | — |
| Kind | 정의된 속성입니다. | _unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known)._ |
| Class | 정의된 속성입니다. | _The class._ |
| Terms | 정의된 속성입니다. | _unsatisfiable: the disjoint classes it is a kind of, two by two._ |
| Table Name | 정의된 속성입니다. | _The table whose rows say it._ |
| Flag Field | 정의된 속성입니다. | _The yes/no field that is TRUE on a row that says it._ |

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
| Not in | 정의된 속성입니다. | _The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement)._ |
| Union of | 정의된 속성입니다. | _The classes a member is of at least one of (comma-separated)._ |
| All Values From | 정의된 속성입니다. | _The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed._ |

<details open>
<summary>예시 데이터</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in | Union of | All Values From |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — | — | — |

</details>

## 2 사실 유형

- **is parent of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is friend of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **has home link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is spouse of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **parent home link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **spouse home link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **attends link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is ancestor of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **keeps house at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is grandparent of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is sibling of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **lives at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **teaches at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is classmate of links** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **plays at link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **teaches link** 레코드는 **individual** 레코드를 하나 참조할 수 있습니다
- **is grandparent of paths** 레코드는 **is parent of links** 레코드를 하나 참조할 수 있습니다
- **spouse home path** 레코드는 **is spouse of links** 레코드를 하나 참조할 수 있습니다
- **spouse home path** 레코드는 **has home link** 레코드를 하나 참조할 수 있습니다
- **parent home path** 레코드는 **is parent of links** 레코드를 하나 참조할 수 있습니다
- **parent home path** 레코드는 **keeps house at link** 레코드를 하나 참조할 수 있습니다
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
| **DR-57 Keeps House At As Object Count** | ‘individual’ 레코드의 ‘keeps house at as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘keeps house at links’ 레코드 중 ‘keeps house at holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-58 Lives At As Object Count** | ‘individual’ 레코드의 ‘lives at as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘lives at links’ 레코드 중 ‘lives at holds’ 조건에 해당하는 것의 개수입니다. |
| **DR-59 Parent Home As Object Count** | ‘individual’ 레코드의 ‘parent home as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘parent home links’ 레코드 중 ‘parent home holds’에 해당하는 것의 개수입니다. |
| **DR-60 Spouse Home As Object Count** | ‘individual’ 레코드의 ‘spouse home as object count’ 값은 해당 ‘individual’ 레코드에 연결된 ‘spouse home links’ 레코드 중 ‘spouse home holds’에 해당하는 것의 개수입니다. |
| **DR-61 Is House by Domain** | 다음 모두에 해당하는 경우(‘domain range is on’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘has home as object count’ 값이 0보다 큰 경우, ‘keeps house at as object count’ 값이 0보다 큰 경우, ‘lives at as object count’ 값이 0보다 큰 경우, ‘parent home as object count’ 값이 0보다 큰 경우, ‘spouse home as object count’ 값이 0보다 큰 경우, ‘house number’ 값이 있는 경우 또는 ‘on street’ 값이 있는 경우)), ‘individual’ 레코드는 ‘house by domain’에 해당하는 것으로 간주됩니다. |
| **DR-62 House Class is in** | ‘individual’ 레코드의 ‘house class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-63 Is House** | 다음 모두에 해당하는 경우(‘house class is in’ 플래그가 설정된 경우 및 다음 중 하나 이상에 해당하는 경우(‘stated house’ 플래그가 설정된 경우 또는 ‘house by domain’ 플래그가 설정된 경우)), ‘individual’ 레코드는 ‘house’에 해당하는 것으로 간주됩니다. |
| **DR-64 Juggles Class is in** | ‘individual’ 레코드의 ‘juggles class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-65 Is Juggles** | 다음 모두에 해당하는 경우(‘juggles class is in’ 플래그가 설정된 경우 및 다음 모두에 해당하는 경우(‘is juggler’, 이어서 빈 문자열 값이 있는 경우 및 ‘is juggler’ 값이 참인 경우)), ‘individual’ 레코드는 ‘juggles’에 해당하는 것으로 간주됩니다. |
| **DR-66 Teacher Class is in** | ‘individual’ 레코드의 ‘teacher class is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-67 Is Teacher** | 다음 모두에 해당하는 경우(‘teacher class is in’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘teacher’에 해당하는 것으로 간주됩니다. |
| **DR-68 Is Bandstand Concluded** | 다음 모두에 해당하는 경우(‘bandstand’ 플래그가 설정된 경우 및 ‘stated bandstand’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘bandstand concluded’에 해당하는 것으로 간주됩니다. |
| **DR-69 Is Building Concluded** | 다음 모두에 해당하는 경우(‘building’ 플래그가 설정된 경우 및 ‘stated building’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘building concluded’에 해당하는 것으로 간주됩니다. |
| **DR-70 Is Child At Home Concluded** | 다음 모두에 해당하는 경우(‘child at home’ 플래그가 설정된 경우 및 ‘stated child at home’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘child at home concluded’에 해당하는 것으로 간주됩니다. |
| **DR-71 Is Has No Home Stated Concluded** | 다음 모두에 해당하는 경우(‘has no home stated’ 플래그가 설정된 경우 및 ‘stated has no home stated’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘has no home stated concluded’에 해당하는 것으로 간주됩니다. |
| **DR-72 Is House Concluded** | 다음 모두에 해당하는 경우(‘house’ 플래그가 설정된 경우 및 ‘stated house’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘house concluded’에 해당하는 것으로 간주됩니다. |
| **DR-73 Is Person Concluded** | 다음 모두에 해당하는 경우(‘person’ 플래그가 설정된 경우 및 ‘stated person’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘person concluded’에 해당하는 것으로 간주됩니다. |
| **DR-74 Is School Concluded** | 다음 모두에 해당하는 경우(‘school’ 플래그가 설정된 경우 및 ‘stated school’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘school concluded’에 해당하는 것으로 간주됩니다. |
| **DR-75 Is Student Concluded** | 다음 모두에 해당하는 경우(‘student’ 플래그가 설정된 경우 및 ‘stated student’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘student concluded’에 해당하는 것으로 간주됩니다. |
| **DR-76 Is Teacher Concluded** | 다음 모두에 해당하는 경우(‘teacher’ 플래그가 설정된 경우 및 ‘stated teacher’ 플래그가 설정되지 않은 경우), ‘individual’ 레코드는 ‘teacher concluded’에 해당하는 것으로 간주됩니다. |
| **DR-77 Disjoint is on** | ‘individual’ 레코드의 ‘disjoint is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-78 Is House and Person** | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘house’ 플래그가 설정된 경우 및 ‘person’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘house and person’에 해당하는 것으로 간주됩니다. |
| **DR-79 Is Stated Bandstand and in** | 다음 모두에 해당하는 경우(‘stated bandstand’ 플래그가 설정된 경우 및 ‘bandstand class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated bandstand and in’에 해당하는 것으로 간주됩니다. |
| **DR-80 Is Stated Building and in** | 다음 모두에 해당하는 경우(‘stated building’ 플래그가 설정된 경우 및 ‘building class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated building and in’에 해당하는 것으로 간주됩니다. |
| **DR-81 Is Stated Child At Home and in** | 다음 모두에 해당하는 경우(‘stated child at home’ 플래그가 설정된 경우 및 ‘child at home class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated child at home and in’에 해당하는 것으로 간주됩니다. |
| **DR-82 Is Stated Has No Home Stated and in** | 다음 모두에 해당하는 경우(‘stated has no home stated’ 플래그가 설정된 경우 및 ‘no home stated class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated has no home stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-83 Is Stated House and in** | 다음 모두에 해당하는 경우(‘stated house’ 플래그가 설정된 경우 및 ‘house class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated house and in’에 해당하는 것으로 간주됩니다. |
| **DR-84 Is Stated Person and in** | 다음 모두에 해당하는 경우(‘stated person’ 플래그가 설정된 경우 및 ‘person class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated person and in’에 해당하는 것으로 간주됩니다. |
| **DR-85 Is Stated School and in** | 다음 모두에 해당하는 경우(‘stated school’ 플래그가 설정된 경우 및 ‘school class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated school and in’에 해당하는 것으로 간주됩니다. |
| **DR-86 Is Stated Student and in** | 다음 모두에 해당하는 경우(‘stated student’ 플래그가 설정된 경우 및 ‘student class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated student and in’에 해당하는 것으로 간주됩니다. |
| **DR-87 Is Stated Teacher and in** | 다음 모두에 해당하는 경우(‘stated teacher’ 플래그가 설정된 경우 및 ‘teacher class is in’ 플래그가 설정된 경우), ‘individual’ 레코드는 ‘stated teacher and in’에 해당하는 것으로 간주됩니다. |
| **DR-88 Conclusion Count** | ‘individual’ 레코드의 ‘conclusion count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘bandstand concluded’ 플래그가 설정된 경우, ‘big school’ 플래그가 설정된 경우, ‘big school student’ 플래그가 설정된 경우, ‘building concluded’ 플래그가 설정된 경우, ‘child at home concluded’ 플래그가 설정된 경우, ‘empty building’ 플래그가 설정된 경우, ‘has no home stated concluded’ 플래그가 설정된 경우, ‘house concluded’ 플래그가 설정된 경우, ‘juggles’ 플래그가 설정된 경우, ‘not a parent’ 플래그가 설정된 경우, ‘person concluded’ 플래그가 설정된 경우, ‘school concluded’ 플래그가 설정된 경우, ‘student concluded’ 플래그가 설정된 경우 및 ‘teacher concluded’ 플래그가 설정된 경우). |
| **DR-89 Contradiction Count** | ‘individual’ 레코드의 ‘contradiction count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘house and person’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-90 Stated Count** | ‘individual’ 레코드의 ‘stated count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘stated bandstand and in’ 플래그가 설정된 경우, ‘stated building and in’ 플래그가 설정된 경우, ‘stated child at home and in’ 플래그가 설정된 경우, ‘stated has no home stated and in’ 플래그가 설정된 경우, ‘stated house and in’ 플래그가 설정된 경우, ‘stated person and in’ 플래그가 설정된 경우, ‘stated school and in’ 플래그가 설정된 경우, ‘stated student and in’ 플래그가 설정된 경우, ‘stated teacher and in’ 플래그가 설정된 경우, ‘has favorite color’ 값이 있는 경우, ‘has grade level’ 값이 있는 경우, ‘has role’ 값이 있는 경우, ‘house number’ 값이 있는 경우, ‘is juggler’, 이어서 빈 문자열 값이 있는 경우 및 ‘on street’ 값이 있는 경우). |
| **DR-91 Name** | ‘is parent of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is parent of ”, 이어서 ‘object label’. |
| **DR-92 Is Child of is in** | ‘is parent of links’ 레코드의 ‘is child of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘child of is in’에 해당하는 경우에 참입니다. |
| **DR-93 Is Parent of is in** | ‘is parent of links’ 레코드의 ‘is parent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘parent of is in’에 해당하는 경우에 참입니다. |
| **DR-94 Inverse is on** | ‘is parent of links’ 레코드의 ‘inverse is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-95 Is Child of Holds Reversed** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우)), ‘is parent of links’ 레코드는 ‘child of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-96 Is Parent of Holds** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)), ‘is parent of links’ 레코드는 ‘parent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-97 Is Ancestor of is in** | ‘is parent of links’ 레코드의 ‘is ancestor of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. |
| **DR-98 Subproperty is on** | ‘is parent of links’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-99 Is Ancestor of Holds** | 다음 중 하나 이상에 해당하는 경우(다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우) 또는 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우, ‘ancestor of is in’ 플래그가 설정된 경우, ‘child of is in’ 플래그가 설정된 경우, ‘parent of is in’ 플래그가 설정된 경우, ‘inverse is on’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우)), ‘is parent of links’ 레코드는 ‘ancestor of holds’에 해당하는 것으로 간주됩니다. |
| **DR-100 Is Child of is Concluded Reversed** | 다음 모두에 해당하는 경우(‘child of holds reversed’ 플래그가 설정된 경우 및 ‘stated as inverse’ 플래그가 설정되지 않은 경우), ‘is parent of links’ 레코드는 ‘child of is concluded reversed’에 해당하는 것으로 간주됩니다. |
| **DR-101 Is Parent of is Concluded** | 다음 모두에 해당하는 경우(‘parent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is parent of links’ 레코드는 ‘parent of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-102 Is Parent of Meets is Spouse of Count** | ‘is parent of links’ 레코드의 ‘is parent of meets is spouse of count’ 값은 해당 ‘is parent of links’ 레코드에 연결된 ‘is spouse of links’ 레코드의 개수입니다. |
| **DR-103 Disjoint is on** | ‘is parent of links’ 레코드의 ‘disjoint is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-104 Is Parent of Clashes is Spouse of** | 다음 모두에 해당하는 경우(‘disjoint is on’ 플래그가 설정된 경우, ‘parent of holds’ 플래그가 설정된 경우 및 ‘is parent of meets is spouse of count’ 값이 0보다 큰 경우), ‘is parent of links’ 레코드는 ‘parent of clashes is spouse of’에 해당하는 것으로 간주됩니다. |
| **DR-105 Subject Label** | ‘is parent of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-106 Object Label** | ‘is parent of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-107 Is Child of is Stated and in** | 다음 모두에 해당하는 경우(‘stated as inverse’ 플래그가 설정된 경우 및 ‘child of is in’ 플래그가 설정된 경우), ‘is parent of links’ 레코드는 ‘child of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-108 Is Parent of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent of is in’ 플래그가 설정된 경우), ‘is parent of links’ 레코드는 ‘parent of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-109 Conclusion Count** | ‘is parent of links’ 레코드의 ‘conclusion count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is concluded reversed’ 플래그가 설정된 경우 및 ‘parent of is concluded’ 플래그가 설정된 경우). |
| **DR-110 Contradiction Count** | ‘is parent of links’ 레코드의 ‘contradiction count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘parent of clashes is spouse of’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-111 Stated Count** | ‘is parent of links’ 레코드의 ‘stated count’ 값은 다음과 같이 계산됩니다: 다음 경우 중 해당하는 경우의 개수(‘child of is stated and in’ 플래그가 설정된 경우 및 ‘parent of is stated and in’ 플래그가 설정된 경우). |
| **DR-112 Name** | ‘is friend of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is friend of ”, 이어서 ‘object label’. |
| **DR-113 Is Friend of is in** | ‘is friend of links’ 레코드의 ‘is friend of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘friend of is in’에 해당하는 경우에 참입니다. |
| **DR-114 Is Friend of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우), ‘is friend of links’ 레코드는 ‘friend of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-115 Symmetric is on** | ‘is friend of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-116 Is Friend of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘friend of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is friend of links’ 레코드는 ‘friend of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-117 Is Friend of From is Friend of Links Reversed Count** | ‘is friend of links’ 레코드의 ‘is friend of from is friend of links reversed count’ 값은 해당 ‘is friend of links’ 레코드에 연결된 ‘is friend of links’ 레코드의 개수입니다. |
| **DR-118 Is Friend of Holds** | 다음 중 하나 이상에 해당하는 경우(‘friend of stated here’ 플래그가 설정된 경우 또는 ‘is friend of from is friend of links reversed count’ 값이 0보다 큰 경우), ‘is friend of links’ 레코드는 ‘friend of holds’에 해당하는 것으로 간주됩니다. |
| **DR-119 Is Friend of is Concluded** | 다음 모두에 해당하는 경우(‘friend of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is friend of links’ 레코드는 ‘friend of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-120 Subject Label** | ‘is friend of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-121 Object Label** | ‘is friend of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-122 Is Friend of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘friend of is in’ 플래그가 설정된 경우), ‘is friend of links’ 레코드는 ‘friend of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-123 Conclusion Count** | ‘is friend of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘friend of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-124 Stated Count** | ‘is friend of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘friend of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-125 Name** | ‘has home link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ has home ”, 이어서 ‘object label’. |
| **DR-126 Has Home is in** | ‘has home link’ 레코드의 ‘has home is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘home is in’ 항목이 있는 경우에 참입니다. |
| **DR-127 Has Home Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우), ‘has home link’ 레코드는 ‘home holds’ 항목이 있는 것으로 간주됩니다. |
| **DR-128 Keeps House At is in** | ‘has home link’ 레코드의 ‘keeps house at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-129 Subproperty is on** | ‘has home link’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-130 Keeps House At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘home is in’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘has home link’ 레코드는 ‘keeps house at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-131 Lives At is in** | ‘has home link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-132 Lives At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘home is in’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘has home link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-133 Has Home is Concluded** | 다음 모두에 해당하는 경우(‘home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘has home link’ 레코드는 ‘home is concluded’ 항목이 있는 것으로 간주됩니다. |
| **DR-134 Subject Label** | ‘has home link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-135 Object Label** | ‘has home link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-136 Has Home is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘home is in’ 플래그가 설정된 경우), ‘has home link’ 레코드는 ‘home is stated and in’ 항목이 있는 것으로 간주됩니다. |
| **DR-137 Conclusion Count** | ‘has home link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘home is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-138 Stated Count** | ‘has home link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘home is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-139 Name** | ‘is spouse of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is spouse of ”, 이어서 ‘object label’. |
| **DR-140 Is Spouse of is in** | ‘is spouse of links’ 레코드의 ‘is spouse of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘spouse of is in’에 해당하는 경우에 참입니다. |
| **DR-141 Is Spouse of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우), ‘is spouse of links’ 레코드는 ‘spouse of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-142 Symmetric is on** | ‘is spouse of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-143 Is Spouse of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘spouse of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is spouse of links’ 레코드는 ‘spouse of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-144 Is Spouse of From is Spouse of Links Reversed Count** | ‘is spouse of links’ 레코드의 ‘is spouse of from is spouse of links reversed count’ 값은 해당 ‘is spouse of links’ 레코드에 연결된 ‘is spouse of links’ 레코드의 개수입니다. |
| **DR-145 Is Spouse of Holds** | 다음 중 하나 이상에 해당하는 경우(‘spouse of stated here’ 플래그가 설정된 경우 또는 ‘is spouse of from is spouse of links reversed count’ 값이 0보다 큰 경우), ‘is spouse of links’ 레코드는 ‘spouse of holds’에 해당하는 것으로 간주됩니다. |
| **DR-146 Is Spouse of is Concluded** | 다음 모두에 해당하는 경우(‘spouse of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is spouse of links’ 레코드는 ‘spouse of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-147 Subject Label** | ‘is spouse of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-148 Object Label** | ‘is spouse of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-149 Is Spouse of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse of is in’ 플래그가 설정된 경우), ‘is spouse of links’ 레코드는 ‘spouse of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-150 Conclusion Count** | ‘is spouse of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-151 Stated Count** | ‘is spouse of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-152 Name** | ‘parent home link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at a parent's home ”, 이어서 ‘object label’. |
| **DR-153 Parent Home is in** | ‘parent home link’ 레코드의 ‘parent home is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-154 Parent Home Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent home is in’ 플래그가 설정된 경우), ‘parent home link’ 레코드는 ‘parent home stated here’에 해당하는 것으로 표시됩니다. |
| **DR-155 Parent Home From Parent Home Paths Count** | ‘parent home link’ 레코드의 ‘parent home from parent home paths count’ 값은 해당 ‘parent home link’ 레코드에 연결된 ‘parent home paths’ 레코드의 개수입니다. |
| **DR-156 Parent Home Holds** | 다음 중 하나 이상에 해당하는 경우(‘parent home stated here’ 플래그가 설정된 경우 또는 ‘parent home from parent home paths count’ 값이 0보다 큰 경우), ‘parent home link’ 레코드는 ‘parent home holds’에 해당하는 것으로 표시됩니다. |
| **DR-157 Lives At is in** | ‘parent home link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-158 Subproperty is on** | ‘parent home link’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-159 Lives At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘parent home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘parent home link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-160 Parent Home is Concluded** | 다음 모두에 해당하는 경우(‘parent home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘parent home link’ 레코드는 ‘parent home is concluded’에 해당하는 것으로 표시됩니다. |
| **DR-161 Subject Label** | ‘parent home link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-162 Object Label** | ‘parent home link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-163 Parent Home is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘parent home is in’ 플래그가 설정된 경우), ‘parent home link’ 레코드는 ‘parent home is stated and in’에 해당하는 것으로 표시됩니다. |
| **DR-164 Conclusion Count** | ‘parent home link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘parent home is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-165 Stated Count** | ‘parent home link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘parent home is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-166 Name** | ‘spouse home link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at their spouse's home ”, 이어서 ‘object label’. |
| **DR-167 Spouse Home is in** | ‘spouse home link’ 레코드의 ‘spouse home is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-168 Spouse Home Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse home is in’ 플래그가 설정된 경우), ‘spouse home link’ 레코드는 ‘spouse home stated here’에 해당하는 것으로 표시됩니다. |
| **DR-169 Spouse Home From Spouse Home Paths Count** | ‘spouse home link’ 레코드의 ‘spouse home from spouse home paths count’ 값은 해당 ‘spouse home link’ 레코드에 연결된 ‘spouse home paths’ 레코드의 개수입니다. |
| **DR-170 Spouse Home Holds** | 다음 중 하나 이상에 해당하는 경우(‘spouse home stated here’ 플래그가 설정된 경우 또는 ‘spouse home from spouse home paths count’ 값이 0보다 큰 경우), ‘spouse home link’ 레코드는 ‘spouse home holds’에 해당하는 것으로 표시됩니다. |
| **DR-171 Keeps House At is in** | ‘spouse home link’ 레코드의 ‘keeps house at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-172 Subproperty is on** | ‘spouse home link’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-173 Keeps House At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘spouse home link’ 레코드는 ‘keeps house at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-174 Lives At is in** | ‘spouse home link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-175 Lives At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘spouse home link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-176 Spouse Home is Concluded** | 다음 모두에 해당하는 경우(‘spouse home holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘spouse home link’ 레코드는 ‘spouse home is concluded’에 해당하는 것으로 표시됩니다. |
| **DR-177 Subject Label** | ‘spouse home link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-178 Object Label** | ‘spouse home link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-179 Spouse Home is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘spouse home is in’ 플래그가 설정된 경우), ‘spouse home link’ 레코드는 ‘spouse home is stated and in’에 해당하는 것으로 표시됩니다. |
| **DR-180 Conclusion Count** | ‘spouse home link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse home is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-181 Stated Count** | ‘spouse home link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘spouse home is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-182 Name** | ‘attends link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ attends ”, 이어서 ‘object label’. |
| **DR-183 Attends is in** | ‘attends link’ 레코드의 ‘attends is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-184 Attends Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우), ‘attends link’ 레코드는 ‘attends holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-185 Subject is Student** | ‘attends link’ 레코드의 ‘subject is student’ 값은 연결된 ‘subject’ 레코드가 ‘student’에 해당하는 경우에 참입니다. |
| **DR-186 Object is Big School** | ‘attends link’ 레코드의 ‘object is big school’ 값은 연결된 ‘object’ 레코드가 ‘big school’에 해당하는 경우에 참입니다. |
| **DR-187 Attends is Concluded** | 다음 모두에 해당하는 경우(‘attends holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘attends link’ 레코드는 ‘attends is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-188 Subject Label** | ‘attends link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-189 Object Label** | ‘attends link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-190 Attends is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘attends is in’ 플래그가 설정된 경우), ‘attends link’ 레코드는 ‘attends is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-191 Conclusion Count** | ‘attends link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘attends is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-192 Stated Count** | ‘attends link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘attends is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-193 Name** | ‘is ancestor of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is ancestor of ”, 이어서 ‘object label’. |
| **DR-194 Is Ancestor of is in** | ‘is ancestor of links’ 레코드의 ‘is ancestor of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘ancestor of is in’에 해당하는 경우에 참입니다. |
| **DR-195 Is Ancestor of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-196 Is Ancestor of From is Parent of Links Count** | ‘is ancestor of links’ 레코드의 ‘is ancestor of from is parent of links count’ 값은 해당 ‘is ancestor of links’ 레코드에 연결된 ‘is parent of links’ 레코드의 개수입니다. |
| **DR-197 Holds Directly** | 다음 중 하나 이상에 해당하는 경우(‘ancestor of stated here’ 플래그가 설정된 경우 또는 ‘is ancestor of from is parent of links count’ 값이 0보다 큰 경우), ‘is ancestor of links’ 레코드는 ‘holds directly’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-198 Is Ancestor of Reach Count** | ‘is ancestor of links’ 레코드의 ‘is ancestor of reach count’ 값은 해당 ‘is ancestor of links’ 레코드에 연결된 ‘vw is ancestor of links closure where holds directly’ 레코드의 개수입니다. |
| **DR-199 Transitive is on** | ‘is ancestor of links’ 레코드의 ‘transitive is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-200 Is Ancestor of Holds** | 다음 중 하나 이상에 해당하는 경우(‘holds directly’ 플래그가 설정된 경우 또는 다음 모두에 해당하는 경우(‘transitive is on’ 플래그가 설정된 경우 및 ‘is ancestor of reach count’ 값이 0보다 큰 경우)), ‘is ancestor of links’ 레코드는 ‘ancestor of holds’에 해당하는 것으로 간주됩니다. |
| **DR-201 Is Ancestor of is Concluded** | 다음 모두에 해당하는 경우(‘ancestor of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-202 Subject Label** | ‘is ancestor of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-203 Object Label** | ‘is ancestor of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-204 Is Ancestor of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘ancestor of is in’ 플래그가 설정된 경우), ‘is ancestor of links’ 레코드는 ‘ancestor of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-205 Conclusion Count** | ‘is ancestor of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘ancestor of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-206 Stated Count** | ‘is ancestor of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘ancestor of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-207 Name** | ‘keeps house at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ keeps house at ”, 이어서 ‘object label’. |
| **DR-208 Keeps House At is in** | ‘keeps house at link’ 레코드의 ‘keeps house at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-209 Keeps House At Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘keeps house at is in’ 플래그가 설정된 경우), ‘keeps house at link’ 레코드는 ‘keeps house at stated here’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-210 Keeps House At From Has Home Links Count** | ‘keeps house at link’ 레코드의 ‘keeps house at from has home links count’ 값은 해당 ‘keeps house at link’ 레코드에 연결된 ‘has home links’ 레코드의 개수입니다. |
| **DR-211 Keeps House At From Spouse Home Links Count** | ‘keeps house at link’ 레코드의 ‘keeps house at from spouse home links count’ 값은 해당 ‘keeps house at link’ 레코드에 연결된 ‘spouse home links’ 레코드의 개수입니다. |
| **DR-212 Keeps House At From Spouse Home Paths Count** | ‘keeps house at link’ 레코드의 ‘keeps house at from spouse home paths count’ 값은 해당 ‘keeps house at link’ 레코드에 연결된 ‘spouse home paths’ 레코드의 개수입니다. |
| **DR-213 Keeps House At Holds** | 다음 중 하나 이상에 해당하는 경우(‘keeps house at stated here’ 플래그가 설정된 경우, ‘keeps house at from has home links count’ 값이 0보다 큰 경우, ‘keeps house at from spouse home links count’ 값이 0보다 큰 경우 또는 ‘keeps house at from spouse home paths count’ 값이 0보다 큰 경우), ‘keeps house at link’ 레코드는 ‘keeps house at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-214 Lives At is in** | ‘keeps house at link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-215 Subproperty is on** | ‘keeps house at link’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-216 Lives At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘keeps house at link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-217 Keeps House At is Concluded** | 다음 모두에 해당하는 경우(‘keeps house at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘keeps house at link’ 레코드는 ‘keeps house at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-218 Subject Label** | ‘keeps house at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-219 Object Label** | ‘keeps house at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-220 Keeps House At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘keeps house at is in’ 플래그가 설정된 경우), ‘keeps house at link’ 레코드는 ‘keeps house at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-221 Conclusion Count** | ‘keeps house at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘keeps house at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-222 Stated Count** | ‘keeps house at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘keeps house at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-223 Name** | ‘is grandparent of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is grandparent of ”, 이어서 ‘object label’. |
| **DR-224 Is Grandparent of is in** | ‘is grandparent of links’ 레코드의 ‘is grandparent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. |
| **DR-225 Is Grandparent of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-226 Is Grandparent of From is Grandparent of Paths Count** | ‘is grandparent of links’ 레코드의 ‘is grandparent of from is grandparent of paths count’ 값은 해당 ‘is grandparent of links’ 레코드에 연결된 ‘is grandparent of paths’ 레코드의 개수입니다. |
| **DR-227 Is Grandparent of Holds** | 다음 중 하나 이상에 해당하는 경우(‘grandparent of stated here’ 플래그가 설정된 경우 또는 ‘is grandparent of from is grandparent of paths count’ 값이 0보다 큰 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-228 Is Grandparent of is Concluded** | 다음 모두에 해당하는 경우(‘grandparent of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-229 Subject Label** | ‘is grandparent of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-230 Object Label** | ‘is grandparent of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-231 Is Grandparent of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of links’ 레코드는 ‘grandparent of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-232 Conclusion Count** | ‘is grandparent of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘grandparent of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-233 Stated Count** | ‘is grandparent of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘grandparent of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-234 Name** | ‘is sibling of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is sibling of ”, 이어서 ‘object label’. |
| **DR-235 Is Sibling of is in** | ‘is sibling of links’ 레코드의 ‘is sibling of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘sibling of is in’에 해당하는 경우에 참입니다. |
| **DR-236 Is Sibling of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우), ‘is sibling of links’ 레코드는 ‘sibling of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-237 Symmetric is on** | ‘is sibling of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-238 Is Sibling of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘sibling of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is sibling of links’ 레코드는 ‘sibling of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-239 Is Sibling of From is Sibling of Links Reversed Count** | ‘is sibling of links’ 레코드의 ‘is sibling of from is sibling of links reversed count’ 값은 해당 ‘is sibling of links’ 레코드에 연결된 ‘is sibling of links’ 레코드의 개수입니다. |
| **DR-240 Is Sibling of Holds** | 다음 중 하나 이상에 해당하는 경우(‘sibling of stated here’ 플래그가 설정된 경우 또는 ‘is sibling of from is sibling of links reversed count’ 값이 0보다 큰 경우), ‘is sibling of links’ 레코드는 ‘sibling of holds’에 해당하는 것으로 간주됩니다. |
| **DR-241 Is Sibling of is Concluded** | 다음 모두에 해당하는 경우(‘sibling of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is sibling of links’ 레코드는 ‘sibling of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-242 Subject Label** | ‘is sibling of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-243 Object Label** | ‘is sibling of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-244 Is Sibling of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘sibling of is in’ 플래그가 설정된 경우), ‘is sibling of links’ 레코드는 ‘sibling of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-245 Conclusion Count** | ‘is sibling of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘sibling of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-246 Stated Count** | ‘is sibling of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘sibling of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-247 Name** | ‘lives at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ lives at ”, 이어서 ‘object label’. |
| **DR-248 Lives At is in** | ‘lives at link’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-249 Lives At Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우), ‘lives at link’ 레코드는 ‘lives at stated here’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-250 Lives At From Has Home Links Count** | ‘lives at link’ 레코드의 ‘lives at from has home links count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘has home links’ 레코드의 개수입니다. |
| **DR-251 Lives At From Keeps House At Links Count** | ‘lives at link’ 레코드의 ‘lives at from keeps house at links count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘keeps house at links’ 레코드의 개수입니다. |
| **DR-252 Lives At From Parent Home Links Count** | ‘lives at link’ 레코드의 ‘lives at from parent home links count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘parent home links’ 레코드의 개수입니다. |
| **DR-253 Lives At From Parent Home Paths Count** | ‘lives at link’ 레코드의 ‘lives at from parent home paths count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘parent home paths’ 레코드의 개수입니다. |
| **DR-254 Lives At From Spouse Home Links Count** | ‘lives at link’ 레코드의 ‘lives at from spouse home links count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘spouse home links’ 레코드의 개수입니다. |
| **DR-255 Lives At From Spouse Home Paths Count** | ‘lives at link’ 레코드의 ‘lives at from spouse home paths count’ 값은 해당 ‘lives at link’ 레코드에 연결된 ‘spouse home paths’ 레코드의 개수입니다. |
| **DR-256 Lives At Holds** | 다음 중 하나 이상에 해당하는 경우(‘lives at stated here’ 플래그가 설정된 경우, ‘lives at from has home links count’ 값이 0보다 큰 경우, ‘lives at from keeps house at links count’ 값이 0보다 큰 경우, ‘lives at from parent home links count’ 값이 0보다 큰 경우, ‘lives at from parent home paths count’ 값이 0보다 큰 경우, ‘lives at from spouse home links count’ 값이 0보다 큰 경우 또는 ‘lives at from spouse home paths count’ 값이 0보다 큰 경우), ‘lives at link’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-257 Lives At is Concluded** | 다음 모두에 해당하는 경우(‘lives at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘lives at link’ 레코드는 ‘lives at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-258 Subject Label** | ‘lives at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-259 Object Label** | ‘lives at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-260 Lives At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘lives at is in’ 플래그가 설정된 경우), ‘lives at link’ 레코드는 ‘lives at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-261 Conclusion Count** | ‘lives at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘lives at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-262 Stated Count** | ‘lives at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘lives at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-263 Name** | ‘teaches at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches at ”, 이어서 ‘object label’. |
| **DR-264 Teaches At is in** | ‘teaches at link’ 레코드의 ‘teaches at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-265 Teaches At Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우), ‘teaches at link’ 레코드는 ‘teaches at stated here’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-266 Teaches At From Teaches At Paths Count** | ‘teaches at link’ 레코드의 ‘teaches at from teaches at paths count’ 값은 해당 ‘teaches at link’ 레코드에 연결된 ‘teaches at paths’ 레코드의 개수입니다. |
| **DR-267 Teaches At Holds** | 다음 중 하나 이상에 해당하는 경우(‘teaches at stated here’ 플래그가 설정된 경우 또는 ‘teaches at from teaches at paths count’ 값이 0보다 큰 경우), ‘teaches at link’ 레코드는 ‘teaches at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-268 Teaches At is Concluded** | 다음 모두에 해당하는 경우(‘teaches at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘teaches at link’ 레코드는 ‘teaches at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-269 Subject Label** | ‘teaches at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-270 Object Label** | ‘teaches at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-271 Teaches At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우), ‘teaches at link’ 레코드는 ‘teaches at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-272 Conclusion Count** | ‘teaches at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-273 Stated Count** | ‘teaches at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-274 Name** | ‘is classmate of links’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ is classmate of ”, 이어서 ‘object label’. |
| **DR-275 Is Classmate of is in** | ‘is classmate of links’ 레코드의 ‘is classmate of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘classmate of is in’에 해당하는 경우에 참입니다. |
| **DR-276 Is Classmate of Stated Here** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우), ‘is classmate of links’ 레코드는 ‘classmate of stated here’에 해당하는 것으로 간주됩니다. |
| **DR-277 Symmetric is on** | ‘is classmate of links’ 레코드의 ‘symmetric is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-278 Is Classmate of Holds Reversed** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우, ‘classmate of is in’ 플래그가 설정된 경우, ‘symmetric is on’ 플래그가 설정된 경우 및 ‘subject’ 값이 ‘object’ 이외의 값인 경우), ‘is classmate of links’ 레코드는 ‘classmate of holds reversed’에 해당하는 것으로 간주됩니다. |
| **DR-279 Is Classmate of From is Classmate of Links Reversed Count** | ‘is classmate of links’ 레코드의 ‘is classmate of from is classmate of links reversed count’ 값은 해당 ‘is classmate of links’ 레코드에 연결된 ‘is classmate of links’ 레코드의 개수입니다. |
| **DR-280 Is Classmate of Holds** | 다음 중 하나 이상에 해당하는 경우(‘classmate of stated here’ 플래그가 설정된 경우 또는 ‘is classmate of from is classmate of links reversed count’ 값이 0보다 큰 경우), ‘is classmate of links’ 레코드는 ‘classmate of holds’에 해당하는 것으로 간주됩니다. |
| **DR-281 Is Classmate of is Concluded** | 다음 모두에 해당하는 경우(‘classmate of holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘is classmate of links’ 레코드는 ‘classmate of is concluded’에 해당하는 것으로 간주됩니다. |
| **DR-282 Subject Label** | ‘is classmate of links’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-283 Object Label** | ‘is classmate of links’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-284 Is Classmate of is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘classmate of is in’ 플래그가 설정된 경우), ‘is classmate of links’ 레코드는 ‘classmate of is stated and in’에 해당하는 것으로 간주됩니다. |
| **DR-285 Conclusion Count** | ‘is classmate of links’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘classmate of is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-286 Stated Count** | ‘is classmate of links’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘classmate of is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-287 Name** | ‘plays at link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ plays at ”, 이어서 ‘object label’. |
| **DR-288 Plays At is in** | ‘plays at link’ 레코드의 ‘plays at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-289 Plays At Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우), ‘plays at link’ 레코드는 ‘plays at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-290 Plays At is Concluded** | 다음 모두에 해당하는 경우(‘plays at holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘plays at link’ 레코드는 ‘plays at is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-291 Subject Label** | ‘plays at link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-292 Object Label** | ‘plays at link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-293 Plays At is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘plays at is in’ 플래그가 설정된 경우), ‘plays at link’ 레코드는 ‘plays at is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-294 Conclusion Count** | ‘plays at link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘plays at is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-295 Stated Count** | ‘plays at link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘plays at is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-296 Name** | ‘teaches link’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘subject label’, 이어서 “ teaches ”, 이어서 ‘object label’. |
| **DR-297 Teaches is in** | ‘teaches link’ 레코드의 ‘teaches is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-298 Teaches Holds** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우), ‘teaches link’ 레코드는 ‘teaches holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-299 Teaches is Concluded** | 다음 모두에 해당하는 경우(‘teaches holds’ 플래그가 설정된 경우 및 ‘stated’ 플래그가 설정되지 않은 경우), ‘teaches link’ 레코드는 ‘teaches is concluded’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-300 Subject Label** | ‘teaches link’ 레코드의 ‘subject label’ 값은 연결된 ‘subject’ 레코드의 ‘name’ 값입니다. |
| **DR-301 Object Label** | ‘teaches link’ 레코드의 ‘object label’ 값은 연결된 ‘object’ 레코드의 ‘name’ 값입니다. |
| **DR-302 Teaches is Stated and in** | 다음 모두에 해당하는 경우(‘stated’ 플래그가 설정된 경우 및 ‘teaches is in’ 플래그가 설정된 경우), ‘teaches link’ 레코드는 ‘teaches is stated and in’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-303 Conclusion Count** | ‘teaches link’ 레코드의 ‘conclusion count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches is concluded’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-304 Stated Count** | ‘teaches link’ 레코드의 ‘stated count’ 값은 다음 우선순위에 따라 결정됩니다:<br>1. ‘teaches is stated and in’ 플래그가 설정된 경우: 1<br>2. 그 밖의 경우: 0. |
| **DR-305 World Now** | ‘reasoning’ 레코드의 ‘world now’ 값은 다음과 같이 계산됩니다: ‘clock instant’ 값이 있는 경우에는 다음 모두에 해당하는 경우(‘clock is running’ 플래그가 설정된 경우 및 ‘clock set at’ 값이 있는 경우)에는 ‘clock instant’에서 ‘clock set at’부터 현재 날짜 및 시각까지의 기간(초 단위) 곱하기 ‘clock speed’의 소수점 이하 0자리 반올림 결과초 후, 그 밖의 경우에는 ‘clock instant’, 그 밖의 경우에는 값 없음. ⚠︎ 기계적 표현 <!-- rulespeak:reword --> |
| **DR-306 Attends Links Conclusion Count** | ‘reasoning’ 레코드의 ‘attends links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-307 Attends Links Stated Count** | ‘reasoning’ 레코드의 ‘attends links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘attends links’ 레코드의 총 ‘stated count’입니다. |
| **DR-308 Has Home Links Conclusion Count** | ‘reasoning’ 레코드의 ‘has home links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘has home links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-309 Has Home Links Stated Count** | ‘reasoning’ 레코드의 ‘has home links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘has home links’ 레코드의 총 ‘stated count’입니다. |
| **DR-310 Individuals Conclusion Count** | ‘reasoning’ 레코드의 ‘individuals conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-311 Individuals Contradiction Count** | ‘reasoning’ 레코드의 ‘individuals contradiction count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘contradiction count’입니다. |
| **DR-312 Individuals Stated Count** | ‘reasoning’ 레코드의 ‘individuals stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘individuals’ 레코드의 총 ‘stated count’입니다. |
| **DR-313 Is Ancestor of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is ancestor of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-314 Is Ancestor of Links Stated Count** | ‘reasoning’ 레코드의 ‘is ancestor of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is ancestor of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-315 Is Classmate of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is classmate of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-316 Is Classmate of Links Stated Count** | ‘reasoning’ 레코드의 ‘is classmate of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is classmate of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-317 Is Friend of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is friend of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-318 Is Friend of Links Stated Count** | ‘reasoning’ 레코드의 ‘is friend of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is friend of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-319 Is Grandparent of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is grandparent of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-320 Is Grandparent of Links Stated Count** | ‘reasoning’ 레코드의 ‘is grandparent of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is grandparent of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-321 Is Parent of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is parent of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-322 Is Parent of Links Contradiction Count** | ‘reasoning’ 레코드의 ‘is parent of links contradiction count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘contradiction count’입니다. |
| **DR-323 Is Parent of Links Stated Count** | ‘reasoning’ 레코드의 ‘is parent of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is parent of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-324 Is Sibling of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is sibling of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-325 Is Sibling of Links Stated Count** | ‘reasoning’ 레코드의 ‘is sibling of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is sibling of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-326 Is Spouse of Links Conclusion Count** | ‘reasoning’ 레코드의 ‘is spouse of links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-327 Is Spouse of Links Stated Count** | ‘reasoning’ 레코드의 ‘is spouse of links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘is spouse of links’ 레코드의 총 ‘stated count’입니다. |
| **DR-328 Keeps House At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘keeps house at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘keeps house at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-329 Keeps House At Links Stated Count** | ‘reasoning’ 레코드의 ‘keeps house at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘keeps house at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-330 Lives At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘lives at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-331 Lives At Links Stated Count** | ‘reasoning’ 레코드의 ‘lives at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘lives at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-332 Parent Home Links Conclusion Count** | ‘reasoning’ 레코드의 ‘parent home links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘parent home links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-333 Parent Home Links Stated Count** | ‘reasoning’ 레코드의 ‘parent home links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘parent home links’ 레코드의 총 ‘stated count’입니다. |
| **DR-334 Plays At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘plays at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-335 Plays At Links Stated Count** | ‘reasoning’ 레코드의 ‘plays at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘plays at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-336 Spouse Home Links Conclusion Count** | ‘reasoning’ 레코드의 ‘spouse home links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘spouse home links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-337 Spouse Home Links Stated Count** | ‘reasoning’ 레코드의 ‘spouse home links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘spouse home links’ 레코드의 총 ‘stated count’입니다. |
| **DR-338 Teaches At Links Conclusion Count** | ‘reasoning’ 레코드의 ‘teaches at links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches at links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-339 Teaches At Links Stated Count** | ‘reasoning’ 레코드의 ‘teaches at links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches at links’ 레코드의 총 ‘stated count’입니다. |
| **DR-340 Teaches Links Conclusion Count** | ‘reasoning’ 레코드의 ‘teaches links conclusion count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘conclusion count’입니다. |
| **DR-341 Teaches Links Stated Count** | ‘reasoning’ 레코드의 ‘teaches links stated count’ 값은 해당 ‘reasoning’ 레코드에 연결된 모든 ‘teaches links’ 레코드의 총 ‘stated count’입니다. |
| **DR-342 Bandstand Member Count** | ‘reasoning’ 레코드의 ‘bandstand member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘bandstand’에 해당하는 것의 개수입니다. |
| **DR-343 Big School Member Count** | ‘reasoning’ 레코드의 ‘big school member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘big school’에 해당하는 것의 개수입니다. |
| **DR-344 Big School Student Member Count** | ‘reasoning’ 레코드의 ‘big school student member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘big school student’에 해당하는 것의 개수입니다. |
| **DR-345 Building Member Count** | ‘reasoning’ 레코드의 ‘building member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘building’에 해당하는 것의 개수입니다. |
| **DR-346 Child At Home Member Count** | ‘reasoning’ 레코드의 ‘child at home member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘child at home’에 해당하는 것의 개수입니다. |
| **DR-347 Empty Building Member Count** | ‘reasoning’ 레코드의 ‘empty building member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘empty building’에 해당하는 것의 개수입니다. |
| **DR-348 Has No Home Stated Member Count** | ‘reasoning’ 레코드의 ‘has no home stated member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘has no home stated’에 해당하는 것의 개수입니다. |
| **DR-349 House Member Count** | ‘reasoning’ 레코드의 ‘house member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘house’에 해당하는 것의 개수입니다. |
| **DR-350 Juggles Member Count** | ‘reasoning’ 레코드의 ‘juggles member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘juggles’에 해당하는 것의 개수입니다. |
| **DR-351 Not a Parent Member Count** | ‘reasoning’ 레코드의 ‘not a parent member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘not a parent’에 해당하는 것의 개수입니다. |
| **DR-352 Person Member Count** | ‘reasoning’ 레코드의 ‘person member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘person’에 해당하는 것의 개수입니다. |
| **DR-353 School Member Count** | ‘reasoning’ 레코드의 ‘school member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘school’에 해당하는 것의 개수입니다. |
| **DR-354 Student Member Count** | ‘reasoning’ 레코드의 ‘student member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘student’에 해당하는 것의 개수입니다. |
| **DR-355 Teacher Member Count** | ‘reasoning’ 레코드의 ‘teacher member count’ 값은 해당 ‘reasoning’ 레코드에 연결된 ‘individuals’ 레코드 중 ‘teacher’에 해당하는 것의 개수입니다. |
| **DR-356 Count of Stated Facts** | ‘reasoning’ 레코드의 ‘count of stated facts’ 값은 다음과 같이 계산됩니다: ‘attends links stated count’ 더하기 ‘has home links stated count’ 더하기 ‘individuals stated count’ 더하기 ‘is ancestor of links stated count’ 더하기 ‘is classmate of links stated count’ 더하기 ‘is friend of links stated count’ 더하기 ‘is grandparent of links stated count’ 더하기 ‘is parent of links stated count’ 더하기 ‘is sibling of links stated count’ 더하기 ‘is spouse of links stated count’ 더하기 ‘keeps house at links stated count’ 더하기 ‘lives at links stated count’ 더하기 ‘parent home links stated count’ 더하기 ‘plays at links stated count’ 더하기 ‘spouse home links stated count’ 더하기 ‘teaches at links stated count’ 더하기 ‘teaches links stated count’. |
| **DR-357 Count of Conclusions** | ‘reasoning’ 레코드의 ‘count of conclusions’ 값은 다음과 같이 계산됩니다: ‘attends links conclusion count’ 더하기 ‘has home links conclusion count’ 더하기 ‘individuals conclusion count’ 더하기 ‘is ancestor of links conclusion count’ 더하기 ‘is classmate of links conclusion count’ 더하기 ‘is friend of links conclusion count’ 더하기 ‘is grandparent of links conclusion count’ 더하기 ‘is parent of links conclusion count’ 더하기 ‘is sibling of links conclusion count’ 더하기 ‘is spouse of links conclusion count’ 더하기 ‘keeps house at links conclusion count’ 더하기 ‘lives at links conclusion count’ 더하기 ‘parent home links conclusion count’ 더하기 ‘plays at links conclusion count’ 더하기 ‘spouse home links conclusion count’ 더하기 ‘teaches at links conclusion count’ 더하기 ‘teaches links conclusion count’. |
| **DR-358 Count of Contradictions** | ‘reasoning’ 레코드의 ‘count of contradictions’ 값은 다음과 같이 계산됩니다: ‘individuals contradiction count’ 더하기 ‘is parent of links contradiction count’. |
| **DR-359 Count of Violations** | ‘reasoning’ 레코드의 ‘count of violations’ 값은 다음과 같이 계산됩니다: 0. |
| **DR-360 Is Consistent** | 다음 모두에 해당하는 경우(‘count of contradictions’ 값이 0인 경우 및 ‘count of violations’ 값이 0인 경우), ‘reasoning’ 레코드는 ‘consistent’에 해당하는 것으로 간주됩니다. |
| **DR-361 Count of Unsatisfiable Classes** | ‘reasoning’ 레코드의 ‘count of unsatisfiable classes’ 값은 다음과 같이 계산됩니다: 0. |
| **DR-362 Name** | ‘is grandparent of paths’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ is grandparent of ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-363 Path Start** | ‘is grandparent of paths’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-364 Middle** | ‘is grandparent of paths’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-365 Lower Start** | ‘is grandparent of paths’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-366 Path End** | ‘is grandparent of paths’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-367 Upper Holds** | ‘is grandparent of paths’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. |
| **DR-368 Lower Holds** | ‘is grandparent of paths’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘parent of holds’에 해당하는 경우에 참입니다. |
| **DR-369 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘is grandparent of paths’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-370 Chain is on** | ‘is grandparent of paths’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-371 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우), ‘is grandparent of paths’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-372 Is Grandparent of is in** | ‘is grandparent of paths’ 레코드의 ‘is grandparent of is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘grandparent of is in’에 해당하는 경우에 참입니다. |
| **DR-373 Is Grandparent of Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘grandparent of is in’ 플래그가 설정된 경우), ‘is grandparent of paths’ 레코드는 ‘grandparent of holds’에 해당하는 것으로 간주됩니다. |
| **DR-374 Path Start Label** | ‘is grandparent of paths’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-375 Middle Label** | ‘is grandparent of paths’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-376 Path End Label** | ‘is grandparent of paths’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |
| **DR-377 Name** | ‘spouse home path’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ lives at their spouse's home ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-378 Path Start** | ‘spouse home path’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-379 Middle** | ‘spouse home path’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-380 Lower Start** | ‘spouse home path’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-381 Path End** | ‘spouse home path’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-382 Upper Holds** | ‘spouse home path’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘spouse of holds’에 해당하는 경우에 참입니다. |
| **DR-383 Lower Holds** | ‘spouse home path’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘home holds’ 항목이 있는 경우에 참입니다. |
| **DR-384 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘spouse home path’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-385 Chain is on** | ‘spouse home path’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-386 Start is Has No Home Stated** | ‘spouse home path’ 레코드의 ‘start is has no home stated’ 값은 연결된 ‘path start’ 레코드가 ‘has no home stated’에 해당하는 경우에 참입니다. |
| **DR-387 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우, ‘lower holds’ 플래그가 설정된 경우 및 ‘start is has no home stated’ 플래그가 설정된 경우), ‘spouse home path’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-388 Spouse Home is in** | ‘spouse home path’ 레코드의 ‘spouse home is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-389 Spouse Home Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘spouse home is in’ 플래그가 설정된 경우), ‘spouse home path’ 레코드는 ‘spouse home holds’에 해당하는 것으로 표시됩니다. |
| **DR-390 Keeps House At is in** | ‘spouse home path’ 레코드의 ‘keeps house at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-391 Subproperty is on** | ‘spouse home path’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-392 Keeps House At Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘spouse home path’ 레코드는 ‘keeps house at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-393 Lives At is in** | ‘spouse home path’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-394 Lives At Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘keeps house at is in’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘spouse home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘spouse home path’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-395 Path Start Label** | ‘spouse home path’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-396 Middle Label** | ‘spouse home path’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-397 Path End Label** | ‘spouse home path’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |
| **DR-398 Name** | ‘parent home path’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ lives at a parent's home ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-399 Path Start** | ‘parent home path’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-400 Middle** | ‘parent home path’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-401 Lower Start** | ‘parent home path’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-402 Path End** | ‘parent home path’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-403 Upper Holds** | ‘parent home path’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘child of holds reversed’에 해당하는 경우에 참입니다. |
| **DR-404 Lower Holds** | ‘parent home path’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘keeps house at holds’에 해당하는 경우에 참입니다. |
| **DR-405 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘parent home path’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-406 Chain is on** | ‘parent home path’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-407 Start is Child At Home** | ‘parent home path’ 레코드의 ‘start is child at home’ 값은 연결된 ‘path start’ 레코드가 ‘child at home’에 해당하는 경우에 참입니다. |
| **DR-408 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우, ‘lower holds’ 플래그가 설정된 경우 및 ‘start is child at home’ 플래그가 설정된 경우), ‘parent home path’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-409 Parent Home is in** | ‘parent home path’ 레코드의 ‘parent home is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-410 Parent Home Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘parent home is in’ 플래그가 설정된 경우), ‘parent home path’ 레코드는 ‘parent home holds’에 해당하는 것으로 표시됩니다. |
| **DR-411 Lives At is in** | ‘parent home path’ 레코드의 ‘lives at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-412 Subproperty is on** | ‘parent home path’ 레코드의 ‘subproperty is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-413 Lives At Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우, ‘lives at is in’ 플래그가 설정된 경우, ‘parent home is in’ 플래그가 설정된 경우, ‘subproperty is on’ 플래그가 설정된 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘parent home path’ 레코드는 ‘lives at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-414 Path Start Label** | ‘parent home path’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-415 Middle Label** | ‘parent home path’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-416 Path End Label** | ‘parent home path’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |
| **DR-417 Name** | ‘teaches at path’ 레코드의 ‘name’ 값은 다음과 같이 계산됩니다: ‘path start label’, 이어서 “ teaches at ”, 이어서 ‘path end label’, 이어서 “ through ”, 이어서 ‘middle label’. |
| **DR-418 Path Start** | ‘teaches at path’ 레코드의 ‘path start’ 값은 연결된 ‘upper’ 레코드의 ‘subject’ 값입니다. |
| **DR-419 Middle** | ‘teaches at path’ 레코드의 ‘middle’ 값은 연결된 ‘upper’ 레코드의 ‘object’ 값입니다. |
| **DR-420 Lower Start** | ‘teaches at path’ 레코드의 ‘lower start’ 값은 연결된 ‘lower’ 레코드의 ‘subject’ 값입니다. |
| **DR-421 Path End** | ‘teaches at path’ 레코드의 ‘path end’ 값은 연결된 ‘lower’ 레코드의 ‘object’ 값입니다. |
| **DR-422 Upper Holds** | ‘teaches at path’ 레코드의 ‘upper holds’ 값은 연결된 ‘upper’ 레코드가 ‘teaches holds’에 해당하는 경우에 참입니다. |
| **DR-423 Lower Holds** | ‘teaches at path’ 레코드의 ‘lower holds’ 값은 연결된 ‘lower’ 레코드가 ‘attends holds’에 해당하는 경우에 참입니다. |
| **DR-424 Meets** | 다음 모두에 해당하는 경우(‘middle’ 값이 ‘lower start’인 경우 및 ‘path start’ 값이 ‘path end’ 이외의 값인 경우), ‘teaches at path’ 레코드는 ‘meets’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-425 Chain is on** | ‘teaches at path’ 레코드의 ‘chain is on’ 값은 연결된 ‘reasoning’ 레코드가 ‘on’에 해당하는 경우에 참입니다. |
| **DR-426 Holds** | 다음 모두에 해당하는 경우(‘meets’ 플래그가 설정된 경우, ‘chain is on’ 플래그가 설정된 경우, ‘upper holds’ 플래그가 설정된 경우 및 ‘lower holds’ 플래그가 설정된 경우), ‘teaches at path’ 레코드는 ‘holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-427 Teaches At is in** | ‘teaches at path’ 레코드의 ‘teaches at is in’ 값은 연결된 ‘reasoning’ 레코드가 ‘in’에 해당하는 경우에 참입니다. |
| **DR-428 Teaches At Holds** | 다음 모두에 해당하는 경우(‘holds’ 플래그가 설정된 경우 및 ‘teaches at is in’ 플래그가 설정된 경우), ‘teaches at path’ 레코드는 ‘teaches at holds’ 조건에 해당하는 것으로 간주됩니다. |
| **DR-429 Path Start Label** | ‘teaches at path’ 레코드의 ‘path start label’ 값은 연결된 ‘upper’ 레코드의 ‘subject label’ 값입니다. |
| **DR-430 Middle Label** | ‘teaches at path’ 레코드의 ‘middle label’ 값은 연결된 ‘upper’ 레코드의 ‘object label’ 값입니다. |
| **DR-431 Path End Label** | ‘teaches at path’ 레코드의 ‘path end label’ 값은 연결된 ‘lower’ 레코드의 ‘object label’ 값입니다. |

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
| **Individuals.KeepsHouseAtAsObjectCount** | 집계 | `Count(KeepsHouseAtLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | 집계 | `Count(LivesAtLinks via Object)` |
| **Individuals.ParentHomeAsObjectCount** | 집계 | `Count(ParentHomeLinks via Object)` |
| **Individuals.SpouseHomeAsObjectCount** | 집계 | `Count(SpouseHomeLinks via Object)` |
| **Individuals.IsHouseByDomain** | 수식 | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, KeepsHouseAtAsObjectCount > 0, LivesAtAsObjectCount > 0, ParentHomeAsObjectCount > 0, SpouseHomeAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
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
| **HasHomeLinks.KeepsHouseAtIsIn** | 조회 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.KeepsHouseAtHolds** | 수식 | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | 수식 | `If(And(IsStated, HasHomeIsIn, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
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
| **ParentHomeLinks.Name** | 수식 | `Concat(SubjectLabel, " lives at a parent's home ", ObjectLabel)` |
| **ParentHomeLinks.ParentHomeIsIn** | 조회 | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomeLinks.ParentHomeStatedHere** | 수식 | `If(And(IsStated, ParentHomeIsIn), True())` |
| **ParentHomeLinks.ParentHomeFromParentHomePathsCount** | 집계 | `Count(ParentHomePaths via PathStart)` |
| **ParentHomeLinks.ParentHomeHolds** | 수식 | `If(Or(ParentHomeStatedHere, ParentHomeFromParentHomePathsCount > 0), True())` |
| **ParentHomeLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomeLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomeLinks.LivesAtHolds** | 수식 | `If(And(IsStated, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **ParentHomeLinks.ParentHomeIsConcluded** | 수식 | `If(And(ParentHomeHolds, Not(IsStated)), True())` |
| **ParentHomeLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **ParentHomeLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **ParentHomeLinks.ParentHomeIsStatedAndIn** | 수식 | `And(IsStated, ParentHomeIsIn)` |
| **ParentHomeLinks.ConclusionCount** | 수식 | `If(ParentHomeIsConcluded, 1, 0)` |
| **ParentHomeLinks.StatedCount** | 수식 | `If(ParentHomeIsStatedAndIn, 1, 0)` |
| **SpouseHomeLinks.Name** | 수식 | `Concat(SubjectLabel, " lives at their spouse's home ", ObjectLabel)` |
| **SpouseHomeLinks.SpouseHomeIsIn** | 조회 | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomeLinks.SpouseHomeStatedHere** | 수식 | `If(And(IsStated, SpouseHomeIsIn), True())` |
| **SpouseHomeLinks.SpouseHomeFromSpouseHomePathsCount** | 집계 | `Count(SpouseHomePaths via PathStart)` |
| **SpouseHomeLinks.SpouseHomeHolds** | 수식 | `If(Or(SpouseHomeStatedHere, SpouseHomeFromSpouseHomePathsCount > 0), True())` |
| **SpouseHomeLinks.KeepsHouseAtIsIn** | 조회 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomeLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomeLinks.KeepsHouseAtHolds** | 수식 | `If(And(IsStated, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomeLinks.LivesAtHolds** | 수식 | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **SpouseHomeLinks.SpouseHomeIsConcluded** | 수식 | `If(And(SpouseHomeHolds, Not(IsStated)), True())` |
| **SpouseHomeLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **SpouseHomeLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **SpouseHomeLinks.SpouseHomeIsStatedAndIn** | 수식 | `And(IsStated, SpouseHomeIsIn)` |
| **SpouseHomeLinks.ConclusionCount** | 수식 | `If(SpouseHomeIsConcluded, 1, 0)` |
| **SpouseHomeLinks.StatedCount** | 수식 | `If(SpouseHomeIsStatedAndIn, 1, 0)` |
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
| **KeepsHouseAtLinks.Name** | 수식 | `Concat(SubjectLabel, " keeps house at ", ObjectLabel)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsIn** | 조회 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.KeepsHouseAtStatedHere** | 수식 | `If(And(IsStated, KeepsHouseAtIsIn), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtFromHasHomeLinksCount** | 집계 | `Count(HasHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomeLinksCount** | 집계 | `Count(SpouseHomeLinks via Subject)` |
| **KeepsHouseAtLinks.KeepsHouseAtFromSpouseHomePathsCount** | 집계 | `Count(SpouseHomePaths via PathStart)` |
| **KeepsHouseAtLinks.KeepsHouseAtHolds** | 수식 | `If(Or(KeepsHouseAtStatedHere, KeepsHouseAtFromHasHomeLinksCount > 0, KeepsHouseAtFromSpouseHomeLinksCount > 0, KeepsHouseAtFromSpouseHomePathsCount > 0), True())` |
| **KeepsHouseAtLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **KeepsHouseAtLinks.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **KeepsHouseAtLinks.LivesAtHolds** | 수식 | `If(And(IsStated, KeepsHouseAtIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **KeepsHouseAtLinks.KeepsHouseAtIsConcluded** | 수식 | `If(And(KeepsHouseAtHolds, Not(IsStated)), True())` |
| **KeepsHouseAtLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **KeepsHouseAtLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **KeepsHouseAtLinks.KeepsHouseAtIsStatedAndIn** | 수식 | `And(IsStated, KeepsHouseAtIsIn)` |
| **KeepsHouseAtLinks.ConclusionCount** | 수식 | `If(KeepsHouseAtIsConcluded, 1, 0)` |
| **KeepsHouseAtLinks.StatedCount** | 수식 | `If(KeepsHouseAtIsStatedAndIn, 1, 0)` |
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
| **LivesAtLinks.Name** | 수식 | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | 수식 | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | 집계 | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromKeepsHouseAtLinksCount** | 집계 | `Count(KeepsHouseAtLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomeLinksCount** | 집계 | `Count(ParentHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromParentHomePathsCount** | 집계 | `Count(ParentHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtFromSpouseHomeLinksCount** | 집계 | `Count(SpouseHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromSpouseHomePathsCount** | 집계 | `Count(SpouseHomePaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | 수식 | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromKeepsHouseAtLinksCount > 0, LivesAtFromParentHomeLinksCount > 0, LivesAtFromParentHomePathsCount > 0, LivesAtFromSpouseHomeLinksCount > 0, LivesAtFromSpouseHomePathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | 수식 | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | 조회 | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | 조회 | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | 수식 | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | 수식 | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | 수식 | `If(LivesAtIsStatedAndIn, 1, 0)` |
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
| **Reasoning.IsSpouseOfLinksConclusionCount** | 집계 | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | 집계 | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksConclusionCount** | 집계 | `Sum(KeepsHouseAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.KeepsHouseAtLinksStatedCount** | 집계 | `Sum(KeepsHouseAtLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | 집계 | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | 집계 | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.ParentHomeLinksConclusionCount** | 집계 | `Sum(ParentHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.ParentHomeLinksStatedCount** | 집계 | `Sum(ParentHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | 집계 | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | 집계 | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksConclusionCount** | 집계 | `Sum(SpouseHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.SpouseHomeLinksStatedCount** | 집계 | `Sum(SpouseHomeLinks.StatedCount via Reasoning)` |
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
| **Reasoning.CountOfStatedFacts** | 수식 | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + KeepsHouseAtLinksStatedCount + LivesAtLinksStatedCount + ParentHomeLinksStatedCount + PlaysAtLinksStatedCount + SpouseHomeLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | 수식 | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + KeepsHouseAtLinksConclusionCount + LivesAtLinksConclusionCount + ParentHomeLinksConclusionCount + PlaysAtLinksConclusionCount + SpouseHomeLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | 수식 | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | 수식 | `0` |
| **Reasoning.IsConsistent** | 수식 | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **Reasoning.CountOfUnsatisfiableClasses** | 수식 | `0` |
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
| **SpouseHomePaths.Name** | 수식 | `Concat(PathStartLabel, " lives at their spouse's home ", PathEndLabel, " through ", MiddleLabel)` |
| **SpouseHomePaths.PathStart** | 조회 | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **SpouseHomePaths.Middle** | 조회 | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **SpouseHomePaths.LowerStart** | 조회 | `Lookup(HasHomeLinks.Subject via Lower)` |
| **SpouseHomePaths.PathEnd** | 조회 | `Lookup(HasHomeLinks.Object via Lower)` |
| **SpouseHomePaths.UpperHolds** | 조회 | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **SpouseHomePaths.LowerHolds** | 조회 | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **SpouseHomePaths.Meets** | 수식 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **SpouseHomePaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **SpouseHomePaths.StartIsHasNoHomeStated** | 조회 | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **SpouseHomePaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsHasNoHomeStated), True())` |
| **SpouseHomePaths.SpouseHomeIsIn** | 조회 | `Lookup(Reasoning.SpouseHomeIsIn via Reasoning)` |
| **SpouseHomePaths.SpouseHomeHolds** | 수식 | `If(And(Holds, SpouseHomeIsIn), True())` |
| **SpouseHomePaths.KeepsHouseAtIsIn** | 조회 | `Lookup(Reasoning.KeepsHouseAtIsIn via Reasoning)` |
| **SpouseHomePaths.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **SpouseHomePaths.KeepsHouseAtHolds** | 수식 | `If(And(Holds, KeepsHouseAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **SpouseHomePaths.LivesAtHolds** | 수식 | `If(And(Holds, KeepsHouseAtIsIn, LivesAtIsIn, SpouseHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **SpouseHomePaths.PathStartLabel** | 조회 | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **SpouseHomePaths.MiddleLabel** | 조회 | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **SpouseHomePaths.PathEndLabel** | 조회 | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **ParentHomePaths.Name** | 수식 | `Concat(PathStartLabel, " lives at a parent's home ", PathEndLabel, " through ", MiddleLabel)` |
| **ParentHomePaths.PathStart** | 조회 | `Lookup(IsParentOfLinks.Object via Upper)` |
| **ParentHomePaths.Middle** | 조회 | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **ParentHomePaths.LowerStart** | 조회 | `Lookup(KeepsHouseAtLinks.Subject via Lower)` |
| **ParentHomePaths.PathEnd** | 조회 | `Lookup(KeepsHouseAtLinks.Object via Lower)` |
| **ParentHomePaths.UpperHolds** | 조회 | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **ParentHomePaths.LowerHolds** | 조회 | `Lookup(KeepsHouseAtLinks.KeepsHouseAtHolds via Lower)` |
| **ParentHomePaths.Meets** | 수식 | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **ParentHomePaths.ChainIsOn** | 조회 | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **ParentHomePaths.StartIsChildAtHome** | 조회 | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **ParentHomePaths.Holds** | 수식 | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds, StartIsChildAtHome), True())` |
| **ParentHomePaths.ParentHomeIsIn** | 조회 | `Lookup(Reasoning.ParentHomeIsIn via Reasoning)` |
| **ParentHomePaths.ParentHomeHolds** | 수식 | `If(And(Holds, ParentHomeIsIn), True())` |
| **ParentHomePaths.LivesAtIsIn** | 조회 | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **ParentHomePaths.SubpropertyIsOn** | 조회 | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **ParentHomePaths.LivesAtHolds** | 수식 | `If(And(Holds, LivesAtIsIn, ParentHomeIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **ParentHomePaths.PathStartLabel** | 조회 | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **ParentHomePaths.MiddleLabel** | 조회 | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **ParentHomePaths.PathEndLabel** | 조회 | `Lookup(KeepsHouseAtLinks.ObjectLabel via Lower)` |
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
