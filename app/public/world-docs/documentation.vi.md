# 📘 Effortless Open Worlds, with a rulebook underneath — Tài liệu

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Các quy tắc nghiệp vụ dạng khai báo, được sinh ra từ bộ quy tắc. Mỗi phát biểu
> dưới đây diễn đạt một sự thật trong lĩnh vực nghiệp vụ — không phải là một thủ tục,
> cũng không phải là một mệnh lệnh. Các công thức của bộ quy tắc là nguồn sự thật duy nhất;
> tài liệu này là cách đọc các công thức đó bằng lời thông thường.

## 1 Từ vựng nghiệp vụ

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Được xác định theo thứ tự ưu tiên: individual ID nếu label để trống; trong mọi trường hợp còn lại, label. | _The individual's label, or its id when it has none._ |
| Label | Thuộc tính đã được định nghĩa. | _Its rdfs:label._ |
| Is Stated Bandstand | Thuộc tính đã được định nghĩa. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Thuộc tính đã được định nghĩa. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Thuộc tính đã được định nghĩa. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Thuộc tính đã được định nghĩa. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Thuộc tính đã được định nghĩa. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Thuộc tính đã được định nghĩa. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Thuộc tính đã được định nghĩa. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Thuộc tính đã được định nghĩa. | _hasAddress._ |
| Has Favorite Color | Thuộc tính đã được định nghĩa. | _hasFavoriteColor._ |
| Has Grade Level | Thuộc tính đã được định nghĩa. | _hasGradeLevel._ |
| Has Role | Thuộc tính đã được định nghĩa. | _hasRole._ |
| Is Juggler | Thuộc tính đã được định nghĩa. | _isJuggler._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Đúng khi tất cả các điều kiện sau đều đúng: cờ “bandstand class is in” được bật và cờ “stated bandstand” được bật. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds”. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Đúng khi tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và attends as object count lớn hơn 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class School is part of the ontology._ |
| Is School | Đúng khi tất cả các điều kiện sau đều đúng: cờ “school class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated school” được bật hoặc cờ “school by domain” được bật. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds”. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Đúng khi tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và ít nhất một trong các điều kiện sau đúng: attends as subject count lớn hơn 0, has grade level có giá trị hoặc has role có giá trị. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class Student is part of the ontology._ |
| Is Student | Đúng khi tất cả các điều kiện sau đều đúng: cờ “student class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated student” được bật hoặc cờ “student by domain” được bật. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Lấy từ bản ghi liên kết qua trường “reasoning”. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds” và là “subject is student”. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Đúng khi tất cả các điều kiện sau đều đúng: cờ “big school class is in” được bật và tất cả các điều kiện sau đều đúng: cờ “school” được bật và big school count không nhỏ hơn big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds” và là “object is big school”. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Đúng khi tất cả các điều kiện sau đều đúng: cờ “big school student class is in” được bật và big school student count lớn hơn 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Đúng khi tất cả các điều kiện sau đều đúng: cờ “subclass is on” được bật và cờ “school” được bật. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class Building is part of the ontology._ |
| Is Building | Đúng khi tất cả các điều kiện sau đều đúng: cờ “building class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated building” được bật hoặc cờ “building by subclass” được bật. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds”. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Đúng khi tất cả các điều kiện sau đều đúng: cờ “empty building class is in” được bật và tất cả các điều kiện sau đều đúng: cờ “building” được bật và empty building count là 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Friend of As Subject Count | Số lượng is friend of links liên quan đến individual đó, chỉ tính các bản ghi là “friend of holds”. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Số lượng is parent of links liên quan đến individual đó, chỉ tính các bản ghi là “parent of holds”. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Số lượng is sibling of links liên quan đến individual đó, chỉ tính các bản ghi là “sibling of holds”. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Số lượng is spouse of links liên quan đến individual đó, chỉ tính các bản ghi là “spouse of holds”. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Friend of As Object Count | Số lượng is friend of links liên quan đến individual đó, chỉ tính các bản ghi là “friend of holds”. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Số lượng is parent of links liên quan đến individual đó, chỉ tính các bản ghi là “parent of holds”. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Đúng khi tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và ít nhất một trong các điều kiện sau đúng: is friend of as subject count lớn hơn 0; is parent of as subject count lớn hơn 0; is sibling of as subject count lớn hơn 0; is spouse of as subject count lớn hơn 0; is friend of as object count lớn hơn 0; is parent of as object count lớn hơn 0; has address có giá trị; has favorite color có giá trị; hoặc is juggler, tiếp theo là chuỗi rỗng có giá trị. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Đúng khi tất cả các điều kiện sau đều đúng: cờ “subclass is on” được bật và cờ “student” được bật. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class Person is part of the ontology._ |
| Is Person | Đúng khi tất cả các điều kiện sau đều đúng: cờ “person class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated person” được bật, cờ “person by domain” được bật hoặc cờ “person by subclass” được bật. | _TRUE when this individual is a Person: stated, or concluded._ |
| Teacher Class is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Đúng khi tất cả các điều kiện sau đều đúng: cờ “teacher class is in” được bật và cờ “stated teacher” được bật. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “bandstand” được bật và cờ “stated bandstand” không được bật. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “building” được bật và cờ “stated building” không được bật. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “person” được bật và cờ “stated person” không được bật. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “school” được bật và cờ “stated school” không được bật. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “student” được bật và cờ “stated student” không được bật. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “teacher” được bật và cờ “stated teacher” không được bật. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Is Stated Bandstand and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated bandstand” được bật và cờ “bandstand class is in” được bật. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated building” được bật và cờ “building class is in” được bật. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Person and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated person” được bật và cờ “person class is in” được bật. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated school” được bật và cờ “school class is in” được bật. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated student” được bật và cờ “student class is in” được bật. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated teacher” được bật và cờ “teacher class is in” được bật. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “bandstand concluded” được bật, cờ “big school” được bật, cờ “big school student” được bật, cờ “building concluded” được bật, cờ “empty building” được bật, cờ “person concluded” được bật, cờ “school concluded” được bật, cờ “student concluded” được bật và cờ “teacher concluded” được bật. | _How many conclusions are counted on this row._ |
| Stated Count | Được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “stated bandstand and in” được bật; cờ “stated building and in” được bật; cờ “stated person and in” được bật; cờ “stated school and in” được bật; cờ “stated student and in” được bật; cờ “stated teacher and in” được bật; has address có giá trị; has favorite color có giá trị; has grade level có giá trị; has role có giá trị; và is juggler, tiếp theo là chuỗi rỗng có giá trị. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | 4 | true | — | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | true | — | — | true | — | true | — | — | false | false | false | false | false | false | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | world:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | 0 | true | — | 0 | 0 | 0 | 1 | 0 | 0 | true | false | true | true | true | — | — | — | true | — | — | — | false | false | false | false | false | false | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | world:bremen-musician-town | 3 Market Sq | — | 3 | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | 0 | true | — | 2 | 0 | 1 | 0 | 2 | 1 | true | true | true | true | true | — | — | — | true | — | true | — | false | false | false | false | false | false | 3 | 2 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is parent of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Is Stated As Inverse | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “child of is in”. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “parent of is in”. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Đúng khi ít nhất một trong các điều kiện sau đúng: tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “child of is in” được bật, cờ “parent of is in” được bật, cờ “inverse is on” được bật và subject khác object hoặc tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật và cờ “child of is in” được bật. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “parent of is in” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật, cờ “child of is in” được bật, cờ “parent of is in” được bật, cờ “inverse is on” được bật và subject khác object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “ancestor of is in”. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “ancestor of is in” được bật, cờ “parent of is in” được bật, cờ “subproperty is on” được bật và subject khác object hoặc tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật, cờ “ancestor of is in” được bật, cờ “child of is in” được bật, cờ “parent of is in” được bật, cờ “inverse is on” được bật, cờ “subproperty is on” được bật và subject khác object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Đúng khi tất cả các điều kiện sau đều đúng: cờ “child of holds reversed” được bật và cờ “stated as inverse” không được bật. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật và cờ “stated” không được bật. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Số lượng is spouse of links liên quan đến is parent of links đó. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Đúng khi tất cả các điều kiện sau đều đúng: cờ “disjoint is on” được bật, cờ “parent of holds” được bật và is parent of meets is spouse of count lớn hơn 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật và cờ “child of is in” được bật. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “parent of is in” được bật. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “child of is concluded reversed” được bật và cờ “parent of is concluded” được bật. | _How many conclusions are counted on this row._ |
| Contradiction Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “parent of clashes is spouse of” được bật; trong mọi trường hợp còn lại, 0. | _How many contradictions this row shows._ |
| Stated Count | Được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “child of is stated and in” được bật và cờ “parent of is stated and in” được bật. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is friend of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “friend of is in”. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “friend of is in” được bật. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “friend of is in” được bật, cờ “symmetric is on” được bật và subject khác object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Số lượng is friend of links liên quan đến is friend of links đó. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “friend of stated here” được bật hoặc is friend of from is friend of links reversed count lớn hơn 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “friend of holds” được bật và cờ “stated” không được bật. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “friend of is in” được bật. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “friend of is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “friend of is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is spouse of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “spouse of is in”. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “spouse of is in” được bật. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “spouse of is in” được bật, cờ “symmetric is on” được bật và subject khác object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Số lượng is spouse of links liên quan đến is spouse of links đó. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “spouse of stated here” được bật hoặc is spouse of from is spouse of links reversed count lớn hơn 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “spouse of holds” được bật và cờ “stated” không được bật. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “spouse of is in” được bật. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “spouse of is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “spouse of is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ attends ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether attends is part of the ontology._ |
| Attends Holds | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “attends is in” được bật. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Đúng khi bản ghi liên kết qua trường “subject” là “student”. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Đúng khi bản ghi liên kết qua trường “object” là “big school”. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “attends holds” được bật và cờ “stated” không được bật. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “attends is in” được bật. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “attends is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “attends is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is grandparent of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “grandparent of is in”. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “grandparent of is in” được bật. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Số lượng is grandparent of paths liên quan đến is grandparent of links đó. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “grandparent of stated here” được bật hoặc is grandparent of from is grandparent of paths count lớn hơn 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “grandparent of holds” được bật và cờ “stated” không được bật. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “grandparent of is in” được bật. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “grandparent of is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “grandparent of is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is sibling of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “sibling of is in”. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “sibling of is in” được bật. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “sibling of is in” được bật, cờ “symmetric is on” được bật và subject khác object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Số lượng is sibling of links liên quan đến is sibling of links đó. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “sibling of stated here” được bật hoặc is sibling of from is sibling of links reversed count lớn hơn 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “sibling of holds” được bật và cờ “stated” không được bật. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “sibling of is in” được bật. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “sibling of is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “sibling of is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is ancestor of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “ancestor of is in”. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “ancestor of is in” được bật. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Số lượng is parent of links liên quan đến is ancestor of links đó. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “ancestor of stated here” được bật hoặc is ancestor of from is parent of links count lớn hơn 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Thuộc tính đã được định nghĩa. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Số lượng vw is ancestor of links closure where holds directly liên quan đến is ancestor of links đó. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “holds directly” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật và is ancestor of reach count lớn hơn 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “ancestor of holds” được bật và cờ “stated” không được bật. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “ancestor of is in” được bật. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “ancestor of is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “ancestor of is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ is classmate of ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “classmate of is in”. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “classmate of is in” được bật. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “classmate of is in” được bật, cờ “symmetric is on” được bật và subject khác object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Số lượng is classmate of links liên quan đến is classmate of links đó. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Đúng khi ít nhất một trong các điều kiện sau đúng: cờ “classmate of stated here” được bật hoặc is classmate of from is classmate of links reversed count lớn hơn 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “classmate of holds” được bật và cờ “stated” không được bật. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “classmate of is in” được bật. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “classmate of is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “classmate of is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ plays at ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “plays at is in” được bật. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “plays at holds” được bật và cờ “stated” không được bật. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “plays at is in” được bật. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “plays at is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “plays at is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Được tính bằng subject label, tiếp theo là “ teaches ”, tiếp theo là object label. | _The row in words._ |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Is Stated | Thuộc tính đã được định nghĩa. | — |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “in”. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “teaches is in” được bật. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Đúng khi tất cả các điều kiện sau đều đúng: cờ “teaches holds” được bật và cờ “stated” không được bật. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Trường “name” của bản ghi liên kết qua trường “subject”. | _The name of the individual the row begins at._ |
| Object Label | Trường “name” của bản ghi liên kết qua trường “object”. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Đúng khi tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “teaches is in” được bật. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “teaches is concluded” được bật; trong mọi trường hợp còn lại, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Được xác định theo thứ tự ưu tiên: 1 nếu cờ “teaches is stated and in” được bật; trong mọi trường hợp còn lại, 0. | _How many facts this row states._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Table** | ERB table được định danh bằng trường “table name”. | — |
| Table Name | Thuộc tính đã được định nghĩa. | — |
| Ontology Role | Thuộc tính đã được định nghĩa. | — |
| Ontology Label | Thuộc tính đã được định nghĩa. | — |
| Rdfs Label | Thuộc tính đã được định nghĩa. | — |
| Subject Field | Thuộc tính đã được định nghĩa. | — |
| Object Field | Thuộc tính đã được định nghĩa. | — |
| Value Field | Thuộc tính đã được định nghĩa. | — |
| Stated Field | Thuộc tính đã được định nghĩa. | — |
| Inverse Label | Thuộc tính đã được định nghĩa. | — |
| Inverse Rdfs Label | Thuộc tính đã được định nghĩa. | — |
| Inverse Stated Field | Thuộc tính đã được định nghĩa. | — |
| Is Symmetric | Thuộc tính đã được định nghĩa. | — |
| Is Transitive | Thuộc tính đã được định nghĩa. | — |
| Is Functional | Thuộc tính đã được định nghĩa. | — |
| Is Irreflexive | Thuộc tính đã được định nghĩa. | — |
| Is Asymmetric | Thuộc tính đã được định nghĩa. | — |
| Sub Property of | Thuộc tính đã được định nghĩa. | — |
| Disjoint With | Thuộc tính đã được định nghĩa. | — |
| Chain of | Thuộc tính đã được định nghĩa. | — |
| Domain Class | Thuộc tính đã được định nghĩa. | — |
| Range Class | Thuộc tính đã được định nghĩa. | — |

<details open>
<summary>Dữ liệu mẫu</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | Person | Person |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Field** | ERB field được định danh bằng trường “ERB table”. | — |
| ERB Table | Thuộc tính đã được định nghĩa. | — |
| Field Name | Thuộc tính đã được định nghĩa. | — |
| Ontology Role | Thuộc tính đã được định nghĩa. | — |
| Ontology Label | Thuộc tính đã được định nghĩa. | — |
| Type of | Thuộc tính đã được định nghĩa. | — |
| Rdfs Label | Thuộc tính đã được định nghĩa. | — |
| Disjoint Classes | Thuộc tính đã được định nghĩa. | — |
| Rows are Distinct | Thuộc tính đã được định nghĩa. | — |
| Is Functional | Thuộc tính đã được định nghĩa. | — |
| Is Symmetric | Thuộc tính đã được định nghĩa. | — |
| Is Transitive | Thuộc tính đã được định nghĩa. | — |
| Is Irreflexive | Thuộc tính đã được định nghĩa. | — |
| Is Asymmetric | Thuộc tính đã được định nghĩa. | — |
| Sub Property of | Thuộc tính đã được định nghĩa. | — |
| Disjoint With | Thuộc tính đã được định nghĩa. | — |
| Domain Class | Thuộc tính đã được định nghĩa. | — |
| Range Class | Thuộc tính đã được định nghĩa. | — |
| Intersection of | Thuộc tính đã được định nghĩa. | — |
| On Property | Thuộc tính đã được định nghĩa. | — |
| On Inverse | Thuộc tính đã được định nghĩa. | — |
| Has Value | Thuộc tính đã được định nghĩa. | — |
| Some Values From | Thuộc tính đã được định nghĩa. | — |
| Min Count | Thuộc tính đã được định nghĩa. | — |
| On Class | Thuộc tính đã được định nghĩa. | — |

<details open>
<summary>Dữ liệu mẫu</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Thuộc tính đã được định nghĩa. | — |
| Predicate | Thuộc tính đã được định nghĩa. | — |
| Object | Thuộc tính đã được định nghĩa. | — |
| Object is Literal | Thuộc tính đã được định nghĩa. | — |
| Datatype | Thuộc tính đã được định nghĩa. | — |
| Turtle | Thuộc tính đã được định nghĩa. | — |

<details open>
<summary>Dữ liệu mẫu</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary được định danh bằng trường “label”. | — |
| Label | Thuộc tính đã được định nghĩa. | — |
| Namespace | Thuộc tính đã được định nghĩa. | — |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link được định danh bằng trường “thing”. | — |
| Thing | Thuộc tính đã được định nghĩa. | — |
| Property | Thuộc tính đã được định nghĩa. | — |
| Relation | Thuộc tính đã được định nghĩa. | — |
| Vocabulary | Thuộc tính đã được định nghĩa. | — |
| Local Name | Thuộc tính đã được định nghĩa. | — |
| Outside Label | Thuộc tính đã được định nghĩa. | — |

<details open>
<summary>Dữ liệu mẫu</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Thuộc tính đã được định nghĩa. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Thuộc tính đã được định nghĩa. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Thuộc tính đã được định nghĩa. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Thuộc tính đã được định nghĩa. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Thuộc tính đã được định nghĩa. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Thuộc tính đã được định nghĩa. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Thuộc tính đã được định nghĩa. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Thuộc tính đã được định nghĩa. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Thuộc tính đã được định nghĩa. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Thuộc tính đã được định nghĩa. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Thuộc tính đã được định nghĩa. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Thuộc tính đã được định nghĩa. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Thuộc tính đã được định nghĩa. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Thuộc tính đã được định nghĩa. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Thuộc tính đã được định nghĩa. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Thuộc tính đã được định nghĩa. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Thuộc tính đã được định nghĩa. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Thuộc tính đã được định nghĩa. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Thuộc tính đã được định nghĩa. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Thuộc tính đã được định nghĩa. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Thuộc tính đã được định nghĩa. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Thuộc tính đã được định nghĩa. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Thuộc tính đã được định nghĩa. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Empty Building Class is in | Thuộc tính đã được định nghĩa. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Person Class is in | Thuộc tính đã được định nghĩa. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Thuộc tính đã được định nghĩa. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Thuộc tính đã được định nghĩa. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Thuộc tính đã được định nghĩa. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Thuộc tính đã được định nghĩa. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Thuộc tính đã được định nghĩa. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Thuộc tính đã được định nghĩa. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Thuộc tính đã được định nghĩa. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Được tính bằng thời điểm số giây tính từ clock set at đến ngày giờ hiện tại nhân clock speed làm tròn đến 0 chữ số thập phân giây sau clock instant nếu tất cả các điều kiện sau đều đúng: cờ “clock is running” được bật và clock set at có giá trị, trong mọi trường hợp còn lại là clock instant nếu clock instant có giá trị, trong mọi trường hợp còn lại là giá trị trống. ⚠︎ máy móc <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Thuộc tính đã được định nghĩa. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các attends links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các attends links liên quan đến reasoning đó. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các individuals liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Giá trị tổng cộng của trường “stated count” trên các individuals liên quan đến reasoning đó. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is ancestor of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is ancestor of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is classmate of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is classmate of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is friend of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is friend of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is grandparent of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is grandparent of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is parent of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Giá trị tổng cộng của trường “contradiction count” trên các is parent of links liên quan đến reasoning đó. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is parent of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is sibling of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is sibling of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các is spouse of links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các is spouse of links liên quan đến reasoning đó. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các plays at links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các plays at links liên quan đến reasoning đó. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Giá trị tổng cộng của trường “conclusion count” trên các teaches links liên quan đến reasoning đó. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Giá trị tổng cộng của trường “stated count” trên các teaches links liên quan đến reasoning đó. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “bandstand”. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “big school”. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “big school student”. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “building”. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Empty Building Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “empty building”. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Person Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person”. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “school”. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “student”. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “teacher”. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Được tính bằng attends links stated count cộng individuals stated count cộng is ancestor of links stated count cộng is classmate of links stated count cộng is friend of links stated count cộng is grandparent of links stated count cộng is parent of links stated count cộng is sibling of links stated count cộng is spouse of links stated count cộng plays at links stated count cộng teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Được tính bằng attends links conclusion count cộng individuals conclusion count cộng is ancestor of links conclusion count cộng is classmate of links conclusion count cộng is friend of links conclusion count cộng is grandparent of links conclusion count cộng is parent of links conclusion count cộng is sibling of links conclusion count cộng is spouse of links conclusion count cộng plays at links conclusion count cộng teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Có cùng giá trị với trường “is parent of links contradiction count” của chính reasoning đó. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Được tính bằng 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Đúng khi tất cả các điều kiện sau đều đúng: count of contradictions là 0 và count of violations là 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Empty Building Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Empty Building Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | false | true | false | true | false | true | true | true | false | false | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-24T03:10:27+00:00 | 3 | 0 | 4 | 18 | 15 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 8 | 1 | 4 | 1 | 28 | 27 | 0 | 0 | true |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Được tính bằng path start label, tiếp theo là “ is grandparent of ”, tiếp theo là path end label, tiếp theo là “ through ”, tiếp theo là middle label. | _The row in words._ |
| Upper | Thuộc tính đã được định nghĩa. | _The row that makes isParentOf true._ |
| Lower | Thuộc tính đã được định nghĩa. | _The row that makes isParentOf true._ |
| Path Start | Trường “subject” của bản ghi liên kết qua trường “upper”. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Trường “object” của bản ghi liên kết qua trường “upper”. | _Where the isParentOf fact ends._ |
| Lower Start | Trường “subject” của bản ghi liên kết qua trường “lower”. | _Where the isParentOf fact begins._ |
| Path End | Trường “object” của bản ghi liên kết qua trường “lower”. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Đúng khi bản ghi liên kết qua trường “upper” là “parent of holds”. | _Whether the isParentOf fact holds._ |
| Lower Holds | Đúng khi bản ghi liên kết qua trường “lower” là “parent of holds”. | _Whether the isParentOf fact holds._ |
| Reasoning | Thuộc tính đã được định nghĩa. | _The row of Reasoning this row reads its switches from._ |
| Meets | Đúng khi tất cả các điều kiện sau đều đúng: middle là lower start và path start khác path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Đúng khi bản ghi liên kết qua trường “reasoning” là “on”. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Đúng khi tất cả các điều kiện sau đều đúng: cờ “meets” được bật, cờ “chain is on” được bật, cờ “upper holds” được bật và cờ “lower holds” được bật. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Đúng khi bản ghi liên kết qua trường “reasoning” là “grandparent of is in”. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Đúng khi tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “grandparent of is in” được bật. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | Trường “subject label” của bản ghi liên kết qua trường “upper”. | _The name of the individual the path begins at._ |
| Middle Label | Trường “object label” của bản ghi liên kết qua trường “upper”. | _The name of the individual the path passes through._ |
| Path End Label | Trường “object label” của bản ghi liên kết qua trường “lower”. | _The name of the individual the path ends at._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ đánh dấu cột được tính._

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Thuộc tính đã được định nghĩa. | _link (a property's fact) or class (a membership)._ |
| Term | Thuộc tính đã được định nghĩa. | _The property or the class._ |
| Words | Thuộc tính đã được định nghĩa. | _The term in words: its label where the ontology gives one._ |
| Table Name | Thuộc tính đã được định nghĩa. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Thuộc tính đã được định nghĩa. | _The field holding who the fact is said of._ |
| Object Field | Thuộc tính đã được định nghĩa. | _The field holding what it links to; none for a class._ |
| Holds Field | Thuộc tính đã được định nghĩa. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Thuộc tính đã được định nghĩa. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Thuộc tính đã được định nghĩa. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Thuộc tính đã được định nghĩa. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Thuộc tính đã được định nghĩa. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Thuộc tính đã được định nghĩa. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Thuộc tính đã được định nghĩa. | _The table whose rows can fail it._ |
| Subject Field | Thuộc tính đã được định nghĩa. | _The field holding the first individual._ |
| Object Field | Thuộc tính đã được định nghĩa. | _The field holding the second; none for classes._ |
| Flag Field | Thuộc tính đã được định nghĩa. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Thuộc tính đã được định nghĩa. | _What it says._ |
| Why | Thuộc tính đã được định nghĩa. | _Why no formula reads it._ |

| Thuật ngữ | Mô tả | Ghi chú diễn giải |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Thuộc tính đã được định nghĩa. | _The class in words._ |
| Intersection of | Thuộc tính đã được định nghĩa. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Thuộc tính đã được định nghĩa. | _The property the definition asks about._ |
| On Inverse | Thuộc tính đã được định nghĩa. | _TRUE when the property is read backwards._ |
| Has Value | Thuộc tính đã được định nghĩa. | _The value, or the individual, the property must have._ |
| Some Values From | Thuộc tính đã được định nghĩa. | _The class at least one of the property's values must be of._ |
| Min Count | Thuộc tính đã được định nghĩa. | _The least number of the property's values._ |
| Min Count From | Thuộc tính đã được định nghĩa. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Thuộc tính đã được định nghĩa. | _The class the counted values must be of._ |
| Max Count | Thuộc tính đã được định nghĩa. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Thuộc tính đã được định nghĩa. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Thuộc tính đã được định nghĩa. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Thuộc tính đã được định nghĩa. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Thuộc tính đã được định nghĩa. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Thuộc tính đã được định nghĩa. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Dữ liệu mẫu</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Kiểu dữ kiện

- Mỗi **is parent of links** có thể tham chiếu đến một **individual**
- Mỗi **is friend of links** có thể tham chiếu đến một **individual**
- Mỗi **is spouse of links** có thể tham chiếu đến một **individual**
- Mỗi **attends link** có thể tham chiếu đến một **individual**
- Mỗi **is grandparent of links** có thể tham chiếu đến một **individual**
- Mỗi **is sibling of links** có thể tham chiếu đến một **individual**
- Mỗi **is ancestor of links** có thể tham chiếu đến một **individual**
- Mỗi **is classmate of links** có thể tham chiếu đến một **individual**
- Mỗi **plays at link** có thể tham chiếu đến một **individual**
- Mỗi **teaches link** có thể tham chiếu đến một **individual**
- Mỗi **is grandparent of paths** có thể tham chiếu đến một **is parent of links**

## 2b Quy tắc về tính đến được

_Quy tắc về tính đến được là một bao đóng bắc cầu: quan hệ không chỉ đúng một cách
trực tiếp mà còn đúng qua bất kỳ chuỗi nào của chính quan hệ đó. Các cạnh được khẳng định là
nguồn sự thật duy nhất; các cạnh được suy ra là hệ quả tất yếu của chúng._

- **Is Ancestor of Closure** — một is ancestor of links đến được từ một is ancestor of links khác thông qua quan hệ **is ancestor of**
  khi có thể đi từ is ancestor of links thứ nhất đến is ancestor of links thứ hai bằng cách lần theo một hoặc nhiều cạnh **is ancestor of**
  (mỗi cạnh đi từ trường “subject” đến trường “object”), bất kể đường đi đó được khẳng định trực tiếp hay được suy ra theo tính bắc cầu.
  - Một cạnh **được khẳng định** khi nó tồn tại trực tiếp trong bảng is ancestor of links; cạnh đó **được suy ra**
    khi không có cạnh trực tiếp nào nêu ra nó, nhưng nó là hệ quả của một chuỗi các cạnh được khẳng định.
  - **Khoảng cách bước nhảy** của một cặp đến được là độ dài của chuỗi ngắn nhất như vậy
    (bằng 1 đối với cạnh được khẳng định trực tiếp).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Quy tắc tác nghiệp

_Chưa có quy tắc tác nghiệp nào. Các trường bắt buộc và khóa ngoại tự động hàm ý những quy tắc
cấu trúc dạng `phải`; để khai báo nghĩa vụ ngữ nghĩa (`phải` / `không được` / `nên`), hãy thêm một bảng **Constraints** có các dòng trỏ tới
những trường logic được tính. Xem README của công cụ để biết quy ước về các cột._

## 4 Quy tắc định nghĩa

_Mọi phát biểu đều diễn đạt sự thật trong lĩnh vực nghiệp vụ; chúng không phải là
thủ tục, cũng không phải là mệnh lệnh. Tài liệu dùng “chỉ khi” thay cho “khi và chỉ khi” để một
điều kiện cần một chiều không bị hiểu nhầm thành một quan hệ tương đương. Nhãn
**⚠︎ máy móc** đánh dấu quy tắc có cách diễn đạt tất định, trung thành với công thức
nhưng còn vụng — đó là gợi ý cho một lượt biên tập lại (không bắt buộc) về sau, không phải là lỗi._

| ID | Quy tắc khai báo |
|----|------------------|
| **DR-1 Name** | Trường “name” của mỗi individual được xác định theo thứ tự ưu tiên sau:<br>1. individual ID, nếu label để trống;<br>2. trong mọi trường hợp còn lại, label. |
| **DR-2 Bandstand Class is in** | Trường “bandstand class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-3 Is Bandstand** | Mỗi individual được coi là “bandstand” nếu tất cả các điều kiện sau đều đúng: cờ “bandstand class is in” được bật và cờ “stated bandstand” được bật. |
| **DR-4 Attends As Object Count** | Trường “attends as object count” của mỗi individual là số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds”. |
| **DR-5 Domain Range is on** | Trường “domain range is on” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-6 Is School by Domain** | Mỗi individual được coi là “school by domain” nếu tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và attends as object count lớn hơn 0. |
| **DR-7 School Class is in** | Trường “school class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-8 Is School** | Mỗi individual được coi là “school” nếu tất cả các điều kiện sau đều đúng: cờ “school class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated school” được bật hoặc cờ “school by domain” được bật. |
| **DR-9 Attends As Subject Count** | Trường “attends as subject count” của mỗi individual là số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds”. |
| **DR-10 Is Student by Domain** | Mỗi individual được coi là “student by domain” nếu tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và ít nhất một trong các điều kiện sau đúng: attends as subject count lớn hơn 0, has grade level có giá trị hoặc has role có giá trị. |
| **DR-11 Student Class is in** | Trường “student class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-12 Is Student** | Mỗi individual được coi là “student” nếu tất cả các điều kiện sau đều đúng: cờ “student class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated student” được bật hoặc cờ “student by domain” được bật. |
| **DR-13 Big School Min Size** | Trường “big school min size” của mỗi individual được lấy từ bản ghi liên kết qua trường “reasoning”. |
| **DR-14 Big School Count** | Trường “big school count” của mỗi individual là số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds” và là “subject is student”. |
| **DR-15 Big School Class is in** | Trường “big school class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-16 Is Big School** | Mỗi individual được coi là “big school” nếu tất cả các điều kiện sau đều đúng: cờ “big school class is in” được bật và tất cả các điều kiện sau đều đúng: cờ “school” được bật và big school count không nhỏ hơn big school min size. |
| **DR-17 Big School Student Count** | Trường “big school student count” của mỗi individual là số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds” và là “object is big school”. |
| **DR-18 Big School Student Class is in** | Trường “big school student class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-19 Is Big School Student** | Mỗi individual được coi là “big school student” nếu tất cả các điều kiện sau đều đúng: cờ “big school student class is in” được bật và big school student count lớn hơn 0. |
| **DR-20 Subclass is on** | Trường “subclass is on” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-21 Is Building by Subclass** | Mỗi individual được coi là “building by subclass” nếu tất cả các điều kiện sau đều đúng: cờ “subclass is on” được bật và cờ “school” được bật. |
| **DR-22 Building Class is in** | Trường “building class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-23 Is Building** | Mỗi individual được coi là “building” nếu tất cả các điều kiện sau đều đúng: cờ “building class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated building” được bật hoặc cờ “building by subclass” được bật. |
| **DR-24 Empty Building Count** | Trường “empty building count” của mỗi individual là số lượng attends links liên quan đến individual đó, chỉ tính các bản ghi thỏa điều kiện “attends holds”. |
| **DR-25 Empty Building Class is in** | Trường “empty building class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-26 Is Empty Building** | Mỗi individual được coi là “empty building” nếu tất cả các điều kiện sau đều đúng: cờ “empty building class is in” được bật và tất cả các điều kiện sau đều đúng: cờ “building” được bật và empty building count là 0. |
| **DR-27 Is Friend of As Subject Count** | Trường “is friend of as subject count” của mỗi individual là số lượng is friend of links liên quan đến individual đó, chỉ tính các bản ghi là “friend of holds”. |
| **DR-28 Is Parent of As Subject Count** | Trường “is parent of as subject count” của mỗi individual là số lượng is parent of links liên quan đến individual đó, chỉ tính các bản ghi là “parent of holds”. |
| **DR-29 Is Sibling of As Subject Count** | Trường “is sibling of as subject count” của mỗi individual là số lượng is sibling of links liên quan đến individual đó, chỉ tính các bản ghi là “sibling of holds”. |
| **DR-30 Is Spouse of As Subject Count** | Trường “is spouse of as subject count” của mỗi individual là số lượng is spouse of links liên quan đến individual đó, chỉ tính các bản ghi là “spouse of holds”. |
| **DR-31 Is Friend of As Object Count** | Trường “is friend of as object count” của mỗi individual là số lượng is friend of links liên quan đến individual đó, chỉ tính các bản ghi là “friend of holds”. |
| **DR-32 Is Parent of As Object Count** | Trường “is parent of as object count” của mỗi individual là số lượng is parent of links liên quan đến individual đó, chỉ tính các bản ghi là “parent of holds”. |
| **DR-33 Is Person by Domain** | Mỗi individual được coi là “person by domain” nếu tất cả các điều kiện sau đều đúng: cờ “domain range is on” được bật và ít nhất một trong các điều kiện sau đúng: is friend of as subject count lớn hơn 0; is parent of as subject count lớn hơn 0; is sibling of as subject count lớn hơn 0; is spouse of as subject count lớn hơn 0; is friend of as object count lớn hơn 0; is parent of as object count lớn hơn 0; has address có giá trị; has favorite color có giá trị; hoặc is juggler, tiếp theo là chuỗi rỗng có giá trị. |
| **DR-34 Is Person by Subclass** | Mỗi individual được coi là “person by subclass” nếu tất cả các điều kiện sau đều đúng: cờ “subclass is on” được bật và cờ “student” được bật. |
| **DR-35 Person Class is in** | Trường “person class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-36 Is Person** | Mỗi individual được coi là “person” nếu tất cả các điều kiện sau đều đúng: cờ “person class is in” được bật và ít nhất một trong các điều kiện sau đúng: cờ “stated person” được bật, cờ “person by domain” được bật hoặc cờ “person by subclass” được bật. |
| **DR-37 Teacher Class is in** | Trường “teacher class is in” của mỗi individual có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-38 Is Teacher** | Mỗi individual được coi là “teacher” nếu tất cả các điều kiện sau đều đúng: cờ “teacher class is in” được bật và cờ “stated teacher” được bật. |
| **DR-39 Is Bandstand Concluded** | Mỗi individual được coi là “bandstand concluded” nếu tất cả các điều kiện sau đều đúng: cờ “bandstand” được bật và cờ “stated bandstand” không được bật. |
| **DR-40 Is Building Concluded** | Mỗi individual được coi là “building concluded” nếu tất cả các điều kiện sau đều đúng: cờ “building” được bật và cờ “stated building” không được bật. |
| **DR-41 Is Person Concluded** | Mỗi individual được coi là “person concluded” nếu tất cả các điều kiện sau đều đúng: cờ “person” được bật và cờ “stated person” không được bật. |
| **DR-42 Is School Concluded** | Mỗi individual được coi là “school concluded” nếu tất cả các điều kiện sau đều đúng: cờ “school” được bật và cờ “stated school” không được bật. |
| **DR-43 Is Student Concluded** | Mỗi individual được coi là “student concluded” nếu tất cả các điều kiện sau đều đúng: cờ “student” được bật và cờ “stated student” không được bật. |
| **DR-44 Is Teacher Concluded** | Mỗi individual được coi là “teacher concluded” nếu tất cả các điều kiện sau đều đúng: cờ “teacher” được bật và cờ “stated teacher” không được bật. |
| **DR-45 Is Stated Bandstand and in** | Mỗi individual được coi là “stated bandstand and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated bandstand” được bật và cờ “bandstand class is in” được bật. |
| **DR-46 Is Stated Building and in** | Mỗi individual được coi là “stated building and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated building” được bật và cờ “building class is in” được bật. |
| **DR-47 Is Stated Person and in** | Mỗi individual được coi là “stated person and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated person” được bật và cờ “person class is in” được bật. |
| **DR-48 Is Stated School and in** | Mỗi individual được coi là “stated school and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated school” được bật và cờ “school class is in” được bật. |
| **DR-49 Is Stated Student and in** | Mỗi individual được coi là “stated student and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated student” được bật và cờ “student class is in” được bật. |
| **DR-50 Is Stated Teacher and in** | Mỗi individual được coi là “stated teacher and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated teacher” được bật và cờ “teacher class is in” được bật. |
| **DR-51 Conclusion Count** | Trường “conclusion count” của mỗi individual được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “bandstand concluded” được bật, cờ “big school” được bật, cờ “big school student” được bật, cờ “building concluded” được bật, cờ “empty building” được bật, cờ “person concluded” được bật, cờ “school concluded” được bật, cờ “student concluded” được bật và cờ “teacher concluded” được bật. |
| **DR-52 Stated Count** | Trường “stated count” của mỗi individual được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “stated bandstand and in” được bật; cờ “stated building and in” được bật; cờ “stated person and in” được bật; cờ “stated school and in” được bật; cờ “stated student and in” được bật; cờ “stated teacher and in” được bật; has address có giá trị; has favorite color có giá trị; has grade level có giá trị; has role có giá trị; và is juggler, tiếp theo là chuỗi rỗng có giá trị. |
| **DR-53 Name** | Trường “name” của mỗi is parent of links được tính bằng subject label, tiếp theo là “ is parent of ”, tiếp theo là object label. |
| **DR-54 Is Child of is in** | Trường “is child of is in” của mỗi is parent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “child of is in”. |
| **DR-55 Is Parent of is in** | Trường “is parent of is in” của mỗi is parent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “parent of is in”. |
| **DR-56 Inverse is on** | Trường “inverse is on” của mỗi is parent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-57 Is Child of Holds Reversed** | Mỗi is parent of links được coi là “child of holds reversed” nếu ít nhất một trong các điều kiện sau đúng: tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “child of is in” được bật, cờ “parent of is in” được bật, cờ “inverse is on” được bật và subject khác object hoặc tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật và cờ “child of is in” được bật. |
| **DR-58 Is Parent of Holds** | Mỗi is parent of links được coi là “parent of holds” nếu ít nhất một trong các điều kiện sau đúng: tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “parent of is in” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật, cờ “child of is in” được bật, cờ “parent of is in” được bật, cờ “inverse is on” được bật và subject khác object. |
| **DR-59 Is Ancestor of is in** | Trường “is ancestor of is in” của mỗi is parent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “ancestor of is in”. |
| **DR-60 Subproperty is on** | Trường “subproperty is on” của mỗi is parent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-61 Is Ancestor of Holds** | Mỗi is parent of links được coi là “ancestor of holds” nếu ít nhất một trong các điều kiện sau đúng: tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “ancestor of is in” được bật, cờ “parent of is in” được bật, cờ “subproperty is on” được bật và subject khác object hoặc tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật, cờ “ancestor of is in” được bật, cờ “child of is in” được bật, cờ “parent of is in” được bật, cờ “inverse is on” được bật, cờ “subproperty is on” được bật và subject khác object. |
| **DR-62 Is Child of is Concluded Reversed** | Mỗi is parent of links được coi là “child of is concluded reversed” nếu tất cả các điều kiện sau đều đúng: cờ “child of holds reversed” được bật và cờ “stated as inverse” không được bật. |
| **DR-63 Is Parent of is Concluded** | Mỗi is parent of links được coi là “parent of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “parent of holds” được bật và cờ “stated” không được bật. |
| **DR-64 Is Parent of Meets is Spouse of Count** | Trường “is parent of meets is spouse of count” của mỗi is parent of links là số lượng is spouse of links liên quan đến is parent of links đó. |
| **DR-65 Disjoint is on** | Trường “disjoint is on” của mỗi is parent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-66 Is Parent of Clashes is Spouse of** | Mỗi is parent of links được coi là “parent of clashes is spouse of” nếu tất cả các điều kiện sau đều đúng: cờ “disjoint is on” được bật, cờ “parent of holds” được bật và is parent of meets is spouse of count lớn hơn 0. |
| **DR-67 Subject Label** | Trường “subject label” của mỗi is parent of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-68 Object Label** | Trường “object label” của mỗi is parent of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-69 Is Child of is Stated and in** | Mỗi is parent of links được coi là “child of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated as inverse” được bật và cờ “child of is in” được bật. |
| **DR-70 Is Parent of is Stated and in** | Mỗi is parent of links được coi là “parent of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “parent of is in” được bật. |
| **DR-71 Conclusion Count** | Trường “conclusion count” của mỗi is parent of links được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “child of is concluded reversed” được bật và cờ “parent of is concluded” được bật. |
| **DR-72 Contradiction Count** | Trường “contradiction count” của mỗi is parent of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “parent of clashes is spouse of” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-73 Stated Count** | Trường “stated count” của mỗi is parent of links được tính bằng số điều kiện đúng trong các điều kiện sau: cờ “child of is stated and in” được bật và cờ “parent of is stated and in” được bật. |
| **DR-74 Name** | Trường “name” của mỗi is friend of links được tính bằng subject label, tiếp theo là “ is friend of ”, tiếp theo là object label. |
| **DR-75 Is Friend of is in** | Trường “is friend of is in” của mỗi is friend of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “friend of is in”. |
| **DR-76 Is Friend of Stated Here** | Mỗi is friend of links được coi là “friend of stated here” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “friend of is in” được bật. |
| **DR-77 Symmetric is on** | Trường “symmetric is on” của mỗi is friend of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-78 Is Friend of Holds Reversed** | Mỗi is friend of links được coi là “friend of holds reversed” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “friend of is in” được bật, cờ “symmetric is on” được bật và subject khác object. |
| **DR-79 Is Friend of From is Friend of Links Reversed Count** | Trường “is friend of from is friend of links reversed count” của mỗi is friend of links là số lượng is friend of links liên quan đến is friend of links đó. |
| **DR-80 Is Friend of Holds** | Mỗi is friend of links được coi là “friend of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “friend of stated here” được bật hoặc is friend of from is friend of links reversed count lớn hơn 0. |
| **DR-81 Is Friend of is Concluded** | Mỗi is friend of links được coi là “friend of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “friend of holds” được bật và cờ “stated” không được bật. |
| **DR-82 Subject Label** | Trường “subject label” của mỗi is friend of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-83 Object Label** | Trường “object label” của mỗi is friend of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-84 Is Friend of is Stated and in** | Mỗi is friend of links được coi là “friend of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “friend of is in” được bật. |
| **DR-85 Conclusion Count** | Trường “conclusion count” của mỗi is friend of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “friend of is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-86 Stated Count** | Trường “stated count” của mỗi is friend of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “friend of is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-87 Name** | Trường “name” của mỗi is spouse of links được tính bằng subject label, tiếp theo là “ is spouse of ”, tiếp theo là object label. |
| **DR-88 Is Spouse of is in** | Trường “is spouse of is in” của mỗi is spouse of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “spouse of is in”. |
| **DR-89 Is Spouse of Stated Here** | Mỗi is spouse of links được coi là “spouse of stated here” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “spouse of is in” được bật. |
| **DR-90 Symmetric is on** | Trường “symmetric is on” của mỗi is spouse of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-91 Is Spouse of Holds Reversed** | Mỗi is spouse of links được coi là “spouse of holds reversed” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “spouse of is in” được bật, cờ “symmetric is on” được bật và subject khác object. |
| **DR-92 Is Spouse of From is Spouse of Links Reversed Count** | Trường “is spouse of from is spouse of links reversed count” của mỗi is spouse of links là số lượng is spouse of links liên quan đến is spouse of links đó. |
| **DR-93 Is Spouse of Holds** | Mỗi is spouse of links được coi là “spouse of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “spouse of stated here” được bật hoặc is spouse of from is spouse of links reversed count lớn hơn 0. |
| **DR-94 Is Spouse of is Concluded** | Mỗi is spouse of links được coi là “spouse of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “spouse of holds” được bật và cờ “stated” không được bật. |
| **DR-95 Subject Label** | Trường “subject label” của mỗi is spouse of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-96 Object Label** | Trường “object label” của mỗi is spouse of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-97 Is Spouse of is Stated and in** | Mỗi is spouse of links được coi là “spouse of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “spouse of is in” được bật. |
| **DR-98 Conclusion Count** | Trường “conclusion count” của mỗi is spouse of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “spouse of is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-99 Stated Count** | Trường “stated count” của mỗi is spouse of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “spouse of is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-100 Name** | Trường “name” của mỗi attends link được tính bằng subject label, tiếp theo là “ attends ”, tiếp theo là object label. |
| **DR-101 Attends is in** | Trường “attends is in” của mỗi attends link có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-102 Attends Holds** | Mỗi attends link được coi là thỏa điều kiện “attends holds” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “attends is in” được bật. |
| **DR-103 Subject is Student** | Trường “subject is student” của mỗi attends link có giá trị đúng khi bản ghi liên kết qua trường “subject” là “student”. |
| **DR-104 Object is Big School** | Trường “object is big school” của mỗi attends link có giá trị đúng khi bản ghi liên kết qua trường “object” là “big school”. |
| **DR-105 Attends is Concluded** | Mỗi attends link được coi là thỏa điều kiện “attends is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “attends holds” được bật và cờ “stated” không được bật. |
| **DR-106 Subject Label** | Trường “subject label” của mỗi attends link là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-107 Object Label** | Trường “object label” của mỗi attends link là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-108 Attends is Stated and in** | Mỗi attends link được coi là thỏa điều kiện “attends is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “attends is in” được bật. |
| **DR-109 Conclusion Count** | Trường “conclusion count” của mỗi attends link được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “attends is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-110 Stated Count** | Trường “stated count” của mỗi attends link được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “attends is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-111 Name** | Trường “name” của mỗi is grandparent of links được tính bằng subject label, tiếp theo là “ is grandparent of ”, tiếp theo là object label. |
| **DR-112 Is Grandparent of is in** | Trường “is grandparent of is in” của mỗi is grandparent of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “grandparent of is in”. |
| **DR-113 Is Grandparent of Stated Here** | Mỗi is grandparent of links được coi là “grandparent of stated here” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “grandparent of is in” được bật. |
| **DR-114 Is Grandparent of From is Grandparent of Paths Count** | Trường “is grandparent of from is grandparent of paths count” của mỗi is grandparent of links là số lượng is grandparent of paths liên quan đến is grandparent of links đó. |
| **DR-115 Is Grandparent of Holds** | Mỗi is grandparent of links được coi là “grandparent of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “grandparent of stated here” được bật hoặc is grandparent of from is grandparent of paths count lớn hơn 0. |
| **DR-116 Is Grandparent of is Concluded** | Mỗi is grandparent of links được coi là “grandparent of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “grandparent of holds” được bật và cờ “stated” không được bật. |
| **DR-117 Subject Label** | Trường “subject label” của mỗi is grandparent of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-118 Object Label** | Trường “object label” của mỗi is grandparent of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-119 Is Grandparent of is Stated and in** | Mỗi is grandparent of links được coi là “grandparent of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “grandparent of is in” được bật. |
| **DR-120 Conclusion Count** | Trường “conclusion count” của mỗi is grandparent of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “grandparent of is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-121 Stated Count** | Trường “stated count” của mỗi is grandparent of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “grandparent of is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-122 Name** | Trường “name” của mỗi is sibling of links được tính bằng subject label, tiếp theo là “ is sibling of ”, tiếp theo là object label. |
| **DR-123 Is Sibling of is in** | Trường “is sibling of is in” của mỗi is sibling of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “sibling of is in”. |
| **DR-124 Is Sibling of Stated Here** | Mỗi is sibling of links được coi là “sibling of stated here” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “sibling of is in” được bật. |
| **DR-125 Symmetric is on** | Trường “symmetric is on” của mỗi is sibling of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-126 Is Sibling of Holds Reversed** | Mỗi is sibling of links được coi là “sibling of holds reversed” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “sibling of is in” được bật, cờ “symmetric is on” được bật và subject khác object. |
| **DR-127 Is Sibling of From is Sibling of Links Reversed Count** | Trường “is sibling of from is sibling of links reversed count” của mỗi is sibling of links là số lượng is sibling of links liên quan đến is sibling of links đó. |
| **DR-128 Is Sibling of Holds** | Mỗi is sibling of links được coi là “sibling of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “sibling of stated here” được bật hoặc is sibling of from is sibling of links reversed count lớn hơn 0. |
| **DR-129 Is Sibling of is Concluded** | Mỗi is sibling of links được coi là “sibling of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “sibling of holds” được bật và cờ “stated” không được bật. |
| **DR-130 Subject Label** | Trường “subject label” của mỗi is sibling of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-131 Object Label** | Trường “object label” của mỗi is sibling of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-132 Is Sibling of is Stated and in** | Mỗi is sibling of links được coi là “sibling of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “sibling of is in” được bật. |
| **DR-133 Conclusion Count** | Trường “conclusion count” của mỗi is sibling of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “sibling of is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-134 Stated Count** | Trường “stated count” của mỗi is sibling of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “sibling of is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-135 Name** | Trường “name” của mỗi is ancestor of links được tính bằng subject label, tiếp theo là “ is ancestor of ”, tiếp theo là object label. |
| **DR-136 Is Ancestor of is in** | Trường “is ancestor of is in” của mỗi is ancestor of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “ancestor of is in”. |
| **DR-137 Is Ancestor of Stated Here** | Mỗi is ancestor of links được coi là “ancestor of stated here” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “ancestor of is in” được bật. |
| **DR-138 Is Ancestor of From is Parent of Links Count** | Trường “is ancestor of from is parent of links count” của mỗi is ancestor of links là số lượng is parent of links liên quan đến is ancestor of links đó. |
| **DR-139 Holds Directly** | Mỗi is ancestor of links được coi là thỏa điều kiện “holds directly” nếu ít nhất một trong các điều kiện sau đúng: cờ “ancestor of stated here” được bật hoặc is ancestor of from is parent of links count lớn hơn 0. |
| **DR-140 Is Ancestor of Reach Count** | Trường “is ancestor of reach count” của mỗi is ancestor of links là số lượng vw is ancestor of links closure where holds directly liên quan đến is ancestor of links đó. |
| **DR-141 Transitive is on** | Trường “transitive is on” của mỗi is ancestor of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-142 Is Ancestor of Holds** | Mỗi is ancestor of links được coi là “ancestor of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “holds directly” được bật hoặc tất cả các điều kiện sau đều đúng: cờ “transitive is on” được bật và is ancestor of reach count lớn hơn 0. |
| **DR-143 Is Ancestor of is Concluded** | Mỗi is ancestor of links được coi là “ancestor of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “ancestor of holds” được bật và cờ “stated” không được bật. |
| **DR-144 Subject Label** | Trường “subject label” của mỗi is ancestor of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-145 Object Label** | Trường “object label” của mỗi is ancestor of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-146 Is Ancestor of is Stated and in** | Mỗi is ancestor of links được coi là “ancestor of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “ancestor of is in” được bật. |
| **DR-147 Conclusion Count** | Trường “conclusion count” của mỗi is ancestor of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “ancestor of is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-148 Stated Count** | Trường “stated count” của mỗi is ancestor of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “ancestor of is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-149 Name** | Trường “name” của mỗi is classmate of links được tính bằng subject label, tiếp theo là “ is classmate of ”, tiếp theo là object label. |
| **DR-150 Is Classmate of is in** | Trường “is classmate of is in” của mỗi is classmate of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “classmate of is in”. |
| **DR-151 Is Classmate of Stated Here** | Mỗi is classmate of links được coi là “classmate of stated here” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “classmate of is in” được bật. |
| **DR-152 Symmetric is on** | Trường “symmetric is on” của mỗi is classmate of links có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-153 Is Classmate of Holds Reversed** | Mỗi is classmate of links được coi là “classmate of holds reversed” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật, cờ “classmate of is in” được bật, cờ “symmetric is on” được bật và subject khác object. |
| **DR-154 Is Classmate of From is Classmate of Links Reversed Count** | Trường “is classmate of from is classmate of links reversed count” của mỗi is classmate of links là số lượng is classmate of links liên quan đến is classmate of links đó. |
| **DR-155 Is Classmate of Holds** | Mỗi is classmate of links được coi là “classmate of holds” nếu ít nhất một trong các điều kiện sau đúng: cờ “classmate of stated here” được bật hoặc is classmate of from is classmate of links reversed count lớn hơn 0. |
| **DR-156 Is Classmate of is Concluded** | Mỗi is classmate of links được coi là “classmate of is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “classmate of holds” được bật và cờ “stated” không được bật. |
| **DR-157 Subject Label** | Trường “subject label” của mỗi is classmate of links là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-158 Object Label** | Trường “object label” của mỗi is classmate of links là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-159 Is Classmate of is Stated and in** | Mỗi is classmate of links được coi là “classmate of is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “classmate of is in” được bật. |
| **DR-160 Conclusion Count** | Trường “conclusion count” của mỗi is classmate of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “classmate of is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-161 Stated Count** | Trường “stated count” của mỗi is classmate of links được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “classmate of is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-162 Name** | Trường “name” của mỗi plays at link được tính bằng subject label, tiếp theo là “ plays at ”, tiếp theo là object label. |
| **DR-163 Plays At is in** | Trường “plays at is in” của mỗi plays at link có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-164 Plays At Holds** | Mỗi plays at link được coi là thỏa điều kiện “plays at holds” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “plays at is in” được bật. |
| **DR-165 Plays At is Concluded** | Mỗi plays at link được coi là thỏa điều kiện “plays at is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “plays at holds” được bật và cờ “stated” không được bật. |
| **DR-166 Subject Label** | Trường “subject label” của mỗi plays at link là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-167 Object Label** | Trường “object label” của mỗi plays at link là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-168 Plays At is Stated and in** | Mỗi plays at link được coi là thỏa điều kiện “plays at is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “plays at is in” được bật. |
| **DR-169 Conclusion Count** | Trường “conclusion count” của mỗi plays at link được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “plays at is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-170 Stated Count** | Trường “stated count” của mỗi plays at link được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “plays at is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-171 Name** | Trường “name” của mỗi teaches link được tính bằng subject label, tiếp theo là “ teaches ”, tiếp theo là object label. |
| **DR-172 Teaches is in** | Trường “teaches is in” của mỗi teaches link có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “in”. |
| **DR-173 Teaches Holds** | Mỗi teaches link được coi là thỏa điều kiện “teaches holds” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “teaches is in” được bật. |
| **DR-174 Teaches is Concluded** | Mỗi teaches link được coi là thỏa điều kiện “teaches is concluded” nếu tất cả các điều kiện sau đều đúng: cờ “teaches holds” được bật và cờ “stated” không được bật. |
| **DR-175 Subject Label** | Trường “subject label” của mỗi teaches link là trường “name” của bản ghi liên kết qua trường “subject”. |
| **DR-176 Object Label** | Trường “object label” của mỗi teaches link là trường “name” của bản ghi liên kết qua trường “object”. |
| **DR-177 Teaches is Stated and in** | Mỗi teaches link được coi là thỏa điều kiện “teaches is stated and in” nếu tất cả các điều kiện sau đều đúng: cờ “stated” được bật và cờ “teaches is in” được bật. |
| **DR-178 Conclusion Count** | Trường “conclusion count” của mỗi teaches link được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “teaches is concluded” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-179 Stated Count** | Trường “stated count” của mỗi teaches link được xác định theo thứ tự ưu tiên sau:<br>1. 1, nếu cờ “teaches is stated and in” được bật;<br>2. trong mọi trường hợp còn lại, 0. |
| **DR-180 World Now** | Trường “world now” của mỗi reasoning được tính bằng thời điểm số giây tính từ clock set at đến ngày giờ hiện tại nhân clock speed làm tròn đến 0 chữ số thập phân giây sau clock instant nếu tất cả các điều kiện sau đều đúng: cờ “clock is running” được bật và clock set at có giá trị, trong mọi trường hợp còn lại là clock instant nếu clock instant có giá trị, trong mọi trường hợp còn lại là giá trị trống. ⚠︎ máy móc <!-- rulespeak:reword --> |
| **DR-181 Attends Links Conclusion Count** | Trường “attends links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các attends links liên quan đến reasoning đó. |
| **DR-182 Attends Links Stated Count** | Trường “attends links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các attends links liên quan đến reasoning đó. |
| **DR-183 Individuals Conclusion Count** | Trường “individuals conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các individuals liên quan đến reasoning đó. |
| **DR-184 Individuals Stated Count** | Trường “individuals stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các individuals liên quan đến reasoning đó. |
| **DR-185 Is Ancestor of Links Conclusion Count** | Trường “is ancestor of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is ancestor of links liên quan đến reasoning đó. |
| **DR-186 Is Ancestor of Links Stated Count** | Trường “is ancestor of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is ancestor of links liên quan đến reasoning đó. |
| **DR-187 Is Classmate of Links Conclusion Count** | Trường “is classmate of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is classmate of links liên quan đến reasoning đó. |
| **DR-188 Is Classmate of Links Stated Count** | Trường “is classmate of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is classmate of links liên quan đến reasoning đó. |
| **DR-189 Is Friend of Links Conclusion Count** | Trường “is friend of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is friend of links liên quan đến reasoning đó. |
| **DR-190 Is Friend of Links Stated Count** | Trường “is friend of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is friend of links liên quan đến reasoning đó. |
| **DR-191 Is Grandparent of Links Conclusion Count** | Trường “is grandparent of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is grandparent of links liên quan đến reasoning đó. |
| **DR-192 Is Grandparent of Links Stated Count** | Trường “is grandparent of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is grandparent of links liên quan đến reasoning đó. |
| **DR-193 Is Parent of Links Conclusion Count** | Trường “is parent of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is parent of links liên quan đến reasoning đó. |
| **DR-194 Is Parent of Links Contradiction Count** | Trường “is parent of links contradiction count” của mỗi reasoning là giá trị tổng cộng của trường “contradiction count” trên các is parent of links liên quan đến reasoning đó. |
| **DR-195 Is Parent of Links Stated Count** | Trường “is parent of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is parent of links liên quan đến reasoning đó. |
| **DR-196 Is Sibling of Links Conclusion Count** | Trường “is sibling of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is sibling of links liên quan đến reasoning đó. |
| **DR-197 Is Sibling of Links Stated Count** | Trường “is sibling of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is sibling of links liên quan đến reasoning đó. |
| **DR-198 Is Spouse of Links Conclusion Count** | Trường “is spouse of links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các is spouse of links liên quan đến reasoning đó. |
| **DR-199 Is Spouse of Links Stated Count** | Trường “is spouse of links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các is spouse of links liên quan đến reasoning đó. |
| **DR-200 Plays At Links Conclusion Count** | Trường “plays at links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các plays at links liên quan đến reasoning đó. |
| **DR-201 Plays At Links Stated Count** | Trường “plays at links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các plays at links liên quan đến reasoning đó. |
| **DR-202 Teaches Links Conclusion Count** | Trường “teaches links conclusion count” của mỗi reasoning là giá trị tổng cộng của trường “conclusion count” trên các teaches links liên quan đến reasoning đó. |
| **DR-203 Teaches Links Stated Count** | Trường “teaches links stated count” của mỗi reasoning là giá trị tổng cộng của trường “stated count” trên các teaches links liên quan đến reasoning đó. |
| **DR-204 Bandstand Member Count** | Trường “bandstand member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “bandstand”. |
| **DR-205 Big School Member Count** | Trường “big school member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “big school”. |
| **DR-206 Big School Student Member Count** | Trường “big school student member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “big school student”. |
| **DR-207 Building Member Count** | Trường “building member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “building”. |
| **DR-208 Empty Building Member Count** | Trường “empty building member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “empty building”. |
| **DR-209 Person Member Count** | Trường “person member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “person”. |
| **DR-210 School Member Count** | Trường “school member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “school”. |
| **DR-211 Student Member Count** | Trường “student member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “student”. |
| **DR-212 Teacher Member Count** | Trường “teacher member count” của mỗi reasoning là số lượng individuals liên quan đến reasoning đó, chỉ tính các bản ghi là “teacher”. |
| **DR-213 Count of Stated Facts** | Trường “count of stated facts” của mỗi reasoning được tính bằng attends links stated count cộng individuals stated count cộng is ancestor of links stated count cộng is classmate of links stated count cộng is friend of links stated count cộng is grandparent of links stated count cộng is parent of links stated count cộng is sibling of links stated count cộng is spouse of links stated count cộng plays at links stated count cộng teaches links stated count. |
| **DR-214 Count of Conclusions** | Trường “count of conclusions” của mỗi reasoning được tính bằng attends links conclusion count cộng individuals conclusion count cộng is ancestor of links conclusion count cộng is classmate of links conclusion count cộng is friend of links conclusion count cộng is grandparent of links conclusion count cộng is parent of links conclusion count cộng is sibling of links conclusion count cộng is spouse of links conclusion count cộng plays at links conclusion count cộng teaches links conclusion count. |
| **DR-215 Count of Contradictions** | Trường “count of contradictions” của mỗi reasoning có cùng giá trị với trường “is parent of links contradiction count” của chính reasoning đó. |
| **DR-216 Count of Violations** | Trường “count of violations” của mỗi reasoning được tính bằng 0. |
| **DR-217 Is Consistent** | Mỗi reasoning được coi là “consistent” nếu tất cả các điều kiện sau đều đúng: count of contradictions là 0 và count of violations là 0. |
| **DR-218 Name** | Trường “name” của mỗi is grandparent of paths được tính bằng path start label, tiếp theo là “ is grandparent of ”, tiếp theo là path end label, tiếp theo là “ through ”, tiếp theo là middle label. |
| **DR-219 Path Start** | Trường “path start” của mỗi is grandparent of paths là trường “subject” của bản ghi liên kết qua trường “upper”. |
| **DR-220 Middle** | Trường “middle” của mỗi is grandparent of paths là trường “object” của bản ghi liên kết qua trường “upper”. |
| **DR-221 Lower Start** | Trường “lower start” của mỗi is grandparent of paths là trường “subject” của bản ghi liên kết qua trường “lower”. |
| **DR-222 Path End** | Trường “path end” của mỗi is grandparent of paths là trường “object” của bản ghi liên kết qua trường “lower”. |
| **DR-223 Upper Holds** | Trường “upper holds” của mỗi is grandparent of paths có giá trị đúng khi bản ghi liên kết qua trường “upper” là “parent of holds”. |
| **DR-224 Lower Holds** | Trường “lower holds” của mỗi is grandparent of paths có giá trị đúng khi bản ghi liên kết qua trường “lower” là “parent of holds”. |
| **DR-225 Meets** | Mỗi is grandparent of paths được đánh dấu là “meets” nếu tất cả các điều kiện sau đều đúng: middle là lower start và path start khác path end. |
| **DR-226 Chain is on** | Trường “chain is on” của mỗi is grandparent of paths có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “on”. |
| **DR-227 Holds** | Mỗi is grandparent of paths được đánh dấu là “holds” nếu tất cả các điều kiện sau đều đúng: cờ “meets” được bật, cờ “chain is on” được bật, cờ “upper holds” được bật và cờ “lower holds” được bật. |
| **DR-228 Is Grandparent of is in** | Trường “is grandparent of is in” của mỗi is grandparent of paths có giá trị đúng khi bản ghi liên kết qua trường “reasoning” là “grandparent of is in”. |
| **DR-229 Is Grandparent of Holds** | Mỗi is grandparent of paths được coi là “grandparent of holds” nếu tất cả các điều kiện sau đều đúng: cờ “holds” được bật và cờ “grandparent of is in” được bật. |
| **DR-230 Path Start Label** | Trường “path start label” của mỗi is grandparent of paths là trường “subject label” của bản ghi liên kết qua trường “upper”. |
| **DR-231 Middle Label** | Trường “middle label” của mỗi is grandparent of paths là trường “object label” của bản ghi liên kết qua trường “upper”. |
| **DR-232 Path End Label** | Trường “path end label” của mỗi is grandparent of paths là trường “object label” của bản ghi liên kết qua trường “lower”. |

## 5 Truy vết đến lược đồ

_Cột biểu thức là định nghĩa của quy tắc theo ký pháp Tài liệu —
cùng một logic mà bộ quy tắc lưu trữ, được viết cho người đọc nghiệp vụ._

| Phần tử lược đồ | Loại | Biểu thức |
|----------------|------|------------|
| **Individuals.Name** | công thức | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | tra cứu | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | công thức | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | tổng hợp | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | tra cứu | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | công thức | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | tra cứu | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | công thức | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | tổng hợp | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | công thức | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | tra cứu | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | công thức | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | tra cứu | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | tổng hợp | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | tra cứu | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | công thức | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | tổng hợp | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | tra cứu | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | công thức | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | tra cứu | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | công thức | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | tra cứu | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | công thức | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.EmptyBuildingCount** | tổng hợp | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | tra cứu | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | công thức | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.IsFriendOfAsSubjectCount** | tổng hợp | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | tổng hợp | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | tổng hợp | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | tổng hợp | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsFriendOfAsObjectCount** | tổng hợp | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | tổng hợp | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | công thức | `And(DomainRangeIsOn, Or(IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | công thức | `And(SubclassIsOn, IsStudent)` |
| **Individuals.PersonClassIsIn** | tra cứu | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | công thức | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.TeacherClassIsIn** | tra cứu | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | công thức | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | công thức | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | công thức | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | công thức | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | công thức | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | công thức | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | công thức | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.IsStatedBandstandAndIn** | công thức | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | công thức | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | công thức | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | công thức | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | công thức | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | công thức | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | công thức | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | công thức | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | công thức | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | tra cứu | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | tra cứu | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | tra cứu | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | công thức | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | công thức | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | tra cứu | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | tra cứu | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | công thức | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | công thức | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | công thức | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | tổng hợp | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | tra cứu | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | công thức | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | công thức | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | công thức | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | công thức | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | công thức | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | công thức | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | công thức | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | tra cứu | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | công thức | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | công thức | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | tổng hợp | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | công thức | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | công thức | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | công thức | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | công thức | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | công thức | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | công thức | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | tra cứu | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | công thức | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | công thức | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | tổng hợp | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | công thức | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | công thức | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | công thức | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | công thức | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | công thức | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | công thức | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | tra cứu | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | công thức | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | tra cứu | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | tra cứu | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | công thức | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | công thức | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | công thức | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | công thức | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | công thức | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | tra cứu | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | công thức | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | tổng hợp | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | công thức | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | công thức | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | công thức | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | công thức | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | công thức | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | công thức | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | tra cứu | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | công thức | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | công thức | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | tổng hợp | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | công thức | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | công thức | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | công thức | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | công thức | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | công thức | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | công thức | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | tra cứu | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | công thức | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | tổng hợp | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | công thức | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | tổng hợp | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | tra cứu | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | công thức | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | công thức | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | công thức | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | công thức | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | công thức | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | công thức | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | tra cứu | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | công thức | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | tra cứu | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | công thức | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | tổng hợp | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | công thức | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | công thức | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | công thức | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | công thức | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | công thức | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | công thức | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | tra cứu | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | công thức | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | công thức | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | công thức | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | công thức | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | công thức | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | công thức | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | tra cứu | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | công thức | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | công thức | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | tra cứu | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | tra cứu | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | công thức | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | công thức | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | công thức | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | công thức | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | tổng hợp | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | tổng hợp | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | tổng hợp | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | tổng hợp | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | tổng hợp | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | tổng hợp | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | tổng hợp | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | tổng hợp | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | tổng hợp | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | tổng hợp | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | tổng hợp | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | tổng hợp | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | tổng hợp | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | tổng hợp | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | tổng hợp | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | tổng hợp | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | tổng hợp | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | tổng hợp | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | tổng hợp | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | tổng hợp | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | tổng hợp | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | tổng hợp | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | tổng hợp | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | tổng hợp | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | công thức | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | công thức | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | công thức | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | công thức | `0` |
| **Reasoning.IsConsistent** | công thức | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | công thức | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | tra cứu | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | tra cứu | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | tra cứu | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | tra cứu | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | tra cứu | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | tra cứu | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | công thức | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | tra cứu | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | công thức | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | tra cứu | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | công thức | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | tra cứu | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | tra cứu | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | tra cứu | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — ký pháp quy tắc nghiệp vụ khai báo do **Ronald G. Ross** sáng tạo, theo quy ước **SBVR** — sắp ra mắt. Trong lúc đó, trang này hiển thị tài liệu thông thường. [www.RonRoss.info](https://www.RonRoss.info)
