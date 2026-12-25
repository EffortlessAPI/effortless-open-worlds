# 📘 Effortless Open Worlds, with a rulebook underneath — दस्तावेज़ीकरण

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> नियम-पुस्तिका से प्रस्तुत घोषणात्मक व्यावसायिक नियम। नीचे दिया गया हर कथन
> व्यावसायिक क्षेत्र का सत्य व्यक्त करता है — यह न कोई प्रक्रिया है, न कोई आदेश।
> नियम-पुस्तिका के सूत्र ही सत्य के एकमात्र स्रोत हैं; यह दस्तावेज़ उनका
> सरल भाषा में पठन है।

## 1 व्यावसायिक शब्दावली

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | प्राथमिकता से निर्धारित: individual ID, यदि label खाली है; अन्य सभी स्थितियों में, label। | _The individual's label, or its id when it has none._ |
| Label | एक परिभाषित विशेषता। | _Its rdfs:label._ |
| Is Stated Bandstand | एक परिभाषित विशेषता। | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | एक परिभाषित विशेषता। | _Stated to be a Building (rdf:type)._ |
| Is Stated Child At Home | एक परिभाषित विशेषता। | _Stated to be a ChildAtHome (rdf:type)._ |
| Is Stated Has No Home Stated | एक परिभाषित विशेषता। | _Stated to be a HasNoHomeStated (rdf:type)._ |
| Is Stated House | एक परिभाषित विशेषता। | _Stated to be a House (rdf:type)._ |
| Is Stated Person | एक परिभाषित विशेषता। | _Stated to be a Person (rdf:type)._ |
| Is Stated School | एक परिभाषित विशेषता। | _Stated to be a School (rdf:type)._ |
| Is Stated Student | एक परिभाषित विशेषता। | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | एक परिभाषित विशेषता। | _Stated to be a Teacher (rdf:type)._ |
| See Also | एक परिभाषित विशेषता। | _A page about it (rdfs:seeAlso)._ |
| Has Favorite Color | एक परिभाषित विशेषता। | _hasFavoriteColor._ |
| Has Grade Level | एक परिभाषित विशेषता। | _hasGradeLevel._ |
| Has Role | एक परिभाषित विशेषता। | _hasRole._ |
| House Number | एक परिभाषित विशेषता। | _houseNumber._ |
| Is Juggler | एक परिभाषित विशेषता। | _isJuggler._ |
| On Street | एक परिभाषित विशेषता। | _onStreet._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | तब सत्य, जब निम्नलिखित सभी सही हैं: “bandstand class is in” ध्वज लगा हुआ है और “stated bandstand” ध्वज लगा हुआ है। | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं। | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | तब सत्य, जब individual के “reasoning” का “on” है। | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और attends as object count 0 से अधिक है। | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class School is part of the ontology._ |
| Is School | तब सत्य, जब निम्नलिखित सभी सही हैं: “school class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated school” ध्वज लगा हुआ है या “school by domain” ध्वज लगा हुआ है। | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं। | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: attends as subject count 0 से अधिक है, has grade level में कोई मान है या has role में कोई मान है। | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class Student is part of the ontology._ |
| Is Student | तब सत्य, जब निम्नलिखित सभी सही हैं: “student class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated student” ध्वज लगा हुआ है या “student by domain” ध्वज लगा हुआ है। | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | लिंक किए गए “reasoning” से लिया जाता है। | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “subject is student” हैं। | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | तब सत्य, जब निम्नलिखित सभी सही हैं: “big school class is in” ध्वज लगा हुआ है और निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और big school count कम से कम big school min size है। | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “object is big school” हैं। | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | तब सत्य, जब निम्नलिखित सभी सही हैं: “big school student class is in” ध्वज लगा हुआ है और big school student count 0 से अधिक है। | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | तब सत्य, जब individual के “reasoning” का “on” है। | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “school” ध्वज लगा हुआ है। | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class Building is part of the ontology._ |
| Is Building | तब सत्य, जब निम्नलिखित सभी सही हैं: “building class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated building” ध्वज लगा हुआ है या “building by subclass” ध्वज लगा हुआ है। | _TRUE when this individual is a Building: stated, or concluded._ |
| Child At Home Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class ChildAtHome is part of the ontology._ |
| Is Child At Home Itself | तब सत्य, जब निम्नलिखित सभी सही हैं: “child at home class is in” ध्वज लगा हुआ है और “stated child at home” ध्वज लगा हुआ है। | _TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules._ |
| Is Has No Home Stated by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “child at home itself” ध्वज लगा हुआ है। | _TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on._ |
| Has No Home Stated Class is in | तब सत्य, जब individual के “reasoning” का “no home stated class is in” रखता है। | _Whether the class HasNoHomeStated is part of the ontology._ |
| Is Has No Home Stated Itself | तब सत्य, जब निम्नलिखित सभी सही हैं: “no home stated class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated has no home stated” ध्वज लगा हुआ है या “has no home stated by subclass” ध्वज लगा हुआ है। | _TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules._ |
| Has Home As Subject Count | Individual के उन “has home links” की संख्या, जो “home holds” रखते हैं। | _How many hasHome facts hold with this individual as their subject._ |
| Is Ancestor of As Subject Count | Individual के उन “is ancestor of links” की संख्या, जो “ancestor of holds” हैं। | _How many isAncestorOf facts hold with this individual as their subject._ |
| Is Friend of As Subject Count | Individual के उन “is friend of links” की संख्या, जो “friend of holds” हैं। | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Individual के उन “is parent of links” की संख्या, जो “parent of holds” हैं। | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Individual के उन “is sibling of links” की संख्या, जो “sibling of holds” हैं। | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Individual के उन “is spouse of links” की संख्या, जो “spouse of holds” हैं। | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Ancestor of As Object Count | Individual के उन “is ancestor of links” की संख्या, जो “ancestor of holds” हैं। | _How many isAncestorOf facts hold with this individual as their object._ |
| Is Friend of As Object Count | Individual के उन “is friend of links” की संख्या, जो “friend of holds” हैं। | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Individual के उन “is parent of links” की संख्या, जो “parent of holds” हैं। | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: has home as subject count 0 से अधिक है, is ancestor of as subject count 0 से अधिक है, is friend of as subject count 0 से अधिक है, is parent of as subject count 0 से अधिक है, is sibling of as subject count 0 से अधिक है, is spouse of as subject count 0 से अधिक है, is ancestor of as object count 0 से अधिक है, is friend of as object count 0 से अधिक है, is parent of as object count 0 से अधिक है, has favorite color में कोई मान है या is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है। | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Not a Parent by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “child at home itself” ध्वज लगा हुआ है। | _TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on._ |
| Not a Parent Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class NotAParent is part of the ontology._ |
| Is Not a Parent Itself | तब सत्य, जब निम्नलिखित सभी सही हैं: “not a parent class is in” ध्वज लगा हुआ है और “not a parent by subclass” ध्वज लगा हुआ है। | _TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules._ |
| Is Person by Subclass | तब सत्य, जब निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “has no home stated itself” ध्वज लगा हुआ है, “not a parent itself” ध्वज लगा हुआ है या “student” ध्वज लगा हुआ है। | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class Person is part of the ontology._ |
| Is Person | तब सत्य, जब निम्नलिखित सभी सही हैं: “person class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated person” ध्वज लगा हुआ है, “person by domain” ध्वज लगा हुआ है या “person by subclass” ध्वज लगा हुआ है। | _TRUE when this individual is a Person: stated, or concluded._ |
| Has No Home Stated Count | Individual के उन “has home links” की संख्या, जो “home holds” रखते हैं। | _How many hasHome facts of it hold: what HasNoHomeStated is defined by._ |
| Is Has No Home Stated by Definition | तब सत्य, जब निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और has no home stated count 0 है। | _TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand)._ |
| Is Has No Home Stated | तब सत्य, जब निम्नलिखित सभी सही हैं: “no home stated class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “has no home stated itself” ध्वज लगा हुआ है या “has no home stated by definition” ध्वज लगा हुआ है। | _TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition._ |
| Not a Parent Count | Individual के उन “is parent of links” की संख्या, जो “parent of holds” हैं। | _How many isParentOf facts of it hold: what NotAParent is defined by._ |
| Is Not a Parent by Definition | तब सत्य, जब निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और not a parent count 0 है। | _TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand)._ |
| Is Not a Parent | तब सत्य, जब निम्नलिखित सभी सही हैं: “not a parent class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “not a parent itself” ध्वज लगा हुआ है या “not a parent by definition” ध्वज लगा हुआ है। | _TRUE when this individual is a NotAParent: stated, concluded, or by its definition._ |
| Is Child At Home by Definition | तब सत्य, जब निम्नलिखित सभी सही हैं: “has no home stated” ध्वज लगा हुआ है और “not a parent” ध्वज लगा हुआ है। | _TRUE when this individual is what ChildAtHome is defined as._ |
| Is Child At Home | तब सत्य, जब निम्नलिखित सभी सही हैं: “child at home class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “child at home itself” ध्वज लगा हुआ है या “child at home by definition” ध्वज लगा हुआ है। | _TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition._ |
| Empty Building Count | Individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं। | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | तब सत्य, जब निम्नलिखित सभी सही हैं: “empty building class is in” ध्वज लगा हुआ है और निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और empty building count 0 है। | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Has Home As Object Count | Individual के उन “has home links” की संख्या, जो “home holds” रखते हैं। | _How many hasHome facts hold with this individual as their object._ |
| Lives At As Object Count | Individual के उन “lives at links” की संख्या, जो “at holds” की शर्त पूरी करते हैं। | _How many livesAt facts hold with this individual as their object._ |
| Is House by Domain | तब सत्य, जब निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: has home as object count 0 से अधिक है, lives at as object count 0 से अधिक है, house number में कोई मान है या on street में कोई मान है। | _TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on._ |
| House Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class House is part of the ontology._ |
| Is House | तब सत्य, जब निम्नलिखित सभी सही हैं: “house class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated house” ध्वज लगा हुआ है या “house by domain” ध्वज लगा हुआ है। | _TRUE when this individual is a House: stated, or concluded._ |
| Juggles Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class Juggles is part of the ontology._ |
| Is Juggles | तब सत्य, जब निम्नलिखित सभी सही हैं: “juggles class is in” ध्वज लगा हुआ है और निम्नलिखित सभी सही हैं: is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है और is juggler सत्य है। | _TRUE when this individual is what Juggles is defined as._ |
| Teacher Class is in | तब सत्य, जब individual के “reasoning” का “in” है। | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | तब सत्य, जब निम्नलिखित सभी सही हैं: “teacher class is in” ध्वज लगा हुआ है और “stated teacher” ध्वज लगा हुआ है। | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “bandstand” ध्वज लगा हुआ है और “stated bandstand” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और “stated building” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Child At Home Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “child at home” ध्वज लगा हुआ है और “stated child at home” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion._ |
| Is Has No Home Stated Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “has no home stated” ध्वज लगा हुआ है और “stated has no home stated” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion._ |
| Is House Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “house” ध्वज लगा हुआ है और “stated house” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a House and nobody stated it: a conclusion._ |
| Is Person Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और “stated person” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और “stated school” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “student” ध्वज लगा हुआ है और “stated student” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “teacher” ध्वज लगा हुआ है और “stated teacher” ध्वज लगा हुआ नहीं है। | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Disjoint is on | तब सत्य, जब individual के “reasoning” का “on” है। | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is House and Person | तब सत्य, जब निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “house” ध्वज लगा हुआ है और “person” ध्वज लगा हुआ है। | _TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction._ |
| Is Stated Bandstand and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated bandstand” ध्वज लगा हुआ है और “bandstand class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated building” ध्वज लगा हुआ है और “building class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Child At Home and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated child at home” ध्वज लगा हुआ है और “child at home class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology._ |
| Is Stated Has No Home Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated has no home stated” ध्वज लगा हुआ है और “no home stated class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology._ |
| Is Stated House and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated house” ध्वज लगा हुआ है और “house class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a House and House is part of the ontology._ |
| Is Stated Person and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated person” ध्वज लगा हुआ है और “person class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated school” ध्वज लगा हुआ है और “school class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated student” ध्वज लगा हुआ है और “student class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated teacher” ध्वज लगा हुआ है और “teacher class is in” ध्वज लगा हुआ है। | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “bandstand concluded” ध्वज लगा हुआ है, “big school” ध्वज लगा हुआ है, “big school student” ध्वज लगा हुआ है, “building concluded” ध्वज लगा हुआ है, “child at home concluded” ध्वज लगा हुआ है, “empty building” ध्वज लगा हुआ है, “has no home stated concluded” ध्वज लगा हुआ है, “house concluded” ध्वज लगा हुआ है, “juggles” ध्वज लगा हुआ है, “not a parent” ध्वज लगा हुआ है, “person concluded” ध्वज लगा हुआ है, “school concluded” ध्वज लगा हुआ है, “student concluded” ध्वज लगा हुआ है और “teacher concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _How many conclusions are counted on this row._ |
| Contradiction Count | प्राथमिकता से निर्धारित: 1, यदि “house and person” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many contradictions this row shows._ |
| Stated Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “stated bandstand and in” ध्वज लगा हुआ है, “stated building and in” ध्वज लगा हुआ है, “stated child at home and in” ध्वज लगा हुआ है, “stated has no home stated and in” ध्वज लगा हुआ है, “stated house and in” ध्वज लगा हुआ है, “stated person and in” ध्वज लगा हुआ है, “stated school and in” ध्वज लगा हुआ है, “stated student and in” ध्वज लगा हुआ है, “stated teacher and in” ध्वज लगा हुआ है, has favorite color में कोई मान है, has grade level में कोई मान है, has role में कोई मान है, house number में कोई मान है, is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है और on street में कोई मान है के रूप में गणना किया जाता है। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Child At Home | Is Stated Has No Home Stated | Is Stated House | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Favorite Color | Has Grade Level | Has Role | House Number | Is Juggler | On Street | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Child At Home Class is in ƒ | Is Child At Home Itself ƒ | Is Has No Home Stated by Subclass ƒ | Has No Home Stated Class is in ƒ | Is Has No Home Stated Itself ƒ | Has Home As Subject Count ƒ | Is Ancestor of As Subject Count ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Ancestor of As Object Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Not a Parent by Subclass ƒ | Not a Parent Class is in ƒ | Is Not a Parent Itself ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Has No Home Stated Count ƒ | Is Has No Home Stated by Definition ƒ | Is Has No Home Stated ƒ | Not a Parent Count ƒ | Is Not a Parent by Definition ƒ | Is Not a Parent ƒ | Is Child At Home by Definition ƒ | Is Child At Home ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Has Home As Object Count ƒ | Lives At As Object Count ƒ | Is House by Domain ƒ | House Class is in ƒ | Is House ƒ | Juggles Class is in ƒ | Is Juggles ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Child At Home Concluded ƒ | Is Has No Home Stated Concluded ƒ | Is House Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Disjoint is on ƒ | Is House and Person ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Child At Home and in ƒ | Is Stated Has No Home Stated and in ƒ | Is Stated House and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | true | — | false | true | — | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | false | true | — | 0 | false | — | 0 | false | — | false | — | 4 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | true | — | — | — | — | true | — | — | true | — | false | false | false | false | false | false | false | false | false | 3 | 0 | 0 |
| Clara | Clara | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | true | — | false | true | — | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | true | false | true | — | false | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | — | — | true | — | false | false | false | false | false | false | false | false | false | 2 | 0 | 0 |
| Cleo | Cleo | — | — | — | — | — | — | — | — | — | world:bremen-musician-town | — | 3 | — | — | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | true | — | false | true | — | 1 | 0 | 2 | 0 | 1 | 0 | 0 | 2 | 1 | true | false | true | — | true | true | true | 1 | false | — | 0 | true | true | false | — | 0 | true | — | 0 | 0 | false | true | — | true | — | true | — | — | — | — | — | — | true | — | true | — | true | — | false | false | false | false | false | false | false | false | false | 4 | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is parent of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Is Stated As Inverse | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | तब सत्य, जब is parent of links के “reasoning” का “child of is in” है। | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | तब सत्य, जब is parent of links के “reasoning” का “parent of is in” है। | _Whether isParentOf is part of the ontology._ |
| Inverse is on | तब सत्य, जब is parent of links के “reasoning” का “on” है। | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है। | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | तब सत्य, जब is parent of links के “reasoning” का “ancestor of is in” है। | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | तब सत्य, जब is parent of links के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “child of holds reversed” ध्वज लगा हुआ है और “stated as inverse” ध्वज लगा हुआ नहीं है। | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Is parent of links से संबंधित “is spouse of links” की संख्या। | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | तब सत्य, जब is parent of links के “reasoning” का “on” है। | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | तब सत्य, जब निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “parent of holds” ध्वज लगा हुआ है और is parent of meets is spouse of count 0 से अधिक है। | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | is parent of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is parent of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है। | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is concluded reversed” ध्वज लगा हुआ है और “parent of is concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _How many conclusions are counted on this row._ |
| Contradiction Count | प्राथमिकता से निर्धारित: 1, यदि “parent of clashes is spouse of” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many contradictions this row shows._ |
| Stated Count | निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is stated and in” ध्वज लगा हुआ है और “parent of is stated and in” ध्वज लगा हुआ है के रूप में गणना किया जाता है। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is friend of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | तब सत्य, जब is friend of links के “reasoning” का “friend of is in” है। | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है। | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is friend of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “friend of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Is friend of links से संबंधित “is friend of links” की संख्या। | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “friend of stated here” ध्वज लगा हुआ है या is friend of from is friend of links reversed count 0 से अधिक है। | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “friend of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is friend of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is friend of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है। | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “friend of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “friend of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Has Home Link** | hasHome: one row per pair it links. | — |
| Name | subject label, उसके बाद “ has home ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Has Home is in | तब सत्य, जब has home link के “reasoning” का “home is in” रखता है। | _Whether hasHome is part of the ontology._ |
| Has Home Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “home is in” ध्वज लगा हुआ है। | _TRUE when this row states hasHome from Subject to Object._ |
| Lives At is in | तब सत्य, जब has home link के “reasoning” का “in” है। | _Whether livesAt is part of the ontology._ |
| Subproperty is on | तब सत्य, जब has home link के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Lives At Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “home is in” ध्वज लगा हुआ है, “lives at is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Has Home is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “home holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when hasHome holds on this row and nobody stated it: a conclusion._ |
| Subject Label | has home link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | has home link के “object” का “name”। | _The name of the individual the row ends at._ |
| Has Home is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “home is in” ध्वज लगा हुआ है। | _TRUE when this row states hasHome and hasHome is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “home is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “home is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Has Home is in ƒ | Has Home Holds ƒ | Lives At is in ƒ | Subproperty is on ƒ | Lives At Holds ƒ | Has Home is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Has Home is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara has home 12 Old Mill Rd | true | true | true | true | true | true | — | Clara | 12 Old Mill Rd | true | 0 | 1 |
| Cleo has home 3 Market Sq | true | true | true | true | true | true | — | Cleo | 3 Market Sq | true | 0 | 1 |
| Dax has home 16 Old Mill Rd | true | true | true | true | true | true | — | Dax | 16 Old Mill Rd | true | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is spouse of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | तब सत्य, जब is spouse of links के “reasoning” का “spouse of is in” है। | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is spouse of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “spouse of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Is spouse of links से संबंधित “is spouse of links” की संख्या। | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “spouse of stated here” ध्वज लगा हुआ है या is spouse of from is spouse of links reversed count 0 से अधिक है। | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “spouse of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is spouse of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is spouse of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “spouse of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “spouse of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | subject label, उसके बाद “ attends ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Attends is in | तब सत्य, जब attends link के “reasoning” का “in” है। | _Whether attends is part of the ontology._ |
| Attends Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है। | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | तब सत्य, जब attends link के “subject” का “student” है। | _Whether the individual at Subject is a Student._ |
| Object is Big School | तब सत्य, जब attends link के “object” का “big school” है। | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “attends holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | attends link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | attends link के “object” का “name”। | _The name of the individual the row ends at._ |
| Attends is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है। | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “attends is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “attends is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is ancestor of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | तब सत्य, जब is ancestor of links के “reasoning” का “ancestor of is in” है। | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है। | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Is ancestor of links से संबंधित “is parent of links” की संख्या। | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “ancestor of stated here” ध्वज लगा हुआ है या is ancestor of from is parent of links count 0 से अधिक है। | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | एक परिभाषित विशेषता। | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Is ancestor of links से संबंधित “vw is ancestor of links closure where holds directly” की संख्या। | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | तब सत्य, जब is ancestor of links के “reasoning” का “on” है। | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है और is ancestor of reach count 0 से अधिक है। | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “ancestor of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is ancestor of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is ancestor of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है। | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “ancestor of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “ancestor of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Child At Home of Links** | isChildAtHomeOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is a child at home of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Child At Home of is in | तब सत्य, जब is child at home of links के “reasoning” का “child at home of is in” है। | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “child at home of is in” ध्वज लगा हुआ है। | _TRUE when this row states isChildAtHomeOf from Subject to Object._ |
| Is Child At Home of From is Child At Home of Paths Count | Is child at home of links से संबंधित “is child at home of paths” की संख्या। | _How many rows of IsChildAtHomeOfPaths make isChildAtHomeOf true between this row's two ends._ |
| Is Child At Home of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “child at home of stated here” ध्वज लगा हुआ है या is child at home of from is child at home of paths count 0 से अधिक है। | _TRUE when isChildAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | तब सत्य, जब is child at home of links के “reasoning” का “in” है। | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | तब सत्य, जब is child at home of links के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “child at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Child At Home of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “child at home of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isChildAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is child at home of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is child at home of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Child At Home of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “child at home of is in” ध्वज लगा हुआ है। | _TRUE when this row states isChildAtHomeOf and isChildAtHomeOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “child at home of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “child at home of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Child At Home of is in ƒ | Is Child At Home of Stated Here ƒ | Is Child At Home of From is Child At Home of Paths Count ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Child At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Child At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is a child at home of Ms. Carter | false | true | — | 0 | — | true | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |
| Donny is a child at home of Martin | false | true | — | 0 | — | true | true | — | — | Donny | Martin | false | 0 | 0 |
| Martin is a child at home of Otto | false | true | — | 0 | — | true | true | — | — | Martin | Otto | false | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Spouse At Home of Links** | isSpouseAtHomeOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is a spouse at home of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Spouse At Home of is in | तब सत्य, जब is spouse at home of links के “reasoning” का “spouse at home of is in” है। | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse at home of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseAtHomeOf from Subject to Object._ |
| Is Spouse At Home of From is Spouse At Home of Paths Count | Is spouse at home of links से संबंधित “is spouse at home of paths” की संख्या। | _How many rows of IsSpouseAtHomeOfPaths make isSpouseAtHomeOf true between this row's two ends._ |
| Is Spouse At Home of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “spouse at home of stated here” ध्वज लगा हुआ है या is spouse at home of from is spouse at home of paths count 0 से अधिक है। | _TRUE when isSpouseAtHomeOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Makes Home With is in | तब सत्य, जब is spouse at home of links के “reasoning” का “in” है। | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | तब सत्य, जब is spouse at home of links के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “spouse at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes makesHomeWith true from Subject to Object: stated, or concluded by the rules subproperty._ |
| Is Spouse At Home of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “spouse at home of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isSpouseAtHomeOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is spouse at home of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is spouse at home of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Spouse At Home of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse at home of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseAtHomeOf and isSpouseAtHomeOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “spouse at home of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “spouse at home of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Spouse At Home of is in ƒ | Is Spouse At Home of Stated Here ƒ | Is Spouse At Home of From is Spouse At Home of Paths Count ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Is Spouse At Home of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse At Home of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | false | true | — | 0 | — | true | true | — | — | Clara | Martin | false | 0 | 0 |
| Martin is a spouse at home of Clara | false | true | — | 0 | — | true | true | — | — | Martin | Clara | false | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Lives At Link** | livesAt: one row per pair it links. | — |
| Name | subject label, उसके बाद “ lives at ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Lives At is in | तब सत्य, जब lives at link के “reasoning” का “in” है। | _Whether livesAt is part of the ontology._ |
| Lives At Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “lives at is in” ध्वज लगा हुआ है। | _TRUE when this row states livesAt from Subject to Object._ |
| Lives At From Has Home Links Count | Lives at link से संबंधित “has home links” की संख्या। | _How many rows of HasHomeLinks make livesAt true between this row's two ends._ |
| Lives At From Lives At Paths Count | Lives at link से संबंधित “lives at paths” की संख्या। | _How many rows of LivesAtPaths make livesAt true between this row's two ends._ |
| Lives At Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “lives at stated here” ध्वज लगा हुआ है, lives at from has home links count 0 से अधिक है या lives at from lives at paths count 0 से अधिक है। | _TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Lives At is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “lives at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when livesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | lives at link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | lives at link के “object” का “name”। | _The name of the individual the row ends at._ |
| Lives At is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “lives at is in” ध्वज लगा हुआ है। | _TRUE when this row states livesAt and livesAt is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “lives at is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “lives at is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Lives At is in ƒ | Lives At Stated Here ƒ | Lives At From Has Home Links Count ƒ | Lives At From Lives At Paths Count ƒ | Lives At Holds ƒ | Lives At is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Lives At is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd | false | true | — | 1 | 0 | true | true | Clara | 12 Old Mill Rd | false | 1 | 0 |
| Clara lives at 14 Old Mill Rd | false | true | — | 0 | 0 | — | — | Clara | 14 Old Mill Rd | false | 0 | 0 |
| Cleo lives at 3 Market Sq | false | true | — | 1 | 0 | true | true | Cleo | 3 Market Sq | false | 1 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is grandparent of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | तब सत्य, जब is grandparent of links के “reasoning” का “grandparent of is in” है। | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Is grandparent of links से संबंधित “is grandparent of paths” की संख्या। | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “grandparent of stated here” ध्वज लगा हुआ है या is grandparent of from is grandparent of paths count 0 से अधिक है। | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “grandparent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is grandparent of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is grandparent of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “grandparent of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “grandparent of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is sibling of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | तब सत्य, जब is sibling of links के “reasoning” का “sibling of is in” है। | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is sibling of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “sibling of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Is sibling of links से संबंधित “is sibling of links” की संख्या। | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “sibling of stated here” ध्वज लगा हुआ है या is sibling of from is sibling of links reversed count 0 से अधिक है। | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “sibling of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is sibling of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is sibling of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “sibling of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “sibling of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Teaches At Link** | teachesAt: one row per pair it links. | — |
| Name | subject label, उसके बाद “ teaches at ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Teaches At is in | तब सत्य, जब teaches at link के “reasoning” का “in” है। | _Whether teachesAt is part of the ontology._ |
| Teaches At Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches at is in” ध्वज लगा हुआ है। | _TRUE when this row states teachesAt from Subject to Object._ |
| Teaches At From Teaches At Paths Count | Teaches at link से संबंधित “teaches at paths” की संख्या। | _How many rows of TeachesAtPaths make teachesAt true between this row's two ends._ |
| Teaches At Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “teaches at stated here” ध्वज लगा हुआ है या teaches at from teaches at paths count 0 से अधिक है। | _TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table._ |
| Teaches At is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “teaches at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when teachesAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | teaches at link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | teaches at link के “object” का “name”। | _The name of the individual the row ends at._ |
| Teaches At is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches at is in” ध्वज लगा हुआ है। | _TRUE when this row states teachesAt and teachesAt is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “teaches at is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “teaches at is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | subject label, उसके बाद “ is classmate of ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | तब सत्य, जब is classmate of links के “reasoning” का “classmate of is in” है। | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है। | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | तब सत्य, जब is classmate of links के “reasoning” का “on” है। | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “classmate of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है। | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Is classmate of links से संबंधित “is classmate of links” की संख्या। | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “classmate of stated here” ध्वज लगा हुआ है या is classmate of from is classmate of links reversed count 0 से अधिक है। | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “classmate of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | is classmate of links के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | is classmate of links के “object” का “name”। | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है। | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “classmate of is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “classmate of is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Makes Home With Link** | makesHomeWith: one row per pair it links. | — |
| Name | subject label, उसके बाद “ makes their home with ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Makes Home With is in | तब सत्य, जब makes home with link के “reasoning” का “in” है। | _Whether makesHomeWith is part of the ontology._ |
| Makes Home With Stated Here | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “makes home with is in” ध्वज लगा हुआ है। | _TRUE when this row states makesHomeWith from Subject to Object._ |
| Makes Home With From is Child At Home of Links Count | Makes home with link से संबंधित “is child at home of links” की संख्या। | _How many rows of IsChildAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Child At Home of Paths Count | Makes home with link से संबंधित “is child at home of paths” की संख्या। | _How many rows of IsChildAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Links Count | Makes home with link से संबंधित “is spouse at home of links” की संख्या। | _How many rows of IsSpouseAtHomeOfLinks make makesHomeWith true between this row's two ends._ |
| Makes Home With From is Spouse At Home of Paths Count | Makes home with link से संबंधित “is spouse at home of paths” की संख्या। | _How many rows of IsSpouseAtHomeOfPaths make makesHomeWith true between this row's two ends._ |
| Holds Directly | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “makes home with stated here” ध्वज लगा हुआ है, makes home with from is child at home of links count 0 से अधिक है, makes home with from is child at home of paths count 0 से अधिक है, makes home with from is spouse at home of links count 0 से अधिक है या makes home with from is spouse at home of paths count 0 से अधिक है। | _TRUE when makesHomeWith holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Makes Home With Closure | एक परिभाषित विशेषता। | _The transitive closure of makesHomeWith: every pair joined by one or more direct links._ |
| Makes Home With Reach Count | Makes home with link से संबंधित “vw makes home with links closure where holds directly” की संख्या। | _1 when the closure of makesHomeWith joins this row's two ends, by any number of links._ |
| Transitive is on | तब सत्य, जब makes home with link के “reasoning” का “on” है। | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Makes Home With Holds | तब सत्य, जब निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है और makes home with reach count 0 से अधिक है। | _TRUE when makesHomeWith holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Makes Home With is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “makes home with holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when makesHomeWith holds on this row and nobody stated it: a conclusion._ |
| Subject Label | makes home with link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | makes home with link के “object” का “name”। | _The name of the individual the row ends at._ |
| Makes Home With is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “makes home with is in” ध्वज लगा हुआ है। | _TRUE when this row states makesHomeWith and makesHomeWith is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “makes home with is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “makes home with is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Is Stated | Makes Home With is in ƒ | Makes Home With Stated Here ƒ | Makes Home With From is Child At Home of Links Count ƒ | Makes Home With From is Child At Home of Paths Count ƒ | Makes Home With From is Spouse At Home of Links Count ƒ | Makes Home With From is Spouse At Home of Paths Count ƒ | Holds Directly ƒ | Makes Home With Reach Count ƒ | Transitive is on ƒ | Makes Home With Holds ƒ | Makes Home With is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Makes Home With is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara makes their home with Martin | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Martin | false | 0 | 0 |
| Clara makes their home with Otto | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Clara | Otto | false | 0 | 0 |
| Cleo makes their home with Ms. Carter | false | true | — | 0 | 0 | 0 | 0 | — | 0 | true | — | — | Cleo | Ms. Carter | false | 0 | 0 |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | subject label, उसके बाद “ plays at ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | तब सत्य, जब plays at link के “reasoning” का “in” है। | _Whether playsAt is part of the ontology._ |
| Plays At Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है। | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “plays at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | plays at link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | plays at link के “object” का “name”। | _The name of the individual the row ends at._ |
| Plays At is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है। | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “plays at is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “plays at is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | subject label, उसके बाद “ teaches ”, उसके बाद object label के रूप में गणना किया जाता है। | _The row in words._ |
| Subject | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Is Stated | एक परिभाषित विशेषता। | — |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | तब सत्य, जब teaches link के “reasoning” का “in” है। | _Whether teaches is part of the ontology._ |
| Teaches Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है। | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | तब सत्य, जब निम्नलिखित सभी सही हैं: “teaches holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है। | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | teaches link के “subject” का “name”। | _The name of the individual the row begins at._ |
| Object Label | teaches link के “object” का “name”। | _The name of the individual the row ends at._ |
| Teaches is Stated and in | तब सत्य, जब निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है। | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | प्राथमिकता से निर्धारित: 1, यदि “teaches is concluded” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many conclusions are counted on this row._ |
| Stated Count | प्राथमिकता से निर्धारित: 1, यदि “teaches is stated and in” ध्वज लगा हुआ है; अन्य सभी स्थितियों में, 0। | _How many facts this row states._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Table** | ERB table अपने “table name” से पहचाना जाता है. | — |
| Table Name | एक परिभाषित विशेषता। | — |
| Ontology Role | एक परिभाषित विशेषता। | — |
| Ontology Label | एक परिभाषित विशेषता। | — |
| Rdfs Label | एक परिभाषित विशेषता। | — |
| Subject Field | एक परिभाषित विशेषता। | — |
| Object Field | एक परिभाषित विशेषता। | — |
| Value Field | एक परिभाषित विशेषता। | — |
| Stated Field | एक परिभाषित विशेषता। | — |
| Inverse Label | एक परिभाषित विशेषता। | — |
| Inverse Rdfs Label | एक परिभाषित विशेषता। | — |
| Inverse Stated Field | एक परिभाषित विशेषता। | — |
| Is Symmetric | एक परिभाषित विशेषता। | — |
| Is Transitive | एक परिभाषित विशेषता। | — |
| Is Functional | एक परिभाषित विशेषता। | — |
| Is Irreflexive | एक परिभाषित विशेषता। | — |
| Is Asymmetric | एक परिभाषित विशेषता। | — |
| Sub Property of | एक परिभाषित विशेषता। | — |
| Disjoint With | एक परिभाषित विशेषता। | — |
| Chain of | एक परिभाषित विशेषता। | — |
| Chain From | एक परिभाषित विशेषता। | — |
| Domain Class | एक परिभाषित विशेषता। | — |
| Range Class | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Chain From | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | — | Person | Person |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Field** | ERB field अपने “ERB table” से पहचाना जाता है. | — |
| ERB Table | एक परिभाषित विशेषता। | — |
| Field Name | एक परिभाषित विशेषता। | — |
| Ontology Role | एक परिभाषित विशेषता। | — |
| Ontology Label | एक परिभाषित विशेषता। | — |
| Type of | एक परिभाषित विशेषता। | — |
| Rdfs Label | एक परिभाषित विशेषता। | — |
| Disjoint Classes | एक परिभाषित विशेषता। | — |
| Rows are Distinct | एक परिभाषित विशेषता। | — |
| Is Functional | एक परिभाषित विशेषता। | — |
| Is Symmetric | एक परिभाषित विशेषता। | — |
| Is Transitive | एक परिभाषित विशेषता। | — |
| Is Irreflexive | एक परिभाषित विशेषता। | — |
| Is Asymmetric | एक परिभाषित विशेषता। | — |
| Sub Property of | एक परिभाषित विशेषता। | — |
| Disjoint With | एक परिभाषित विशेषता। | — |
| Domain Class | एक परिभाषित विशेषता। | — |
| Range Class | एक परिभाषित विशेषता। | — |
| Intersection of | एक परिभाषित विशेषता। | — |
| On Property | एक परिभाषित विशेषता। | — |
| On Inverse | एक परिभाषित विशेषता। | — |
| Has Value | एक परिभाषित विशेषता। | — |
| Some Values From | एक परिभाषित विशेषता। | — |
| Min Count | एक परिभाषित विशेषता। | — |
| On Class | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | एक परिभाषित विशेषता। | — |
| Predicate | एक परिभाषित विशेषता। | — |
| Object | एक परिभाषित विशेषता। | — |
| Object is Literal | एक परिभाषित विशेषता। | — |
| Datatype | एक परिभाषित विशेषता। | — |
| Turtle | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Vocabulary** | Vocabulary अपने “label” से पहचाना जाता है. | — |
| Label | एक परिभाषित विशेषता। | — |
| Namespace | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Vocabulary Link** | Vocabulary link अपने “thing” से पहचाना जाता है. | — |
| Thing | एक परिभाषित विशेषता। | — |
| Property | एक परिभाषित विशेषता। | — |
| Relation | एक परिभाषित विशेषता। | — |
| Vocabulary | एक परिभाषित विशेषता। | — |
| Local Name | एक परिभाषित विशेषता। | — |
| Outside Label | एक परिभाषित विशेषता। | — |

<details open>
<summary>उदाहरण डेटा</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | एक परिभाषित विशेषता। | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | एक परिभाषित विशेषता। | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | एक परिभाषित विशेषता। | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | एक परिभाषित विशेषता। | _Property chain: a property follows from one link then another._ |
| Transitive is on | एक परिभाषित विशेषता। | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | एक परिभाषित विशेषता। | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | एक परिभाषित विशेषता। | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | एक परिभाषित विशेषता। | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | एक परिभाषित विशेषता। | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Has Home is in | एक परिभाषित विशेषता। | _Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | एक परिभाषित विशेषता। | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child At Home of is in | एक परिभाषित विशेषता। | _Whether isChildAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | एक परिभाषित विशेषता। | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | एक परिभाषित विशेषता। | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | एक परिभाषित विशेषता। | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | एक परिभाषित विशेषता। | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | एक परिभाषित विशेषता। | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | एक परिभाषित विशेषता। | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse At Home of is in | एक परिभाषित विशेषता। | _Whether isSpouseAtHomeOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | एक परिभाषित विशेषता। | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Lives At is in | एक परिभाषित विशेषता। | _Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Makes Home With is in | एक परिभाषित विशेषता। | _Whether makesHomeWith is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | एक परिभाषित विशेषता। | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | एक परिभाषित विशेषता। | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches At is in | एक परिभाषित विशेषता। | _Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | एक परिभाषित विशेषता। | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | एक परिभाषित विशेषता। | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | एक परिभाषित विशेषता। | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | एक परिभाषित विशेषता। | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Child At Home Class is in | एक परिभाषित विशेषता। | _Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded._ |
| Empty Building Class is in | एक परिभाषित विशेषता। | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Has No Home Stated Class is in | एक परिभाषित विशेषता। | _Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded._ |
| House Class is in | एक परिभाषित विशेषता। | _Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded._ |
| Juggles Class is in | एक परिभाषित विशेषता। | _Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded._ |
| Not a Parent Class is in | एक परिभाषित विशेषता। | _Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded._ |
| Person Class is in | एक परिभाषित विशेषता। | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | एक परिभाषित विशेषता। | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | एक परिभाषित विशेषता। | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | एक परिभाषित विशेषता। | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | एक परिभाषित विशेषता। | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | एक परिभाषित विशेषता। | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | एक परिभाषित विशेषता। | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | एक परिभाषित विशेषता। | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | clock instant के clock set at से वर्तमान तारीख और समय तक सेकंडों की संख्या गुणा clock speed, 0 दशमलव स्थानों तक पूर्णांकित सेकंडों बाद, यदि निम्नलिखित सभी सही हैं: “clock is running” ध्वज लगा हुआ है और clock set at में कोई मान है; अन्य सभी स्थितियों में clock instant, यदि clock instant में कोई मान है; अन्य सभी स्थितियों में कोई मान नहीं के रूप में गणना किया जाता है। ⚠︎ यांत्रिक <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | एक परिभाषित विशेषता। | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Reasoning से संबंधित “attends links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Reasoning से संबंधित “attends links” पर कुल “stated count”। | _How many facts this row states, over every row of AttendsLinks._ |
| Has Home Links Conclusion Count | Reasoning से संबंधित “has home links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of HasHomeLinks._ |
| Has Home Links Stated Count | Reasoning से संबंधित “has home links” पर कुल “stated count”। | _How many facts this row states, over every row of HasHomeLinks._ |
| Individuals Conclusion Count | Reasoning से संबंधित “individuals” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Contradiction Count | Reasoning से संबंधित “individuals” पर कुल “contradiction count”। | _How many contradictions this row shows, over every row of Individuals._ |
| Individuals Stated Count | Reasoning से संबंधित “individuals” पर कुल “stated count”। | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Reasoning से संबंधित “is ancestor of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Reasoning से संबंधित “is ancestor of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Child At Home of Links Conclusion Count | Reasoning से संबंधित “is child at home of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsChildAtHomeOfLinks._ |
| Is Child At Home of Links Stated Count | Reasoning से संबंधित “is child at home of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsChildAtHomeOfLinks._ |
| Is Classmate of Links Conclusion Count | Reasoning से संबंधित “is classmate of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Reasoning से संबंधित “is classmate of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Reasoning से संबंधित “is friend of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Reasoning से संबंधित “is friend of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Reasoning से संबंधित “is grandparent of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Reasoning से संबंधित “is grandparent of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Reasoning से संबंधित “is parent of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Reasoning से संबंधित “is parent of links” पर कुल “contradiction count”। | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Reasoning से संबंधित “is parent of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Reasoning से संबंधित “is sibling of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Reasoning से संबंधित “is sibling of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse At Home of Links Conclusion Count | Reasoning से संबंधित “is spouse at home of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse At Home of Links Stated Count | Reasoning से संबंधित “is spouse at home of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsSpouseAtHomeOfLinks._ |
| Is Spouse of Links Conclusion Count | Reasoning से संबंधित “is spouse of links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Reasoning से संबंधित “is spouse of links” पर कुल “stated count”। | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Lives At Links Conclusion Count | Reasoning से संबंधित “lives at links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of LivesAtLinks._ |
| Lives At Links Stated Count | Reasoning से संबंधित “lives at links” पर कुल “stated count”। | _How many facts this row states, over every row of LivesAtLinks._ |
| Makes Home With Links Conclusion Count | Reasoning से संबंधित “makes home with links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of MakesHomeWithLinks._ |
| Makes Home With Links Stated Count | Reasoning से संबंधित “makes home with links” पर कुल “stated count”। | _How many facts this row states, over every row of MakesHomeWithLinks._ |
| Plays At Links Conclusion Count | Reasoning से संबंधित “plays at links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Reasoning से संबंधित “plays at links” पर कुल “stated count”। | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches At Links Conclusion Count | Reasoning से संबंधित “teaches at links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of TeachesAtLinks._ |
| Teaches At Links Stated Count | Reasoning से संबंधित “teaches at links” पर कुल “stated count”। | _How many facts this row states, over every row of TeachesAtLinks._ |
| Teaches Links Conclusion Count | Reasoning से संबंधित “teaches links” पर कुल “conclusion count”। | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Reasoning से संबंधित “teaches links” पर कुल “stated count”। | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Reasoning के उन “individuals” की संख्या, जो “bandstand” हैं। | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Reasoning के उन “individuals” की संख्या, जो “big school” हैं। | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Reasoning के उन “individuals” की संख्या, जो “big school student” हैं। | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Reasoning के उन “individuals” की संख्या, जो “building” हैं। | _How many individuals are a Building: stated, concluded or by its definition._ |
| Child At Home Member Count | Reasoning के उन “individuals” की संख्या, जो “child at home” हैं। | _How many individuals are a ChildAtHome: stated, concluded or by its definition._ |
| Empty Building Member Count | Reasoning के उन “individuals” की संख्या, जो “empty building” हैं। | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Has No Home Stated Member Count | Reasoning के उन “individuals” की संख्या, जो “has no home stated” हैं। | _How many individuals are a HasNoHomeStated: stated, concluded or by its definition._ |
| House Member Count | Reasoning के उन “individuals” की संख्या, जो “house” हैं। | _How many individuals are a House: stated, concluded or by its definition._ |
| Juggles Member Count | Reasoning के उन “individuals” की संख्या, जो “juggles” हैं। | _How many individuals are a Juggles: stated, concluded or by its definition._ |
| Not a Parent Member Count | Reasoning के उन “individuals” की संख्या, जो “not a parent” हैं। | _How many individuals are a NotAParent: stated, concluded or by its definition._ |
| Person Member Count | Reasoning के उन “individuals” की संख्या, जो “person” हैं। | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Reasoning के उन “individuals” की संख्या, जो “school” हैं। | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Reasoning के उन “individuals” की संख्या, जो “student” हैं। | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Reasoning के उन “individuals” की संख्या, जो “teacher” हैं। | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | attends links stated count जोड़ has home links stated count जोड़ individuals stated count जोड़ is ancestor of links stated count जोड़ is child at home of links stated count जोड़ is classmate of links stated count जोड़ is friend of links stated count जोड़ is grandparent of links stated count जोड़ is parent of links stated count जोड़ is sibling of links stated count जोड़ is spouse at home of links stated count जोड़ is spouse of links stated count जोड़ lives at links stated count जोड़ makes home with links stated count जोड़ plays at links stated count जोड़ teaches at links stated count जोड़ teaches links stated count के रूप में गणना किया जाता है। | _How many facts are stated._ |
| Count of Conclusions | attends links conclusion count जोड़ has home links conclusion count जोड़ individuals conclusion count जोड़ is ancestor of links conclusion count जोड़ is child at home of links conclusion count जोड़ is classmate of links conclusion count जोड़ is friend of links conclusion count जोड़ is grandparent of links conclusion count जोड़ is parent of links conclusion count जोड़ is sibling of links conclusion count जोड़ is spouse at home of links conclusion count जोड़ is spouse of links conclusion count जोड़ lives at links conclusion count जोड़ makes home with links conclusion count जोड़ plays at links conclusion count जोड़ teaches at links conclusion count जोड़ teaches links conclusion count के रूप में गणना किया जाता है। | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | individuals contradiction count जोड़ is parent of links contradiction count के रूप में गणना किया जाता है। | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | 0 के रूप में गणना किया जाता है। | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | तब सत्य, जब निम्नलिखित सभी सही हैं: count of contradictions 0 है और count of violations 0 है। | _TRUE when nothing that must not hold does._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Has Home is in | Is Ancestor of is in | Is Child At Home of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse At Home of is in | Is Spouse of is in | Lives At is in | Makes Home With is in | Plays At is in | Teaches is in | Teaches At is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Child At Home Class is in | Empty Building Class is in | Has No Home Stated Class is in | House Class is in | Juggles Class is in | Not a Parent Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Has Home Links Conclusion Count ƒ | Has Home Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Contradiction Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Child At Home of Links Conclusion Count ƒ | Is Child At Home of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse At Home of Links Conclusion Count ƒ | Is Spouse At Home of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Lives At Links Conclusion Count ƒ | Lives At Links Stated Count ƒ | Makes Home With Links Conclusion Count ƒ | Makes Home With Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches At Links Conclusion Count ƒ | Teaches At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Child At Home Member Count ƒ | Empty Building Member Count ƒ | Has No Home Stated Member Count ƒ | House Member Count ƒ | Juggles Member Count ƒ | Not a Parent Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | true | false | true | true | false | true | false | true | true | true | true | true | true | false | false | false | true | true | true | true | true | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | 2026-12-25T19:41:28+00:00 | 3 | 0 | 4 | 0 | 8 | 23 | 0 | 19 | 0 | 0 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 0 | 0 | 1 | 1 | 8 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 0 | 0 | 4 | 0 | 5 | 8 | 1 | 4 | 1 | 40 | 40 | 0 | 0 | true |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Spouse At Home of Paths** | isSpouseAtHomeOf: every row that makes isSpouseOf true. A path holds when it does and it begins at a HasNoHomeStated. | — |
| Name | path start label, उसके बाद “ is a spouse at home of ”, उसके बाद path end label के रूप में गणना किया जाता है। | _The row in words._ |
| Upper | एक परिभाषित विशेषता। | _The row that makes isSpouseOf true._ |
| Path Start | is spouse at home of paths के “upper” का “subject”। | _Where the path begins: who the isSpouseOf fact is said of._ |
| Path End | is spouse at home of paths के “upper” का “object”। | _Where the path ends: what the isSpouseOf fact links to._ |
| Upper Holds | तब सत्य, जब is spouse at home of paths के “upper” का “spouse of holds” है। | _Whether the isSpouseOf fact holds._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Meets | तब सत्य, जब path start path end नहीं है। | _Whether the path does not come back to where it began._ |
| Chain is on | तब सत्य, जब is spouse at home of paths के “reasoning” का “on” है। | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Has No Home Stated | तब सत्य, जब is spouse at home of paths के “path start” का “has no home stated” है। | _Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “start is has no home stated” ध्वज लगा हुआ है। | _TRUE when this path makes isSpouseAtHomeOf true from PathStart to PathEnd: the isSpouseOf fact holds, it begins at a HasNoHomeStated, and the Property chain rule is on._ |
| Is Spouse At Home of is in | तब सत्य, जब is spouse at home of paths के “reasoning” का “spouse at home of is in” है। | _Whether isSpouseAtHomeOf is part of the ontology._ |
| Is Spouse At Home of Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “spouse at home of is in” ध्वज लगा हुआ है। | _TRUE when this row states isSpouseAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | तब सत्य, जब is spouse at home of paths के “reasoning” का “in” है। | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | तब सत्य, जब is spouse at home of paths के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है, “spouse at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और path start path end नहीं है। | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | is spouse at home of paths के “upper” का “subject label”। | _The name of the individual the path begins at._ |
| Path End Label | is spouse at home of paths के “upper” का “object label”। | _The name of the individual the path ends at._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Has No Home Stated ƒ | Holds ƒ | Is Spouse At Home of is in ƒ | Is Spouse At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara is a spouse at home of Martin | Clara | Martin | true | true | true | — | — | true | — | true | true | — | Clara | Martin |
| Martin is a spouse at home of Clara | Martin | Clara | true | true | true | — | — | true | — | true | true | — | Martin | Clara |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | path start label, उसके बाद “ is grandparent of ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। | _The row in words._ |
| Upper | एक परिभाषित विशेषता। | _The row that makes isParentOf true._ |
| Lower | एक परिभाषित विशेषता। | _The row that makes isParentOf true._ |
| Path Start | is grandparent of paths के “upper” का “subject”। | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | is grandparent of paths के “upper” का “object”। | _Where the isParentOf fact ends._ |
| Lower Start | is grandparent of paths के “lower” का “subject”। | _Where the isParentOf fact begins._ |
| Path End | is grandparent of paths के “lower” का “object”। | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | तब सत्य, जब is grandparent of paths के “upper” का “parent of holds” है। | _Whether the isParentOf fact holds._ |
| Lower Holds | तब सत्य, जब is grandparent of paths के “lower” का “parent of holds” है। | _Whether the isParentOf fact holds._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Meets | तब सत्य, जब निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है। | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | तब सत्य, जब is grandparent of paths के “reasoning” का “on” है। | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है। | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | तब सत्य, जब is grandparent of paths के “reasoning” का “grandparent of is in” है। | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है। | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | is grandparent of paths के “upper” का “subject label”। | _The name of the individual the path begins at._ |
| Middle Label | is grandparent of paths के “upper” का “object label”। | _The name of the individual the path passes through._ |
| Path End Label | is grandparent of paths के “lower” का “object label”। | _The name of the individual the path ends at._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Is Child At Home of Paths** | isChildAtHomeOf: every row that makes isChildOf true. A path holds when it does and it begins at a ChildAtHome. | — |
| Name | path start label, उसके बाद “ is a child at home of ”, उसके बाद path end label के रूप में गणना किया जाता है। | _The row in words._ |
| Upper | एक परिभाषित विशेषता। | _The row that makes isChildOf true._ |
| Path Start | is child at home of paths के “upper” का “object”। | _Where the path begins: who the isChildOf fact is said of._ |
| Path End | is child at home of paths के “upper” का “subject”। | _Where the path ends: what the isChildOf fact links to._ |
| Upper Holds | तब सत्य, जब is child at home of paths के “upper” का “child of holds reversed” है। | _Whether the isChildOf fact holds._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Meets | तब सत्य, जब path start path end नहीं है। | _Whether the path does not come back to where it began._ |
| Chain is on | तब सत्य, जब is child at home of paths के “reasoning” का “on” है। | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Start is Child At Home | तब सत्य, जब is child at home of paths के “path start” का “child at home” है। | _Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “start is child at home” ध्वज लगा हुआ है। | _TRUE when this path makes isChildAtHomeOf true from PathStart to PathEnd: the isChildOf fact holds, it begins at a ChildAtHome, and the Property chain rule is on._ |
| Is Child At Home of is in | तब सत्य, जब is child at home of paths के “reasoning” का “child at home of is in” है। | _Whether isChildAtHomeOf is part of the ontology._ |
| Is Child At Home of Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “child at home of is in” ध्वज लगा हुआ है। | _TRUE when this row states isChildAtHomeOf from PathStart to PathEnd._ |
| Makes Home With is in | तब सत्य, जब is child at home of paths के “reasoning” का “in” है। | _Whether makesHomeWith is part of the ontology._ |
| Subproperty is on | तब सत्य, जब is child at home of paths के “reasoning” का “on” है। | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Makes Home With Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है, “child at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और path start path end नहीं है। | _TRUE when this row makes makesHomeWith true from PathStart to PathEnd: stated, or concluded by the rules subproperty._ |
| Path Start Label | is child at home of paths के “upper” का “object label”। | _The name of the individual the path begins at._ |
| Path End Label | is child at home of paths के “upper” का “subject label”। | _The name of the individual the path ends at._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Start ƒ | Path End ƒ | Upper Holds ƒ | Meets ƒ | Chain is on ƒ | Start is Child At Home ƒ | Holds ƒ | Is Child At Home of is in ƒ | Is Child At Home of Holds ƒ | Makes Home With is in ƒ | Subproperty is on ƒ | Makes Home With Holds ƒ | Path Start Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Donny is a child at home of Martin | Donny | Martin | true | true | true | — | — | true | — | true | true | — | Donny | Martin |
| Cleo is a child at home of Ms. Carter | Cleo | MsCarter | true | true | true | — | — | true | — | true | true | — | Cleo | Ms. Carter |
| Rory is a child at home of Ms. Carter | Rory | MsCarter | true | true | true | — | — | true | — | true | true | — | Rory | Ms. Carter |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Lives At Path** | livesAt: every pair of rows that meet, a makesHomeWith fact then a hasHome fact. A path holds when both do. | — |
| Name | path start label, उसके बाद “ lives at ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। | _The row in words._ |
| Upper | एक परिभाषित विशेषता। | _The row that makes makesHomeWith true._ |
| Lower | एक परिभाषित विशेषता। | _The row that makes hasHome true._ |
| Path Start | lives at path के “upper” का “subject”। | _Where the path begins: who the makesHomeWith fact is said of._ |
| Middle | lives at path के “upper” का “object”। | _Where the makesHomeWith fact ends._ |
| Lower Start | lives at path के “lower” का “subject”। | _Where the hasHome fact begins._ |
| Path End | lives at path के “lower” का “object”। | _Where the path ends: what the hasHome fact links to._ |
| Upper Holds | तब सत्य, जब lives at path के “upper” का “makes home with holds” है। | _Whether the makesHomeWith fact holds._ |
| Lower Holds | तब सत्य, जब lives at path के “lower” का “home holds” रखता है। | _Whether the hasHome fact holds._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Meets | तब सत्य, जब निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है। | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | तब सत्य, जब lives at path के “reasoning” का “on” है। | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है। | _TRUE when this path makes livesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Lives At is in | तब सत्य, जब lives at path के “reasoning” का “in” है। | _Whether livesAt is part of the ontology._ |
| Lives At Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “lives at is in” ध्वज लगा हुआ है। | _TRUE when this row states livesAt from PathStart to PathEnd._ |
| Path Start Label | lives at path के “upper” का “subject label”। | _The name of the individual the path begins at._ |
| Middle Label | lives at path के “upper” का “object label”। | _The name of the individual the path passes through._ |
| Path End Label | lives at path के “lower” का “object label”। | _The name of the individual the path ends at._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Lives At is in ƒ | Lives At Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Clara lives at 12 Old Mill Rd through Martin | Clara | Martin | Martin | Home12OldMillRd | — | true | true | true | — | true | — | Clara | Martin | 12 Old Mill Rd |
| Clara lives at 14 Old Mill Rd through Otto | Clara | Otto | Otto | Home14OldMillRd | — | true | true | true | — | true | — | Clara | Otto | 14 Old Mill Rd |
| Cleo lives at 3 Market Sq through Ms. Carter | Cleo | MsCarter | MsCarter | Home3MarketSq | — | true | true | true | — | true | — | Cleo | Ms. Carter | 3 Market Sq |

_ƒ परिकलित स्तंभ को चिह्नित करता है।_

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Teaches At Path** | teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do. | — |
| Name | path start label, उसके बाद “ teaches at ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। | _The row in words._ |
| Upper | एक परिभाषित विशेषता। | _The row that makes teaches true._ |
| Lower | एक परिभाषित विशेषता। | _The row that makes attends true._ |
| Path Start | teaches at path के “upper” का “subject”। | _Where the path begins: who the teaches fact is said of._ |
| Middle | teaches at path के “upper” का “object”। | _Where the teaches fact ends._ |
| Lower Start | teaches at path के “lower” का “subject”। | _Where the attends fact begins._ |
| Path End | teaches at path के “lower” का “object”। | _Where the path ends: what the attends fact links to._ |
| Upper Holds | तब सत्य, जब teaches at path के “upper” का “teaches holds” है। | _Whether the teaches fact holds._ |
| Lower Holds | तब सत्य, जब teaches at path के “lower” का “attends holds” है। | _Whether the attends fact holds._ |
| Reasoning | एक परिभाषित विशेषता। | _The row of Reasoning this row reads its switches from._ |
| Meets | तब सत्य, जब निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है। | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | तब सत्य, जब teaches at path के “reasoning” का “on” है। | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है। | _TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Teaches At is in | तब सत्य, जब teaches at path के “reasoning” का “in” है। | _Whether teachesAt is part of the ontology._ |
| Teaches At Holds | तब सत्य, जब निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “teaches at is in” ध्वज लगा हुआ है। | _TRUE when this row states teachesAt from PathStart to PathEnd._ |
| Path Start Label | teaches at path के “upper” का “subject label”। | _The name of the individual the path begins at._ |
| Middle Label | teaches at path के “upper” का “object label”। | _The name of the individual the path passes through._ |
| Path End Label | teaches at path के “lower” का “object label”। | _The name of the individual the path ends at._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | एक परिभाषित विशेषता। | _link (a property's fact) or class (a membership)._ |
| Term | एक परिभाषित विशेषता। | _The property or the class._ |
| Words | एक परिभाषित विशेषता। | _The term in words: its label where the ontology gives one._ |
| Table Name | एक परिभाषित विशेषता। | _The table whose rows are its facts: one row for each._ |
| Subject Field | एक परिभाषित विशेषता। | _The field holding who the fact is said of._ |
| Object Field | एक परिभाषित विशेषता। | _The field holding what it links to; none for a class._ |
| Holds Field | एक परिभाषित विशेषता। | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | एक परिभाषित विशेषता। | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | एक परिभाषित विशेषता। | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | एक परिभाषित विशेषता। | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | hasHome | has home | HasHomeLinks | Subject | Object | HasHomeHolds | IsStated | HasHomeIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | एक परिभाषित विशेषता। | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | एक परिभाषित विशेषता। | _The property, the two properties or the two classes the check is about._ |
| Table Name | एक परिभाषित विशेषता। | _The table whose rows can fail it._ |
| Subject Field | एक परिभाषित विशेषता। | _The field holding the first individual._ |
| Object Field | एक परिभाषित विशेषता। | _The field holding the second; none for classes._ |
| Flag Field | एक परिभाषित विशेषता। | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |
| disjoint-classes | House, Person | Individuals | IndividualId | — | IsHouseAndPerson |

</details>

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | एक परिभाषित विशेषता। | _What it says._ |
| Why | एक परिभाषित विशेषता। | _Why no formula reads it._ |

| पद | विवरण | व्याख्यात्मक टिप्पणी |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | एक परिभाषित विशेषता। | _The class in words._ |
| Intersection of | एक परिभाषित विशेषता। | _The classes a member is of, all of them (comma-separated)._ |
| On Property | एक परिभाषित विशेषता। | _The property the definition asks about._ |
| On Inverse | एक परिभाषित विशेषता। | _TRUE when the property is read backwards._ |
| Has Value | एक परिभाषित विशेषता। | _The value, or the individual, the property must have._ |
| Some Values From | एक परिभाषित विशेषता। | _The class at least one of the property's values must be of._ |
| Min Count | एक परिभाषित विशेषता। | _The least number of the property's values._ |
| Min Count From | एक परिभाषित विशेषता। | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | एक परिभाषित विशेषता। | _The class the counted values must be of._ |
| Max Count | एक परिभाषित विशेषता। | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | एक परिभाषित विशेषता। | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | एक परिभाषित विशेषता। | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | एक परिभाषित विशेषता। | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | एक परिभाषित विशेषता। | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | एक परिभाषित विशेषता। | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>उदाहरण डेटा</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 तथ्य-प्रकार

- **is parent of links** एक **individual** का संदर्भ दे सकता है
- **is friend of links** एक **individual** का संदर्भ दे सकता है
- **has home link** एक **individual** का संदर्भ दे सकता है
- **is spouse of links** एक **individual** का संदर्भ दे सकता है
- **attends link** एक **individual** का संदर्भ दे सकता है
- **is ancestor of links** एक **individual** का संदर्भ दे सकता है
- **is child at home of links** एक **individual** का संदर्भ दे सकता है
- **is spouse at home of links** एक **individual** का संदर्भ दे सकता है
- **lives at link** एक **individual** का संदर्भ दे सकता है
- **is grandparent of links** एक **individual** का संदर्भ दे सकता है
- **is sibling of links** एक **individual** का संदर्भ दे सकता है
- **teaches at link** एक **individual** का संदर्भ दे सकता है
- **is classmate of links** एक **individual** का संदर्भ दे सकता है
- **makes home with link** एक **individual** का संदर्भ दे सकता है
- **plays at link** एक **individual** का संदर्भ दे सकता है
- **teaches link** एक **individual** का संदर्भ दे सकता है
- **is spouse at home of paths** एक **is spouse of links** का संदर्भ दे सकता है
- **is grandparent of paths** एक **is parent of links** का संदर्भ दे सकता है
- **is child at home of paths** एक **is parent of links** का संदर्भ दे सकता है
- **lives at path** एक **makes home with link** का संदर्भ दे सकता है
- **lives at path** एक **has home link** का संदर्भ दे सकता है
- **teaches at path** एक **teaches link** का संदर्भ दे सकता है
- **teaches at path** एक **attends link** का संदर्भ दे सकता है

## 2b पहुँच-नियम

_पहुँच-नियम एक संक्रामक संवृति है: वे संबंध जो केवल सीधे नहीं, बल्कि उसी संबंध की
किसी भी शृंखला से भी लागू होते हैं। घोषित कड़ियाँ ही सत्य का एकमात्र स्रोत हैं;
निगमित कड़ियाँ उनके अनिवार्य परिणाम हैं।_

- **Is Ancestor of Closure** — एक is ancestor of links दूसरे से **is ancestor of** संबंध द्वारा पहुँच-योग्य है
  जब दूसरे तक पहले से एक या अधिक **is ancestor of** कड़ियों के द्वारा पहुँचा जा सके
  (उसके subject से उसके object तक), चाहे सीधे घोषित हों या संक्रामक रूप से प्राप्त।
  - कोई कड़ी तब **घोषित** होती है जब वह is ancestor of links में सीधे मौजूद हो; वह तब **निगमित** होती है
    जब कोई सीधी कड़ी उसे न बताए, पर वह घोषित कड़ियों की शृंखला से सिद्ध हो।
  - किसी पहुँच-योग्य युग्म की **चरण-दूरी** ऐसी सबसे छोटी शृंखला की लंबाई है
    (सीधे घोषित कड़ी के लिए 1)।
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._
- **Makes Home With Closure** — एक makes home with link दूसरे से **makes home with** संबंध द्वारा पहुँच-योग्य है
  जब दूसरे तक पहले से एक या अधिक **makes home with** कड़ियों के द्वारा पहुँचा जा सके
  (उसके subject से उसके object तक), चाहे सीधे घोषित हों या संक्रामक रूप से प्राप्त।
  - कोई कड़ी तब **घोषित** होती है जब वह makes home with links में सीधे मौजूद हो; वह तब **निगमित** होती है
    जब कोई सीधी कड़ी उसे न बताए, पर वह घोषित कड़ियों की शृंखला से सिद्ध हो।
  - किसी पहुँच-योग्य युग्म की **चरण-दूरी** ऐसी सबसे छोटी शृंखला की लंबाई है
    (सीधे घोषित कड़ी के लिए 1)।
  - _The transitive closure of makesHomeWith: every pair joined by one or more direct links._

## 3 प्रवर्तनकारी नियम

_अभी कोई प्रवर्तनकारी नियम नहीं है। अनिवार्य फ़ील्ड और विदेशी कुंजियाँ स्वतः ही संरचनात्मक
`अनिवार्य`-नियम बना देती हैं; अर्थगत दायित्व (`अनिवार्य` / `नहीं होना चाहिए` / `चाहिए`) घोषित करने के लिए
एक **Constraints** तालिका जोड़ें जिसकी पंक्तियाँ बूलियन गणना-फ़ील्डों की ओर संकेत करें।
स्तंभ-अनुबंध के लिए उपकरण का README देखें।_

## 4 परिभाषात्मक नियम

_सभी कथन व्यावसायिक क्षेत्र का सत्य व्यक्त करते हैं; ये न प्रक्रियाएँ हैं, न आदेश।
"यदि और केवल यदि" के स्थान पर "केवल तभी जब" का प्रयोग किया गया है, ताकि एकतरफ़ा
अनिवार्यता को समतुल्यता न समझ लिया जाए। **⚠︎ यांत्रिक** चिह्न ऐसे नियम को दर्शाता है
जिसका निर्धारित शब्द-विन्यास सही तो है पर बोझिल — यह वैकल्पिक पुनर्लेखन का संकेत है,
कोई दोष नहीं।_

| क्रमांक | घोषणात्मक नियम |
|----|------------------|
| **DR-1 Name** | Individual का “name” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. individual ID, यदि label खाली है;<br>2. अन्य सभी स्थितियों में, label। |
| **DR-2 Bandstand Class is in** | individual का “bandstand class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-3 Is Bandstand** | यदि निम्नलिखित सभी सही हैं: “bandstand class is in” ध्वज लगा हुआ है और “stated bandstand” ध्वज लगा हुआ है, तो individual “bandstand” माना जाता है। |
| **DR-4 Attends As Object Count** | individual का “attends as object count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं है। |
| **DR-5 Domain Range is on** | individual का “domain range is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-6 Is School by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और attends as object count 0 से अधिक है, तो individual “school by domain” माना जाता है। |
| **DR-7 School Class is in** | individual का “school class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-8 Is School** | यदि निम्नलिखित सभी सही हैं: “school class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated school” ध्वज लगा हुआ है या “school by domain” ध्वज लगा हुआ है, तो individual “school” माना जाता है। |
| **DR-9 Attends As Subject Count** | individual का “attends as subject count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं है। |
| **DR-10 Is Student by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: attends as subject count 0 से अधिक है, has grade level में कोई मान है या has role में कोई मान है, तो individual “student by domain” माना जाता है। |
| **DR-11 Student Class is in** | individual का “student class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-12 Is Student** | यदि निम्नलिखित सभी सही हैं: “student class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated student” ध्वज लगा हुआ है या “student by domain” ध्वज लगा हुआ है, तो individual “student” माना जाता है। |
| **DR-13 Big School Min Size** | individual का “big school min size” — लिंक किए गए “reasoning” से लिया जाता है। |
| **DR-14 Big School Count** | individual का “big school count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “subject is student” हैं है। |
| **DR-15 Big School Class is in** | individual का “big school class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-16 Is Big School** | यदि निम्नलिखित सभी सही हैं: “big school class is in” ध्वज लगा हुआ है और निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और big school count कम से कम big school min size है, तो individual “big school” माना जाता है। |
| **DR-17 Big School Student Count** | individual का “big school student count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं और “object is big school” हैं है। |
| **DR-18 Big School Student Class is in** | individual का “big school student class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-19 Is Big School Student** | यदि निम्नलिखित सभी सही हैं: “big school student class is in” ध्वज लगा हुआ है और big school student count 0 से अधिक है, तो individual “big school student” माना जाता है। |
| **DR-20 Subclass is on** | individual का “subclass is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-21 Is Building by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “school” ध्वज लगा हुआ है, तो individual “building by subclass” माना जाता है। |
| **DR-22 Building Class is in** | individual का “building class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-23 Is Building** | यदि निम्नलिखित सभी सही हैं: “building class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated building” ध्वज लगा हुआ है या “building by subclass” ध्वज लगा हुआ है, तो individual “building” माना जाता है। |
| **DR-24 Child At Home Class is in** | individual का “child at home class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-25 Is Child At Home Itself** | यदि निम्नलिखित सभी सही हैं: “child at home class is in” ध्वज लगा हुआ है और “stated child at home” ध्वज लगा हुआ है, तो individual “child at home itself” माना जाता है। |
| **DR-26 Is Has No Home Stated by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “child at home itself” ध्वज लगा हुआ है, तो individual “has no home stated by subclass” माना जाता है। |
| **DR-27 Has No Home Stated Class is in** | individual का “has no home stated class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “no home stated class is in” रखता है। |
| **DR-28 Is Has No Home Stated Itself** | यदि निम्नलिखित सभी सही हैं: “no home stated class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated has no home stated” ध्वज लगा हुआ है या “has no home stated by subclass” ध्वज लगा हुआ है, तो individual “has no home stated itself” माना जाता है। |
| **DR-29 Has Home As Subject Count** | individual का “has home as subject count” individual के उन “has home links” की संख्या, जो “home holds” रखते हैं है। |
| **DR-30 Is Ancestor of As Subject Count** | individual का “is ancestor of as subject count” individual के उन “is ancestor of links” की संख्या, जो “ancestor of holds” हैं है। |
| **DR-31 Is Friend of As Subject Count** | individual का “is friend of as subject count” individual के उन “is friend of links” की संख्या, जो “friend of holds” हैं है। |
| **DR-32 Is Parent of As Subject Count** | individual का “is parent of as subject count” individual के उन “is parent of links” की संख्या, जो “parent of holds” हैं है। |
| **DR-33 Is Sibling of As Subject Count** | individual का “is sibling of as subject count” individual के उन “is sibling of links” की संख्या, जो “sibling of holds” हैं है। |
| **DR-34 Is Spouse of As Subject Count** | individual का “is spouse of as subject count” individual के उन “is spouse of links” की संख्या, जो “spouse of holds” हैं है। |
| **DR-35 Is Ancestor of As Object Count** | individual का “is ancestor of as object count” individual के उन “is ancestor of links” की संख्या, जो “ancestor of holds” हैं है। |
| **DR-36 Is Friend of As Object Count** | individual का “is friend of as object count” individual के उन “is friend of links” की संख्या, जो “friend of holds” हैं है। |
| **DR-37 Is Parent of As Object Count** | individual का “is parent of as object count” individual के उन “is parent of links” की संख्या, जो “parent of holds” हैं है। |
| **DR-38 Is Person by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: has home as subject count 0 से अधिक है, is ancestor of as subject count 0 से अधिक है, is friend of as subject count 0 से अधिक है, is parent of as subject count 0 से अधिक है, is sibling of as subject count 0 से अधिक है, is spouse of as subject count 0 से अधिक है, is ancestor of as object count 0 से अधिक है, is friend of as object count 0 से अधिक है, is parent of as object count 0 से अधिक है, has favorite color में कोई मान है या is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है, तो individual “person by domain” माना जाता है। |
| **DR-39 Is Not a Parent by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और “child at home itself” ध्वज लगा हुआ है, तो individual “not a parent by subclass” माना जाता है। |
| **DR-40 Not a Parent Class is in** | individual का “not a parent class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-41 Is Not a Parent Itself** | यदि निम्नलिखित सभी सही हैं: “not a parent class is in” ध्वज लगा हुआ है और “not a parent by subclass” ध्वज लगा हुआ है, तो individual “not a parent itself” माना जाता है। |
| **DR-42 Is Person by Subclass** | यदि निम्नलिखित सभी सही हैं: “subclass is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “has no home stated itself” ध्वज लगा हुआ है, “not a parent itself” ध्वज लगा हुआ है या “student” ध्वज लगा हुआ है, तो individual “person by subclass” माना जाता है। |
| **DR-43 Person Class is in** | individual का “person class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-44 Is Person** | यदि निम्नलिखित सभी सही हैं: “person class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated person” ध्वज लगा हुआ है, “person by domain” ध्वज लगा हुआ है या “person by subclass” ध्वज लगा हुआ है, तो individual “person” माना जाता है। |
| **DR-45 Has No Home Stated Count** | individual का “has no home stated count” individual के उन “has home links” की संख्या, जो “home holds” रखते हैं है। |
| **DR-46 Is Has No Home Stated by Definition** | यदि निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और has no home stated count 0 है, तो individual “has no home stated by definition” माना जाता है। |
| **DR-47 Is Has No Home Stated** | यदि निम्नलिखित सभी सही हैं: “no home stated class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “has no home stated itself” ध्वज लगा हुआ है या “has no home stated by definition” ध्वज लगा हुआ है, तो individual “has no home stated” माना जाता है। |
| **DR-48 Not a Parent Count** | individual का “not a parent count” individual के उन “is parent of links” की संख्या, जो “parent of holds” हैं है। |
| **DR-49 Is Not a Parent by Definition** | यदि निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और not a parent count 0 है, तो individual “not a parent by definition” माना जाता है। |
| **DR-50 Is Not a Parent** | यदि निम्नलिखित सभी सही हैं: “not a parent class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “not a parent itself” ध्वज लगा हुआ है या “not a parent by definition” ध्वज लगा हुआ है, तो individual “not a parent” माना जाता है। |
| **DR-51 Is Child At Home by Definition** | यदि निम्नलिखित सभी सही हैं: “has no home stated” ध्वज लगा हुआ है और “not a parent” ध्वज लगा हुआ है, तो individual “child at home by definition” माना जाता है। |
| **DR-52 Is Child At Home** | यदि निम्नलिखित सभी सही हैं: “child at home class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “child at home itself” ध्वज लगा हुआ है या “child at home by definition” ध्वज लगा हुआ है, तो individual “child at home” माना जाता है। |
| **DR-53 Empty Building Count** | individual का “empty building count” individual के उन “attends links” की संख्या, जो “holds” की शर्त पूरी करते हैं है। |
| **DR-54 Empty Building Class is in** | individual का “empty building class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-55 Is Empty Building** | यदि निम्नलिखित सभी सही हैं: “empty building class is in” ध्वज लगा हुआ है और निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और empty building count 0 है, तो individual “empty building” माना जाता है। |
| **DR-56 Has Home As Object Count** | individual का “has home as object count” individual के उन “has home links” की संख्या, जो “home holds” रखते हैं है। |
| **DR-57 Lives At As Object Count** | individual का “lives at as object count” individual के उन “lives at links” की संख्या, जो “at holds” की शर्त पूरी करते हैं है। |
| **DR-58 Is House by Domain** | यदि निम्नलिखित सभी सही हैं: “domain range is on” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: has home as object count 0 से अधिक है, lives at as object count 0 से अधिक है, house number में कोई मान है या on street में कोई मान है, तो individual “house by domain” माना जाता है। |
| **DR-59 House Class is in** | individual का “house class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-60 Is House** | यदि निम्नलिखित सभी सही हैं: “house class is in” ध्वज लगा हुआ है और निम्नलिखित में से कम से कम एक सही है: “stated house” ध्वज लगा हुआ है या “house by domain” ध्वज लगा हुआ है, तो individual “house” माना जाता है। |
| **DR-61 Juggles Class is in** | individual का “juggles class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-62 Is Juggles** | यदि निम्नलिखित सभी सही हैं: “juggles class is in” ध्वज लगा हुआ है और निम्नलिखित सभी सही हैं: is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है और is juggler सत्य है, तो individual “juggles” माना जाता है। |
| **DR-63 Teacher Class is in** | individual का “teacher class is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-64 Is Teacher** | यदि निम्नलिखित सभी सही हैं: “teacher class is in” ध्वज लगा हुआ है और “stated teacher” ध्वज लगा हुआ है, तो individual “teacher” माना जाता है। |
| **DR-65 Is Bandstand Concluded** | यदि निम्नलिखित सभी सही हैं: “bandstand” ध्वज लगा हुआ है और “stated bandstand” ध्वज लगा हुआ नहीं है, तो individual “bandstand concluded” माना जाता है। |
| **DR-66 Is Building Concluded** | यदि निम्नलिखित सभी सही हैं: “building” ध्वज लगा हुआ है और “stated building” ध्वज लगा हुआ नहीं है, तो individual “building concluded” माना जाता है। |
| **DR-67 Is Child At Home Concluded** | यदि निम्नलिखित सभी सही हैं: “child at home” ध्वज लगा हुआ है और “stated child at home” ध्वज लगा हुआ नहीं है, तो individual “child at home concluded” माना जाता है। |
| **DR-68 Is Has No Home Stated Concluded** | यदि निम्नलिखित सभी सही हैं: “has no home stated” ध्वज लगा हुआ है और “stated has no home stated” ध्वज लगा हुआ नहीं है, तो individual “has no home stated concluded” माना जाता है। |
| **DR-69 Is House Concluded** | यदि निम्नलिखित सभी सही हैं: “house” ध्वज लगा हुआ है और “stated house” ध्वज लगा हुआ नहीं है, तो individual “house concluded” माना जाता है। |
| **DR-70 Is Person Concluded** | यदि निम्नलिखित सभी सही हैं: “person” ध्वज लगा हुआ है और “stated person” ध्वज लगा हुआ नहीं है, तो individual “person concluded” माना जाता है। |
| **DR-71 Is School Concluded** | यदि निम्नलिखित सभी सही हैं: “school” ध्वज लगा हुआ है और “stated school” ध्वज लगा हुआ नहीं है, तो individual “school concluded” माना जाता है। |
| **DR-72 Is Student Concluded** | यदि निम्नलिखित सभी सही हैं: “student” ध्वज लगा हुआ है और “stated student” ध्वज लगा हुआ नहीं है, तो individual “student concluded” माना जाता है। |
| **DR-73 Is Teacher Concluded** | यदि निम्नलिखित सभी सही हैं: “teacher” ध्वज लगा हुआ है और “stated teacher” ध्वज लगा हुआ नहीं है, तो individual “teacher concluded” माना जाता है। |
| **DR-74 Disjoint is on** | individual का “disjoint is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-75 Is House and Person** | यदि निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “house” ध्वज लगा हुआ है और “person” ध्वज लगा हुआ है, तो individual “house and person” माना जाता है। |
| **DR-76 Is Stated Bandstand and in** | यदि निम्नलिखित सभी सही हैं: “stated bandstand” ध्वज लगा हुआ है और “bandstand class is in” ध्वज लगा हुआ है, तो individual “stated bandstand and in” माना जाता है। |
| **DR-77 Is Stated Building and in** | यदि निम्नलिखित सभी सही हैं: “stated building” ध्वज लगा हुआ है और “building class is in” ध्वज लगा हुआ है, तो individual “stated building and in” माना जाता है। |
| **DR-78 Is Stated Child At Home and in** | यदि निम्नलिखित सभी सही हैं: “stated child at home” ध्वज लगा हुआ है और “child at home class is in” ध्वज लगा हुआ है, तो individual “stated child at home and in” माना जाता है। |
| **DR-79 Is Stated Has No Home Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated has no home stated” ध्वज लगा हुआ है और “no home stated class is in” ध्वज लगा हुआ है, तो individual “stated has no home stated and in” माना जाता है। |
| **DR-80 Is Stated House and in** | यदि निम्नलिखित सभी सही हैं: “stated house” ध्वज लगा हुआ है और “house class is in” ध्वज लगा हुआ है, तो individual “stated house and in” माना जाता है। |
| **DR-81 Is Stated Person and in** | यदि निम्नलिखित सभी सही हैं: “stated person” ध्वज लगा हुआ है और “person class is in” ध्वज लगा हुआ है, तो individual “stated person and in” माना जाता है। |
| **DR-82 Is Stated School and in** | यदि निम्नलिखित सभी सही हैं: “stated school” ध्वज लगा हुआ है और “school class is in” ध्वज लगा हुआ है, तो individual “stated school and in” माना जाता है। |
| **DR-83 Is Stated Student and in** | यदि निम्नलिखित सभी सही हैं: “stated student” ध्वज लगा हुआ है और “student class is in” ध्वज लगा हुआ है, तो individual “stated student and in” माना जाता है। |
| **DR-84 Is Stated Teacher and in** | यदि निम्नलिखित सभी सही हैं: “stated teacher” ध्वज लगा हुआ है और “teacher class is in” ध्वज लगा हुआ है, तो individual “stated teacher and in” माना जाता है। |
| **DR-85 Conclusion Count** | individual का “conclusion count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “bandstand concluded” ध्वज लगा हुआ है, “big school” ध्वज लगा हुआ है, “big school student” ध्वज लगा हुआ है, “building concluded” ध्वज लगा हुआ है, “child at home concluded” ध्वज लगा हुआ है, “empty building” ध्वज लगा हुआ है, “has no home stated concluded” ध्वज लगा हुआ है, “house concluded” ध्वज लगा हुआ है, “juggles” ध्वज लगा हुआ है, “not a parent” ध्वज लगा हुआ है, “person concluded” ध्वज लगा हुआ है, “school concluded” ध्वज लगा हुआ है, “student concluded” ध्वज लगा हुआ है और “teacher concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-86 Contradiction Count** | Individual का “contradiction count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “house and person” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-87 Stated Count** | individual का “stated count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “stated bandstand and in” ध्वज लगा हुआ है, “stated building and in” ध्वज लगा हुआ है, “stated child at home and in” ध्वज लगा हुआ है, “stated has no home stated and in” ध्वज लगा हुआ है, “stated house and in” ध्वज लगा हुआ है, “stated person and in” ध्वज लगा हुआ है, “stated school and in” ध्वज लगा हुआ है, “stated student and in” ध्वज लगा हुआ है, “stated teacher and in” ध्वज लगा हुआ है, has favorite color में कोई मान है, has grade level में कोई मान है, has role में कोई मान है, house number में कोई मान है, is juggler, उसके बाद एक खाली स्ट्रिंग में कोई मान है और on street में कोई मान है के रूप में गणना किया जाता है। |
| **DR-88 Name** | is parent of links का “name” subject label, उसके बाद “ is parent of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-89 Is Child of is in** | is parent of links का “is child of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “child of is in” है। |
| **DR-90 Is Parent of is in** | is parent of links का “is parent of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “parent of is in” है। |
| **DR-91 Inverse is on** | is parent of links का “inverse is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-92 Is Child of Holds Reversed** | यदि निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है, तो is parent of links “child of holds reversed” माना जाता है। |
| **DR-93 Is Parent of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है और subject object नहीं है, तो is parent of links “parent of holds” माना जाता है। |
| **DR-94 Is Ancestor of is in** | is parent of links का “is ancestor of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “ancestor of is in” है। |
| **DR-95 Subproperty is on** | is parent of links का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-96 Is Ancestor of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है या निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है, “ancestor of is in” ध्वज लगा हुआ है, “child of is in” ध्वज लगा हुआ है, “parent of is in” ध्वज लगा हुआ है, “inverse is on” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है, तो is parent of links “ancestor of holds” माना जाता है। |
| **DR-97 Is Child of is Concluded Reversed** | यदि निम्नलिखित सभी सही हैं: “child of holds reversed” ध्वज लगा हुआ है और “stated as inverse” ध्वज लगा हुआ नहीं है, तो is parent of links “child of is concluded reversed” माना जाता है। |
| **DR-98 Is Parent of is Concluded** | यदि निम्नलिखित सभी सही हैं: “parent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is parent of links “parent of is concluded” माना जाता है। |
| **DR-99 Is Parent of Meets is Spouse of Count** | is parent of links का “is parent of meets is spouse of count” is parent of links से संबंधित “is spouse of links” की संख्या है। |
| **DR-100 Disjoint is on** | is parent of links का “disjoint is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-101 Is Parent of Clashes is Spouse of** | यदि निम्नलिखित सभी सही हैं: “disjoint is on” ध्वज लगा हुआ है, “parent of holds” ध्वज लगा हुआ है और is parent of meets is spouse of count 0 से अधिक है, तो is parent of links “parent of clashes is spouse of” माना जाता है। |
| **DR-102 Subject Label** | is parent of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-103 Object Label** | is parent of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-104 Is Child of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated as inverse” ध्वज लगा हुआ है और “child of is in” ध्वज लगा हुआ है, तो is parent of links “child of is stated and in” माना जाता है। |
| **DR-105 Is Parent of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “parent of is in” ध्वज लगा हुआ है, तो is parent of links “parent of is stated and in” माना जाता है। |
| **DR-106 Conclusion Count** | is parent of links का “conclusion count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is concluded reversed” ध्वज लगा हुआ है और “parent of is concluded” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-107 Contradiction Count** | Is parent of links का “contradiction count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “parent of clashes is spouse of” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-108 Stated Count** | is parent of links का “stated count” निम्नलिखित में से सही सिद्ध होने वालों की संख्या: “child of is stated and in” ध्वज लगा हुआ है और “parent of is stated and in” ध्वज लगा हुआ है के रूप में गणना किया जाता है। |
| **DR-109 Name** | is friend of links का “name” subject label, उसके बाद “ is friend of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-110 Is Friend of is in** | is friend of links का “is friend of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “friend of is in” है। |
| **DR-111 Is Friend of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है, तो is friend of links “friend of stated here” माना जाता है। |
| **DR-112 Symmetric is on** | is friend of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-113 Is Friend of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “friend of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is friend of links “friend of holds reversed” माना जाता है। |
| **DR-114 Is Friend of From is Friend of Links Reversed Count** | is friend of links का “is friend of from is friend of links reversed count” is friend of links से संबंधित “is friend of links” की संख्या है। |
| **DR-115 Is Friend of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “friend of stated here” ध्वज लगा हुआ है या is friend of from is friend of links reversed count 0 से अधिक है, तो is friend of links “friend of holds” माना जाता है। |
| **DR-116 Is Friend of is Concluded** | यदि निम्नलिखित सभी सही हैं: “friend of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is friend of links “friend of is concluded” माना जाता है। |
| **DR-117 Subject Label** | is friend of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-118 Object Label** | is friend of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-119 Is Friend of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “friend of is in” ध्वज लगा हुआ है, तो is friend of links “friend of is stated and in” माना जाता है। |
| **DR-120 Conclusion Count** | Is friend of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “friend of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-121 Stated Count** | Is friend of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “friend of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-122 Name** | has home link का “name” subject label, उसके बाद “ has home ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-123 Has Home is in** | has home link का “has home is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “home is in” रखता है। |
| **DR-124 Has Home Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “home is in” ध्वज लगा हुआ है, तो has home link “home holds” रखने वाला माना जाता है। |
| **DR-125 Lives At is in** | has home link का “lives at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-126 Subproperty is on** | has home link का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-127 Lives At Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “home is in” ध्वज लगा हुआ है, “lives at is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है, तो has home link “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-128 Has Home is Concluded** | यदि निम्नलिखित सभी सही हैं: “home holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो has home link “home is concluded” रखने वाला माना जाता है। |
| **DR-129 Subject Label** | has home link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-130 Object Label** | has home link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-131 Has Home is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “home is in” ध्वज लगा हुआ है, तो has home link “home is stated and in” रखने वाला माना जाता है। |
| **DR-132 Conclusion Count** | Has home link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “home is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-133 Stated Count** | Has home link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “home is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-134 Name** | is spouse of links का “name” subject label, उसके बाद “ is spouse of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-135 Is Spouse of is in** | is spouse of links का “is spouse of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “spouse of is in” है। |
| **DR-136 Is Spouse of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है, तो is spouse of links “spouse of stated here” माना जाता है। |
| **DR-137 Symmetric is on** | is spouse of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-138 Is Spouse of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “spouse of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is spouse of links “spouse of holds reversed” माना जाता है। |
| **DR-139 Is Spouse of From is Spouse of Links Reversed Count** | is spouse of links का “is spouse of from is spouse of links reversed count” is spouse of links से संबंधित “is spouse of links” की संख्या है। |
| **DR-140 Is Spouse of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “spouse of stated here” ध्वज लगा हुआ है या is spouse of from is spouse of links reversed count 0 से अधिक है, तो is spouse of links “spouse of holds” माना जाता है। |
| **DR-141 Is Spouse of is Concluded** | यदि निम्नलिखित सभी सही हैं: “spouse of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is spouse of links “spouse of is concluded” माना जाता है। |
| **DR-142 Subject Label** | is spouse of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-143 Object Label** | is spouse of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-144 Is Spouse of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse of is in” ध्वज लगा हुआ है, तो is spouse of links “spouse of is stated and in” माना जाता है। |
| **DR-145 Conclusion Count** | Is spouse of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “spouse of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-146 Stated Count** | Is spouse of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “spouse of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-147 Name** | attends link का “name” subject label, उसके बाद “ attends ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-148 Attends is in** | attends link का “attends is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-149 Attends Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है, तो attends link “holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-150 Subject is Student** | attends link का “subject is student” तब सत्य होता है, जब लिंक किए गए “subject” का “student” है। |
| **DR-151 Object is Big School** | attends link का “object is big school” तब सत्य होता है, जब लिंक किए गए “object” का “big school” है। |
| **DR-152 Attends is Concluded** | यदि निम्नलिखित सभी सही हैं: “attends holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो attends link “is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-153 Subject Label** | attends link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-154 Object Label** | attends link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-155 Attends is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “attends is in” ध्वज लगा हुआ है, तो attends link “is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-156 Conclusion Count** | Attends link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “attends is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-157 Stated Count** | Attends link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “attends is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-158 Name** | is ancestor of links का “name” subject label, उसके बाद “ is ancestor of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-159 Is Ancestor of is in** | is ancestor of links का “is ancestor of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “ancestor of is in” है। |
| **DR-160 Is Ancestor of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है, तो is ancestor of links “ancestor of stated here” माना जाता है। |
| **DR-161 Is Ancestor of From is Parent of Links Count** | is ancestor of links का “is ancestor of from is parent of links count” is ancestor of links से संबंधित “is parent of links” की संख्या है। |
| **DR-162 Holds Directly** | यदि निम्नलिखित में से कम से कम एक सही है: “ancestor of stated here” ध्वज लगा हुआ है या is ancestor of from is parent of links count 0 से अधिक है, तो is ancestor of links “directly” की शर्त पूरी करने वाला माना जाता है। |
| **DR-163 Is Ancestor of Reach Count** | is ancestor of links का “is ancestor of reach count” is ancestor of links से संबंधित “vw is ancestor of links closure where holds directly” की संख्या है। |
| **DR-164 Transitive is on** | is ancestor of links का “transitive is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-165 Is Ancestor of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है और is ancestor of reach count 0 से अधिक है, तो is ancestor of links “ancestor of holds” माना जाता है। |
| **DR-166 Is Ancestor of is Concluded** | यदि निम्नलिखित सभी सही हैं: “ancestor of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is ancestor of links “ancestor of is concluded” माना जाता है। |
| **DR-167 Subject Label** | is ancestor of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-168 Object Label** | is ancestor of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-169 Is Ancestor of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “ancestor of is in” ध्वज लगा हुआ है, तो is ancestor of links “ancestor of is stated and in” माना जाता है। |
| **DR-170 Conclusion Count** | Is ancestor of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “ancestor of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-171 Stated Count** | Is ancestor of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “ancestor of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-172 Name** | is child at home of links का “name” subject label, उसके बाद “ is a child at home of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-173 Is Child At Home of is in** | is child at home of links का “is child at home of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “child at home of is in” है। |
| **DR-174 Is Child At Home of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “child at home of is in” ध्वज लगा हुआ है, तो is child at home of links “child at home of stated here” माना जाता है। |
| **DR-175 Is Child At Home of From is Child At Home of Paths Count** | is child at home of links का “is child at home of from is child at home of paths count” is child at home of links से संबंधित “is child at home of paths” की संख्या है। |
| **DR-176 Is Child At Home of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “child at home of stated here” ध्वज लगा हुआ है या is child at home of from is child at home of paths count 0 से अधिक है, तो is child at home of links “child at home of holds” माना जाता है। |
| **DR-177 Makes Home With is in** | is child at home of links का “makes home with is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-178 Subproperty is on** | is child at home of links का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-179 Makes Home With Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “child at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है, तो is child at home of links “home with holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-180 Is Child At Home of is Concluded** | यदि निम्नलिखित सभी सही हैं: “child at home of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is child at home of links “child at home of is concluded” माना जाता है। |
| **DR-181 Subject Label** | is child at home of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-182 Object Label** | is child at home of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-183 Is Child At Home of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “child at home of is in” ध्वज लगा हुआ है, तो is child at home of links “child at home of is stated and in” माना जाता है। |
| **DR-184 Conclusion Count** | Is child at home of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “child at home of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-185 Stated Count** | Is child at home of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “child at home of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-186 Name** | is spouse at home of links का “name” subject label, उसके बाद “ is a spouse at home of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-187 Is Spouse At Home of is in** | is spouse at home of links का “is spouse at home of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “spouse at home of is in” है। |
| **DR-188 Is Spouse At Home of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse at home of is in” ध्वज लगा हुआ है, तो is spouse at home of links “spouse at home of stated here” माना जाता है। |
| **DR-189 Is Spouse At Home of From is Spouse At Home of Paths Count** | is spouse at home of links का “is spouse at home of from is spouse at home of paths count” is spouse at home of links से संबंधित “is spouse at home of paths” की संख्या है। |
| **DR-190 Is Spouse At Home of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “spouse at home of stated here” ध्वज लगा हुआ है या is spouse at home of from is spouse at home of paths count 0 से अधिक है, तो is spouse at home of links “spouse at home of holds” माना जाता है। |
| **DR-191 Makes Home With is in** | is spouse at home of links का “makes home with is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-192 Subproperty is on** | is spouse at home of links का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-193 Makes Home With Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “spouse at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और subject object नहीं है, तो is spouse at home of links “home with holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-194 Is Spouse At Home of is Concluded** | यदि निम्नलिखित सभी सही हैं: “spouse at home of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is spouse at home of links “spouse at home of is concluded” माना जाता है। |
| **DR-195 Subject Label** | is spouse at home of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-196 Object Label** | is spouse at home of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-197 Is Spouse At Home of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “spouse at home of is in” ध्वज लगा हुआ है, तो is spouse at home of links “spouse at home of is stated and in” माना जाता है। |
| **DR-198 Conclusion Count** | Is spouse at home of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “spouse at home of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-199 Stated Count** | Is spouse at home of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “spouse at home of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-200 Name** | lives at link का “name” subject label, उसके बाद “ lives at ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-201 Lives At is in** | lives at link का “lives at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-202 Lives At Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “lives at is in” ध्वज लगा हुआ है, तो lives at link “at stated here” की शर्त पूरी करने वाला माना जाता है। |
| **DR-203 Lives At From Has Home Links Count** | lives at link का “lives at from has home links count” lives at link से संबंधित “has home links” की संख्या है। |
| **DR-204 Lives At From Lives At Paths Count** | lives at link का “lives at from lives at paths count” lives at link से संबंधित “lives at paths” की संख्या है। |
| **DR-205 Lives At Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “lives at stated here” ध्वज लगा हुआ है, lives at from has home links count 0 से अधिक है या lives at from lives at paths count 0 से अधिक है, तो lives at link “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-206 Lives At is Concluded** | यदि निम्नलिखित सभी सही हैं: “lives at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो lives at link “at is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-207 Subject Label** | lives at link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-208 Object Label** | lives at link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-209 Lives At is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “lives at is in” ध्वज लगा हुआ है, तो lives at link “at is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-210 Conclusion Count** | Lives at link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “lives at is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-211 Stated Count** | Lives at link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “lives at is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-212 Name** | is grandparent of links का “name” subject label, उसके बाद “ is grandparent of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-213 Is Grandparent of is in** | is grandparent of links का “is grandparent of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “grandparent of is in” है। |
| **DR-214 Is Grandparent of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है, तो is grandparent of links “grandparent of stated here” माना जाता है। |
| **DR-215 Is Grandparent of From is Grandparent of Paths Count** | is grandparent of links का “is grandparent of from is grandparent of paths count” is grandparent of links से संबंधित “is grandparent of paths” की संख्या है। |
| **DR-216 Is Grandparent of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “grandparent of stated here” ध्वज लगा हुआ है या is grandparent of from is grandparent of paths count 0 से अधिक है, तो is grandparent of links “grandparent of holds” माना जाता है। |
| **DR-217 Is Grandparent of is Concluded** | यदि निम्नलिखित सभी सही हैं: “grandparent of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is grandparent of links “grandparent of is concluded” माना जाता है। |
| **DR-218 Subject Label** | is grandparent of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-219 Object Label** | is grandparent of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-220 Is Grandparent of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है, तो is grandparent of links “grandparent of is stated and in” माना जाता है। |
| **DR-221 Conclusion Count** | Is grandparent of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “grandparent of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-222 Stated Count** | Is grandparent of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “grandparent of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-223 Name** | is sibling of links का “name” subject label, उसके बाद “ is sibling of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-224 Is Sibling of is in** | is sibling of links का “is sibling of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “sibling of is in” है। |
| **DR-225 Is Sibling of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है, तो is sibling of links “sibling of stated here” माना जाता है। |
| **DR-226 Symmetric is on** | is sibling of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-227 Is Sibling of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “sibling of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is sibling of links “sibling of holds reversed” माना जाता है। |
| **DR-228 Is Sibling of From is Sibling of Links Reversed Count** | is sibling of links का “is sibling of from is sibling of links reversed count” is sibling of links से संबंधित “is sibling of links” की संख्या है। |
| **DR-229 Is Sibling of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “sibling of stated here” ध्वज लगा हुआ है या is sibling of from is sibling of links reversed count 0 से अधिक है, तो is sibling of links “sibling of holds” माना जाता है। |
| **DR-230 Is Sibling of is Concluded** | यदि निम्नलिखित सभी सही हैं: “sibling of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is sibling of links “sibling of is concluded” माना जाता है। |
| **DR-231 Subject Label** | is sibling of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-232 Object Label** | is sibling of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-233 Is Sibling of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “sibling of is in” ध्वज लगा हुआ है, तो is sibling of links “sibling of is stated and in” माना जाता है। |
| **DR-234 Conclusion Count** | Is sibling of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “sibling of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-235 Stated Count** | Is sibling of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “sibling of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-236 Name** | teaches at link का “name” subject label, उसके बाद “ teaches at ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-237 Teaches At is in** | teaches at link का “teaches at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-238 Teaches At Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches at is in” ध्वज लगा हुआ है, तो teaches at link “at stated here” की शर्त पूरी करने वाला माना जाता है। |
| **DR-239 Teaches At From Teaches At Paths Count** | teaches at link का “teaches at from teaches at paths count” teaches at link से संबंधित “teaches at paths” की संख्या है। |
| **DR-240 Teaches At Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “teaches at stated here” ध्वज लगा हुआ है या teaches at from teaches at paths count 0 से अधिक है, तो teaches at link “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-241 Teaches At is Concluded** | यदि निम्नलिखित सभी सही हैं: “teaches at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो teaches at link “at is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-242 Subject Label** | teaches at link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-243 Object Label** | teaches at link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-244 Teaches At is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches at is in” ध्वज लगा हुआ है, तो teaches at link “at is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-245 Conclusion Count** | Teaches at link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “teaches at is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-246 Stated Count** | Teaches at link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “teaches at is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-247 Name** | is classmate of links का “name” subject label, उसके बाद “ is classmate of ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-248 Is Classmate of is in** | is classmate of links का “is classmate of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “classmate of is in” है। |
| **DR-249 Is Classmate of Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है, तो is classmate of links “classmate of stated here” माना जाता है। |
| **DR-250 Symmetric is on** | is classmate of links का “symmetric is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-251 Is Classmate of Holds Reversed** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है, “classmate of is in” ध्वज लगा हुआ है, “symmetric is on” ध्वज लगा हुआ है और subject object नहीं है, तो is classmate of links “classmate of holds reversed” माना जाता है। |
| **DR-252 Is Classmate of From is Classmate of Links Reversed Count** | is classmate of links का “is classmate of from is classmate of links reversed count” is classmate of links से संबंधित “is classmate of links” की संख्या है। |
| **DR-253 Is Classmate of Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “classmate of stated here” ध्वज लगा हुआ है या is classmate of from is classmate of links reversed count 0 से अधिक है, तो is classmate of links “classmate of holds” माना जाता है। |
| **DR-254 Is Classmate of is Concluded** | यदि निम्नलिखित सभी सही हैं: “classmate of holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो is classmate of links “classmate of is concluded” माना जाता है। |
| **DR-255 Subject Label** | is classmate of links का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-256 Object Label** | is classmate of links का “object label” लिंक किए गए “object” का “name” है। |
| **DR-257 Is Classmate of is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “classmate of is in” ध्वज लगा हुआ है, तो is classmate of links “classmate of is stated and in” माना जाता है। |
| **DR-258 Conclusion Count** | Is classmate of links का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “classmate of is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-259 Stated Count** | Is classmate of links का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “classmate of is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-260 Name** | makes home with link का “name” subject label, उसके बाद “ makes their home with ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-261 Makes Home With is in** | makes home with link का “makes home with is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-262 Makes Home With Stated Here** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “makes home with is in” ध्वज लगा हुआ है, तो makes home with link “home with stated here” की शर्त पूरी करने वाला माना जाता है। |
| **DR-263 Makes Home With From is Child At Home of Links Count** | makes home with link का “makes home with from is child at home of links count” makes home with link से संबंधित “is child at home of links” की संख्या है। |
| **DR-264 Makes Home With From is Child At Home of Paths Count** | makes home with link का “makes home with from is child at home of paths count” makes home with link से संबंधित “is child at home of paths” की संख्या है। |
| **DR-265 Makes Home With From is Spouse At Home of Links Count** | makes home with link का “makes home with from is spouse at home of links count” makes home with link से संबंधित “is spouse at home of links” की संख्या है। |
| **DR-266 Makes Home With From is Spouse At Home of Paths Count** | makes home with link का “makes home with from is spouse at home of paths count” makes home with link से संबंधित “is spouse at home of paths” की संख्या है। |
| **DR-267 Holds Directly** | यदि निम्नलिखित में से कम से कम एक सही है: “makes home with stated here” ध्वज लगा हुआ है, makes home with from is child at home of links count 0 से अधिक है, makes home with from is child at home of paths count 0 से अधिक है, makes home with from is spouse at home of links count 0 से अधिक है या makes home with from is spouse at home of paths count 0 से अधिक है, तो makes home with link “directly” की शर्त पूरी करने वाला माना जाता है। |
| **DR-268 Makes Home With Reach Count** | makes home with link का “makes home with reach count” makes home with link से संबंधित “vw makes home with links closure where holds directly” की संख्या है। |
| **DR-269 Transitive is on** | makes home with link का “transitive is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-270 Makes Home With Holds** | यदि निम्नलिखित में से कम से कम एक सही है: “holds directly” ध्वज लगा हुआ है या निम्नलिखित सभी सही हैं: “transitive is on” ध्वज लगा हुआ है और makes home with reach count 0 से अधिक है, तो makes home with link “home with holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-271 Makes Home With is Concluded** | यदि निम्नलिखित सभी सही हैं: “makes home with holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो makes home with link “home with is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-272 Subject Label** | makes home with link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-273 Object Label** | makes home with link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-274 Makes Home With is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “makes home with is in” ध्वज लगा हुआ है, तो makes home with link “home with is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-275 Conclusion Count** | Makes home with link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “makes home with is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-276 Stated Count** | Makes home with link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “makes home with is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-277 Name** | plays at link का “name” subject label, उसके बाद “ plays at ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-278 Plays At is in** | plays at link का “plays at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-279 Plays At Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है, तो plays at link “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-280 Plays At is Concluded** | यदि निम्नलिखित सभी सही हैं: “plays at holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो plays at link “at is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-281 Subject Label** | plays at link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-282 Object Label** | plays at link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-283 Plays At is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “plays at is in” ध्वज लगा हुआ है, तो plays at link “at is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-284 Conclusion Count** | Plays at link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “plays at is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-285 Stated Count** | Plays at link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “plays at is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-286 Name** | teaches link का “name” subject label, उसके बाद “ teaches ”, उसके बाद object label के रूप में गणना किया जाता है। |
| **DR-287 Teaches is in** | teaches link का “teaches is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-288 Teaches Holds** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है, तो teaches link “holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-289 Teaches is Concluded** | यदि निम्नलिखित सभी सही हैं: “teaches holds” ध्वज लगा हुआ है और “stated” ध्वज लगा हुआ नहीं है, तो teaches link “is concluded” की शर्त पूरी करने वाला माना जाता है। |
| **DR-290 Subject Label** | teaches link का “subject label” लिंक किए गए “subject” का “name” है। |
| **DR-291 Object Label** | teaches link का “object label” लिंक किए गए “object” का “name” है। |
| **DR-292 Teaches is Stated and in** | यदि निम्नलिखित सभी सही हैं: “stated” ध्वज लगा हुआ है और “teaches is in” ध्वज लगा हुआ है, तो teaches link “is stated and in” की शर्त पूरी करने वाला माना जाता है। |
| **DR-293 Conclusion Count** | Teaches link का “conclusion count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “teaches is concluded” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-294 Stated Count** | Teaches link का “stated count” निम्नलिखित प्राथमिकता के अनुसार निर्धारित होता है:<br>1. 1, यदि “teaches is stated and in” ध्वज लगा हुआ है;<br>2. अन्य सभी स्थितियों में, 0। |
| **DR-295 World Now** | reasoning का “world now” clock instant के clock set at से वर्तमान तारीख और समय तक सेकंडों की संख्या गुणा clock speed, 0 दशमलव स्थानों तक पूर्णांकित सेकंडों बाद, यदि निम्नलिखित सभी सही हैं: “clock is running” ध्वज लगा हुआ है और clock set at में कोई मान है; अन्य सभी स्थितियों में clock instant, यदि clock instant में कोई मान है; अन्य सभी स्थितियों में कोई मान नहीं के रूप में गणना किया जाता है। ⚠︎ यांत्रिक <!-- rulespeak:reword --> |
| **DR-296 Attends Links Conclusion Count** | reasoning का “attends links conclusion count” reasoning से संबंधित “attends links” पर कुल “conclusion count” है। |
| **DR-297 Attends Links Stated Count** | reasoning का “attends links stated count” reasoning से संबंधित “attends links” पर कुल “stated count” है। |
| **DR-298 Has Home Links Conclusion Count** | reasoning का “has home links conclusion count” reasoning से संबंधित “has home links” पर कुल “conclusion count” है। |
| **DR-299 Has Home Links Stated Count** | reasoning का “has home links stated count” reasoning से संबंधित “has home links” पर कुल “stated count” है। |
| **DR-300 Individuals Conclusion Count** | reasoning का “individuals conclusion count” reasoning से संबंधित “individuals” पर कुल “conclusion count” है। |
| **DR-301 Individuals Contradiction Count** | reasoning का “individuals contradiction count” reasoning से संबंधित “individuals” पर कुल “contradiction count” है। |
| **DR-302 Individuals Stated Count** | reasoning का “individuals stated count” reasoning से संबंधित “individuals” पर कुल “stated count” है। |
| **DR-303 Is Ancestor of Links Conclusion Count** | reasoning का “is ancestor of links conclusion count” reasoning से संबंधित “is ancestor of links” पर कुल “conclusion count” है। |
| **DR-304 Is Ancestor of Links Stated Count** | reasoning का “is ancestor of links stated count” reasoning से संबंधित “is ancestor of links” पर कुल “stated count” है। |
| **DR-305 Is Child At Home of Links Conclusion Count** | reasoning का “is child at home of links conclusion count” reasoning से संबंधित “is child at home of links” पर कुल “conclusion count” है। |
| **DR-306 Is Child At Home of Links Stated Count** | reasoning का “is child at home of links stated count” reasoning से संबंधित “is child at home of links” पर कुल “stated count” है। |
| **DR-307 Is Classmate of Links Conclusion Count** | reasoning का “is classmate of links conclusion count” reasoning से संबंधित “is classmate of links” पर कुल “conclusion count” है। |
| **DR-308 Is Classmate of Links Stated Count** | reasoning का “is classmate of links stated count” reasoning से संबंधित “is classmate of links” पर कुल “stated count” है। |
| **DR-309 Is Friend of Links Conclusion Count** | reasoning का “is friend of links conclusion count” reasoning से संबंधित “is friend of links” पर कुल “conclusion count” है। |
| **DR-310 Is Friend of Links Stated Count** | reasoning का “is friend of links stated count” reasoning से संबंधित “is friend of links” पर कुल “stated count” है। |
| **DR-311 Is Grandparent of Links Conclusion Count** | reasoning का “is grandparent of links conclusion count” reasoning से संबंधित “is grandparent of links” पर कुल “conclusion count” है। |
| **DR-312 Is Grandparent of Links Stated Count** | reasoning का “is grandparent of links stated count” reasoning से संबंधित “is grandparent of links” पर कुल “stated count” है। |
| **DR-313 Is Parent of Links Conclusion Count** | reasoning का “is parent of links conclusion count” reasoning से संबंधित “is parent of links” पर कुल “conclusion count” है। |
| **DR-314 Is Parent of Links Contradiction Count** | reasoning का “is parent of links contradiction count” reasoning से संबंधित “is parent of links” पर कुल “contradiction count” है। |
| **DR-315 Is Parent of Links Stated Count** | reasoning का “is parent of links stated count” reasoning से संबंधित “is parent of links” पर कुल “stated count” है। |
| **DR-316 Is Sibling of Links Conclusion Count** | reasoning का “is sibling of links conclusion count” reasoning से संबंधित “is sibling of links” पर कुल “conclusion count” है। |
| **DR-317 Is Sibling of Links Stated Count** | reasoning का “is sibling of links stated count” reasoning से संबंधित “is sibling of links” पर कुल “stated count” है। |
| **DR-318 Is Spouse At Home of Links Conclusion Count** | reasoning का “is spouse at home of links conclusion count” reasoning से संबंधित “is spouse at home of links” पर कुल “conclusion count” है। |
| **DR-319 Is Spouse At Home of Links Stated Count** | reasoning का “is spouse at home of links stated count” reasoning से संबंधित “is spouse at home of links” पर कुल “stated count” है। |
| **DR-320 Is Spouse of Links Conclusion Count** | reasoning का “is spouse of links conclusion count” reasoning से संबंधित “is spouse of links” पर कुल “conclusion count” है। |
| **DR-321 Is Spouse of Links Stated Count** | reasoning का “is spouse of links stated count” reasoning से संबंधित “is spouse of links” पर कुल “stated count” है। |
| **DR-322 Lives At Links Conclusion Count** | reasoning का “lives at links conclusion count” reasoning से संबंधित “lives at links” पर कुल “conclusion count” है। |
| **DR-323 Lives At Links Stated Count** | reasoning का “lives at links stated count” reasoning से संबंधित “lives at links” पर कुल “stated count” है। |
| **DR-324 Makes Home With Links Conclusion Count** | reasoning का “makes home with links conclusion count” reasoning से संबंधित “makes home with links” पर कुल “conclusion count” है। |
| **DR-325 Makes Home With Links Stated Count** | reasoning का “makes home with links stated count” reasoning से संबंधित “makes home with links” पर कुल “stated count” है। |
| **DR-326 Plays At Links Conclusion Count** | reasoning का “plays at links conclusion count” reasoning से संबंधित “plays at links” पर कुल “conclusion count” है। |
| **DR-327 Plays At Links Stated Count** | reasoning का “plays at links stated count” reasoning से संबंधित “plays at links” पर कुल “stated count” है। |
| **DR-328 Teaches At Links Conclusion Count** | reasoning का “teaches at links conclusion count” reasoning से संबंधित “teaches at links” पर कुल “conclusion count” है। |
| **DR-329 Teaches At Links Stated Count** | reasoning का “teaches at links stated count” reasoning से संबंधित “teaches at links” पर कुल “stated count” है। |
| **DR-330 Teaches Links Conclusion Count** | reasoning का “teaches links conclusion count” reasoning से संबंधित “teaches links” पर कुल “conclusion count” है। |
| **DR-331 Teaches Links Stated Count** | reasoning का “teaches links stated count” reasoning से संबंधित “teaches links” पर कुल “stated count” है। |
| **DR-332 Bandstand Member Count** | reasoning का “bandstand member count” reasoning के उन “individuals” की संख्या, जो “bandstand” हैं है। |
| **DR-333 Big School Member Count** | reasoning का “big school member count” reasoning के उन “individuals” की संख्या, जो “big school” हैं है। |
| **DR-334 Big School Student Member Count** | reasoning का “big school student member count” reasoning के उन “individuals” की संख्या, जो “big school student” हैं है। |
| **DR-335 Building Member Count** | reasoning का “building member count” reasoning के उन “individuals” की संख्या, जो “building” हैं है। |
| **DR-336 Child At Home Member Count** | reasoning का “child at home member count” reasoning के उन “individuals” की संख्या, जो “child at home” हैं है। |
| **DR-337 Empty Building Member Count** | reasoning का “empty building member count” reasoning के उन “individuals” की संख्या, जो “empty building” हैं है। |
| **DR-338 Has No Home Stated Member Count** | reasoning का “has no home stated member count” reasoning के उन “individuals” की संख्या, जो “has no home stated” हैं है। |
| **DR-339 House Member Count** | reasoning का “house member count” reasoning के उन “individuals” की संख्या, जो “house” हैं है। |
| **DR-340 Juggles Member Count** | reasoning का “juggles member count” reasoning के उन “individuals” की संख्या, जो “juggles” हैं है। |
| **DR-341 Not a Parent Member Count** | reasoning का “not a parent member count” reasoning के उन “individuals” की संख्या, जो “not a parent” हैं है। |
| **DR-342 Person Member Count** | reasoning का “person member count” reasoning के उन “individuals” की संख्या, जो “person” हैं है। |
| **DR-343 School Member Count** | reasoning का “school member count” reasoning के उन “individuals” की संख्या, जो “school” हैं है। |
| **DR-344 Student Member Count** | reasoning का “student member count” reasoning के उन “individuals” की संख्या, जो “student” हैं है। |
| **DR-345 Teacher Member Count** | reasoning का “teacher member count” reasoning के उन “individuals” की संख्या, जो “teacher” हैं है। |
| **DR-346 Count of Stated Facts** | reasoning का “count of stated facts” attends links stated count जोड़ has home links stated count जोड़ individuals stated count जोड़ is ancestor of links stated count जोड़ is child at home of links stated count जोड़ is classmate of links stated count जोड़ is friend of links stated count जोड़ is grandparent of links stated count जोड़ is parent of links stated count जोड़ is sibling of links stated count जोड़ is spouse at home of links stated count जोड़ is spouse of links stated count जोड़ lives at links stated count जोड़ makes home with links stated count जोड़ plays at links stated count जोड़ teaches at links stated count जोड़ teaches links stated count के रूप में गणना किया जाता है। |
| **DR-347 Count of Conclusions** | reasoning का “count of conclusions” attends links conclusion count जोड़ has home links conclusion count जोड़ individuals conclusion count जोड़ is ancestor of links conclusion count जोड़ is child at home of links conclusion count जोड़ is classmate of links conclusion count जोड़ is friend of links conclusion count जोड़ is grandparent of links conclusion count जोड़ is parent of links conclusion count जोड़ is sibling of links conclusion count जोड़ is spouse at home of links conclusion count जोड़ is spouse of links conclusion count जोड़ lives at links conclusion count जोड़ makes home with links conclusion count जोड़ plays at links conclusion count जोड़ teaches at links conclusion count जोड़ teaches links conclusion count के रूप में गणना किया जाता है। |
| **DR-348 Count of Contradictions** | reasoning का “count of contradictions” individuals contradiction count जोड़ is parent of links contradiction count के रूप में गणना किया जाता है। |
| **DR-349 Count of Violations** | reasoning का “count of violations” 0 के रूप में गणना किया जाता है। |
| **DR-350 Is Consistent** | यदि निम्नलिखित सभी सही हैं: count of contradictions 0 है और count of violations 0 है, तो reasoning “consistent” माना जाता है। |
| **DR-351 Name** | is spouse at home of paths का “name” path start label, उसके बाद “ is a spouse at home of ”, उसके बाद path end label के रूप में गणना किया जाता है। |
| **DR-352 Path Start** | is spouse at home of paths का “path start” लिंक किए गए “upper” का “subject” है। |
| **DR-353 Path End** | is spouse at home of paths का “path end” लिंक किए गए “upper” का “object” है। |
| **DR-354 Upper Holds** | is spouse at home of paths का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “spouse of holds” है। |
| **DR-355 Meets** | यदि path start path end नहीं है, तो is spouse at home of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-356 Chain is on** | is spouse at home of paths का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-357 Start is Has No Home Stated** | is spouse at home of paths का “start is has no home stated” तब सत्य होता है, जब लिंक किए गए “path start” का “has no home stated” है। |
| **DR-358 Holds** | यदि निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “start is has no home stated” ध्वज लगा हुआ है, तो is spouse at home of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-359 Is Spouse At Home of is in** | is spouse at home of paths का “is spouse at home of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “spouse at home of is in” है। |
| **DR-360 Is Spouse At Home of Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “spouse at home of is in” ध्वज लगा हुआ है, तो is spouse at home of paths “spouse at home of holds” माना जाता है। |
| **DR-361 Makes Home With is in** | is spouse at home of paths का “makes home with is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-362 Subproperty is on** | is spouse at home of paths का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-363 Makes Home With Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है, “spouse at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और path start path end नहीं है, तो is spouse at home of paths “home with holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-364 Path Start Label** | is spouse at home of paths का “path start label” लिंक किए गए “upper” का “subject label” है। |
| **DR-365 Path End Label** | is spouse at home of paths का “path end label” लिंक किए गए “upper” का “object label” है। |
| **DR-366 Name** | is grandparent of paths का “name” path start label, उसके बाद “ is grandparent of ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। |
| **DR-367 Path Start** | is grandparent of paths का “path start” लिंक किए गए “upper” का “subject” है। |
| **DR-368 Middle** | is grandparent of paths का “middle” लिंक किए गए “upper” का “object” है। |
| **DR-369 Lower Start** | is grandparent of paths का “lower start” लिंक किए गए “lower” का “subject” है। |
| **DR-370 Path End** | is grandparent of paths का “path end” लिंक किए गए “lower” का “object” है। |
| **DR-371 Upper Holds** | is grandparent of paths का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “parent of holds” है। |
| **DR-372 Lower Holds** | is grandparent of paths का “lower holds” तब सत्य होता है, जब लिंक किए गए “lower” का “parent of holds” है। |
| **DR-373 Meets** | यदि निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है, तो is grandparent of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-374 Chain is on** | is grandparent of paths का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-375 Holds** | यदि निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है, तो is grandparent of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-376 Is Grandparent of is in** | is grandparent of paths का “is grandparent of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “grandparent of is in” है। |
| **DR-377 Is Grandparent of Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “grandparent of is in” ध्वज लगा हुआ है, तो is grandparent of paths “grandparent of holds” माना जाता है। |
| **DR-378 Path Start Label** | is grandparent of paths का “path start label” लिंक किए गए “upper” का “subject label” है। |
| **DR-379 Middle Label** | is grandparent of paths का “middle label” लिंक किए गए “upper” का “object label” है। |
| **DR-380 Path End Label** | is grandparent of paths का “path end label” लिंक किए गए “lower” का “object label” है। |
| **DR-381 Name** | is child at home of paths का “name” path start label, उसके बाद “ is a child at home of ”, उसके बाद path end label के रूप में गणना किया जाता है। |
| **DR-382 Path Start** | is child at home of paths का “path start” लिंक किए गए “upper” का “object” है। |
| **DR-383 Path End** | is child at home of paths का “path end” लिंक किए गए “upper” का “subject” है। |
| **DR-384 Upper Holds** | is child at home of paths का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “child of holds reversed” है। |
| **DR-385 Meets** | यदि path start path end नहीं है, तो is child at home of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-386 Chain is on** | is child at home of paths का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-387 Start is Child At Home** | is child at home of paths का “start is child at home” तब सत्य होता है, जब लिंक किए गए “path start” का “child at home” है। |
| **DR-388 Holds** | यदि निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “start is child at home” ध्वज लगा हुआ है, तो is child at home of paths “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-389 Is Child At Home of is in** | is child at home of paths का “is child at home of is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “child at home of is in” है। |
| **DR-390 Is Child At Home of Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “child at home of is in” ध्वज लगा हुआ है, तो is child at home of paths “child at home of holds” माना जाता है। |
| **DR-391 Makes Home With is in** | is child at home of paths का “makes home with is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-392 Subproperty is on** | is child at home of paths का “subproperty is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-393 Makes Home With Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है, “child at home of is in” ध्वज लगा हुआ है, “makes home with is in” ध्वज लगा हुआ है, “subproperty is on” ध्वज लगा हुआ है और path start path end नहीं है, तो is child at home of paths “home with holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-394 Path Start Label** | is child at home of paths का “path start label” लिंक किए गए “upper” का “object label” है। |
| **DR-395 Path End Label** | is child at home of paths का “path end label” लिंक किए गए “upper” का “subject label” है। |
| **DR-396 Name** | lives at path का “name” path start label, उसके बाद “ lives at ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। |
| **DR-397 Path Start** | lives at path का “path start” लिंक किए गए “upper” का “subject” है। |
| **DR-398 Middle** | lives at path का “middle” लिंक किए गए “upper” का “object” है। |
| **DR-399 Lower Start** | lives at path का “lower start” लिंक किए गए “lower” का “subject” है। |
| **DR-400 Path End** | lives at path का “path end” लिंक किए गए “lower” का “object” है। |
| **DR-401 Upper Holds** | lives at path का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “makes home with holds” है। |
| **DR-402 Lower Holds** | lives at path का “lower holds” तब सत्य होता है, जब लिंक किए गए “lower” का “home holds” रखता है। |
| **DR-403 Meets** | यदि निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है, तो lives at path “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-404 Chain is on** | lives at path का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-405 Holds** | यदि निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है, तो lives at path “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-406 Lives At is in** | lives at path का “lives at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-407 Lives At Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “lives at is in” ध्वज लगा हुआ है, तो lives at path “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-408 Path Start Label** | lives at path का “path start label” लिंक किए गए “upper” का “subject label” है। |
| **DR-409 Middle Label** | lives at path का “middle label” लिंक किए गए “upper” का “object label” है। |
| **DR-410 Path End Label** | lives at path का “path end label” लिंक किए गए “lower” का “object label” है। |
| **DR-411 Name** | teaches at path का “name” path start label, उसके बाद “ teaches at ”, उसके बाद path end label, उसके बाद “ through ”, उसके बाद middle label के रूप में गणना किया जाता है। |
| **DR-412 Path Start** | teaches at path का “path start” लिंक किए गए “upper” का “subject” है। |
| **DR-413 Middle** | teaches at path का “middle” लिंक किए गए “upper” का “object” है। |
| **DR-414 Lower Start** | teaches at path का “lower start” लिंक किए गए “lower” का “subject” है। |
| **DR-415 Path End** | teaches at path का “path end” लिंक किए गए “lower” का “object” है। |
| **DR-416 Upper Holds** | teaches at path का “upper holds” तब सत्य होता है, जब लिंक किए गए “upper” का “teaches holds” है। |
| **DR-417 Lower Holds** | teaches at path का “lower holds” तब सत्य होता है, जब लिंक किए गए “lower” का “attends holds” है। |
| **DR-418 Meets** | यदि निम्नलिखित सभी सही हैं: middle lower start है और path start path end नहीं है, तो teaches at path “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-419 Chain is on** | teaches at path का “chain is on” तब सत्य होता है, जब लिंक किए गए “reasoning” का “on” है। |
| **DR-420 Holds** | यदि निम्नलिखित सभी सही हैं: “meets” ध्वज लगा हुआ है, “chain is on” ध्वज लगा हुआ है, “upper holds” ध्वज लगा हुआ है और “lower holds” ध्वज लगा हुआ है, तो teaches at path “” की शर्त पूरी करने वाला माना जाता है। |
| **DR-421 Teaches At is in** | teaches at path का “teaches at is in” तब सत्य होता है, जब लिंक किए गए “reasoning” का “in” है। |
| **DR-422 Teaches At Holds** | यदि निम्नलिखित सभी सही हैं: “holds” ध्वज लगा हुआ है और “teaches at is in” ध्वज लगा हुआ है, तो teaches at path “at holds” की शर्त पूरी करने वाला माना जाता है। |
| **DR-423 Path Start Label** | teaches at path का “path start label” लिंक किए गए “upper” का “subject label” है। |
| **DR-424 Middle Label** | teaches at path का “middle label” लिंक किए गए “upper” का “object label” है। |
| **DR-425 Path End Label** | teaches at path का “path end label” लिंक किए गए “lower” का “object label” है। |

## 5 स्कीमा तक अनुरेखणीयता

_व्यंजक स्तंभ दस्तावेज़ीकरण संकेतन में नियम की परिभाषा है —
वही तर्क जो नियम-पुस्तिका रखती है, व्यावसायिक पाठक के लिए लिखा हुआ।_

| स्कीमा तत्व | प्रकार | व्यंजक |
|----------------|------|------------|
| **Individuals.Name** | सूत्र | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | सूत्र | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | समुच्चय | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | संदर्भ-मान | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | सूत्र | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | सूत्र | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | समुच्चय | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | सूत्र | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | सूत्र | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | संदर्भ-मान | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | समुच्चय | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | सूत्र | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | समुच्चय | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | सूत्र | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | सूत्र | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | सूत्र | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.ChildAtHomeClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.ChildAtHomeClassIsIn via Reasoning)` |
| **Individuals.IsChildAtHomeItself** | सूत्र | `If(And(ChildAtHomeClassIsIn, IsStatedChildAtHome), True())` |
| **Individuals.IsHasNoHomeStatedBySubclass** | सूत्र | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.HasNoHomeStatedClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.HasNoHomeStatedClassIsIn via Reasoning)` |
| **Individuals.IsHasNoHomeStatedItself** | सूत्र | `If(And(HasNoHomeStatedClassIsIn, Or(IsStatedHasNoHomeStated, IsHasNoHomeStatedBySubclass)), True())` |
| **Individuals.HasHomeAsSubjectCount** | समुच्चय | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsAncestorOfAsSubjectCount** | समुच्चय | `Count(IsAncestorOfLinks via Subject)` |
| **Individuals.IsFriendOfAsSubjectCount** | समुच्चय | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | समुच्चय | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | समुच्चय | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | समुच्चय | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsAncestorOfAsObjectCount** | समुच्चय | `Count(IsAncestorOfLinks via Object)` |
| **Individuals.IsFriendOfAsObjectCount** | समुच्चय | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | समुच्चय | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | सूत्र | `And(DomainRangeIsOn, Or(HasHomeAsSubjectCount > 0, IsAncestorOfAsSubjectCount > 0, IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsAncestorOfAsObjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsNotAParentBySubclass** | सूत्र | `And(SubclassIsOn, IsChildAtHomeItself)` |
| **Individuals.NotAParentClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.NotAParentClassIsIn via Reasoning)` |
| **Individuals.IsNotAParentItself** | सूत्र | `If(And(NotAParentClassIsIn, IsNotAParentBySubclass), True())` |
| **Individuals.IsPersonBySubclass** | सूत्र | `And(SubclassIsOn, Or(IsHasNoHomeStatedItself, IsNotAParentItself, IsStudent))` |
| **Individuals.PersonClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | सूत्र | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.HasNoHomeStatedCount** | समुच्चय | `Count(HasHomeLinks via Subject)` |
| **Individuals.IsHasNoHomeStatedByDefinition** | सूत्र | `And(IsPerson, HasNoHomeStatedCount = 0)` |
| **Individuals.IsHasNoHomeStated** | सूत्र | `If(And(HasNoHomeStatedClassIsIn, Or(IsHasNoHomeStatedItself, IsHasNoHomeStatedByDefinition)), True())` |
| **Individuals.NotAParentCount** | समुच्चय | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsNotAParentByDefinition** | सूत्र | `And(IsPerson, NotAParentCount = 0)` |
| **Individuals.IsNotAParent** | सूत्र | `If(And(NotAParentClassIsIn, Or(IsNotAParentItself, IsNotAParentByDefinition)), True())` |
| **Individuals.IsChildAtHomeByDefinition** | सूत्र | `And(IsHasNoHomeStated, IsNotAParent)` |
| **Individuals.IsChildAtHome** | सूत्र | `If(And(ChildAtHomeClassIsIn, Or(IsChildAtHomeItself, IsChildAtHomeByDefinition)), True())` |
| **Individuals.EmptyBuildingCount** | समुच्चय | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | सूत्र | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.HasHomeAsObjectCount** | समुच्चय | `Count(HasHomeLinks via Object)` |
| **Individuals.LivesAtAsObjectCount** | समुच्चय | `Count(LivesAtLinks via Object)` |
| **Individuals.IsHouseByDomain** | सूत्र | `And(DomainRangeIsOn, Or(HasHomeAsObjectCount > 0, LivesAtAsObjectCount > 0, HouseNumber <> "", OnStreet <> ""))` |
| **Individuals.HouseClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.HouseClassIsIn via Reasoning)` |
| **Individuals.IsHouse** | सूत्र | `If(And(HouseClassIsIn, Or(IsStatedHouse, IsHouseByDomain)), True())` |
| **Individuals.JugglesClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.JugglesClassIsIn via Reasoning)` |
| **Individuals.IsJuggles** | सूत्र | `If(And(JugglesClassIsIn, And(Concat(IsJuggler, "") <> "", IsJuggler = True())), True())` |
| **Individuals.TeacherClassIsIn** | संदर्भ-मान | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | सूत्र | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | सूत्र | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | सूत्र | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsChildAtHomeConcluded** | सूत्र | `If(And(IsChildAtHome, Not(IsStatedChildAtHome)), True())` |
| **Individuals.IsHasNoHomeStatedConcluded** | सूत्र | `If(And(IsHasNoHomeStated, Not(IsStatedHasNoHomeStated)), True())` |
| **Individuals.IsHouseConcluded** | सूत्र | `If(And(IsHouse, Not(IsStatedHouse)), True())` |
| **Individuals.IsPersonConcluded** | सूत्र | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | सूत्र | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | सूत्र | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | सूत्र | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.DisjointIsOn** | संदर्भ-मान | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **Individuals.IsHouseAndPerson** | सूत्र | `If(And(DisjointIsOn, IsHouse, IsPerson), True())` |
| **Individuals.IsStatedBandstandAndIn** | सूत्र | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | सूत्र | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedChildAtHomeAndIn** | सूत्र | `And(IsStatedChildAtHome, ChildAtHomeClassIsIn)` |
| **Individuals.IsStatedHasNoHomeStatedAndIn** | सूत्र | `And(IsStatedHasNoHomeStated, HasNoHomeStatedClassIsIn)` |
| **Individuals.IsStatedHouseAndIn** | सूत्र | `And(IsStatedHouse, HouseClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | सूत्र | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | सूत्र | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | सूत्र | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | सूत्र | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | सूत्र | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsChildAtHomeConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsHasNoHomeStatedConcluded, 1, 0) + If(IsHouseConcluded, 1, 0) + If(IsJuggles, 1, 0) + If(IsNotAParent, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.ContradictionCount** | सूत्र | `If(IsHouseAndPerson, 1, 0)` |
| **Individuals.StatedCount** | सूत्र | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedChildAtHomeAndIn, 1, 0) + If(IsStatedHasNoHomeStatedAndIn, 1, 0) + If(IsStatedHouseAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(HouseNumber <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0) + If(OnStreet <> "", 1, 0)` |
| **IsParentOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | संदर्भ-मान | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | सूत्र | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | सूत्र | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | सूत्र | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | सूत्र | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | सूत्र | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | समुच्चय | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | संदर्भ-मान | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | सूत्र | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | सूत्र | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | सूत्र | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | सूत्र | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | सूत्र | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | सूत्र | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | सूत्र | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | सूत्र | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | समुच्चय | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | सूत्र | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | सूत्र | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | सूत्र | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | सूत्र | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | सूत्र | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **HasHomeLinks.Name** | सूत्र | `Concat(SubjectLabel, " has home ", ObjectLabel)` |
| **HasHomeLinks.HasHomeIsIn** | संदर्भ-मान | `Lookup(Reasoning.HasHomeIsIn via Reasoning)` |
| **HasHomeLinks.HasHomeHolds** | सूत्र | `If(And(IsStated, HasHomeIsIn), True())` |
| **HasHomeLinks.LivesAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **HasHomeLinks.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **HasHomeLinks.LivesAtHolds** | सूत्र | `If(And(IsStated, HasHomeIsIn, LivesAtIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **HasHomeLinks.HasHomeIsConcluded** | सूत्र | `If(And(HasHomeHolds, Not(IsStated)), True())` |
| **HasHomeLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **HasHomeLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **HasHomeLinks.HasHomeIsStatedAndIn** | सूत्र | `And(IsStated, HasHomeIsIn)` |
| **HasHomeLinks.ConclusionCount** | सूत्र | `If(HasHomeIsConcluded, 1, 0)` |
| **HasHomeLinks.StatedCount** | सूत्र | `If(HasHomeIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | सूत्र | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | सूत्र | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | समुच्चय | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | सूत्र | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | सूत्र | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | सूत्र | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | सूत्र | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | सूत्र | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | सूत्र | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | संदर्भ-मान | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | सूत्र | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | संदर्भ-मान | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | संदर्भ-मान | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | सूत्र | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | सूत्र | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | सूत्र | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | सूत्र | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | सूत्र | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | समुच्चय | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | सूत्र | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | समुच्चय | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | संदर्भ-मान | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | सूत्र | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | सूत्र | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | सूत्र | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | सूत्र | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | सूत्र | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsChildAtHomeOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is a child at home of ", ObjectLabel)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfStatedHere** | सूत्र | `If(And(IsStated, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfFromIsChildAtHomeOfPathsCount** | समुच्चय | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfHolds** | सूत्र | `If(Or(IsChildAtHomeOfStatedHere, IsChildAtHomeOfFromIsChildAtHomeOfPathsCount > 0), True())` |
| **IsChildAtHomeOfLinks.MakesHomeWithIsIn** | संदर्भ-मान | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfLinks.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfLinks.MakesHomeWithHolds** | सूत्र | `If(And(IsStated, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsConcluded** | सूत्र | `If(And(IsChildAtHomeOfHolds, Not(IsStated)), True())` |
| **IsChildAtHomeOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsChildAtHomeOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsChildAtHomeOfLinks.IsChildAtHomeOfIsStatedAndIn** | सूत्र | `And(IsStated, IsChildAtHomeOfIsIn)` |
| **IsChildAtHomeOfLinks.ConclusionCount** | सूत्र | `If(IsChildAtHomeOfIsConcluded, 1, 0)` |
| **IsChildAtHomeOfLinks.StatedCount** | सूत्र | `If(IsChildAtHomeOfIsStatedAndIn, 1, 0)` |
| **IsSpouseAtHomeOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is a spouse at home of ", ObjectLabel)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfStatedHere** | सूत्र | `If(And(IsStated, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount** | समुच्चय | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfHolds** | सूत्र | `If(Or(IsSpouseAtHomeOfStatedHere, IsSpouseAtHomeOfFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithIsIn** | संदर्भ-मान | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfLinks.MakesHomeWithHolds** | सूत्र | `If(And(IsStated, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, Subject <> Object), True())` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsConcluded** | सूत्र | `If(And(IsSpouseAtHomeOfHolds, Not(IsStated)), True())` |
| **IsSpouseAtHomeOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseAtHomeOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsSpouseAtHomeOfLinks.IsSpouseAtHomeOfIsStatedAndIn** | सूत्र | `And(IsStated, IsSpouseAtHomeOfIsIn)` |
| **IsSpouseAtHomeOfLinks.ConclusionCount** | सूत्र | `If(IsSpouseAtHomeOfIsConcluded, 1, 0)` |
| **IsSpouseAtHomeOfLinks.StatedCount** | सूत्र | `If(IsSpouseAtHomeOfIsStatedAndIn, 1, 0)` |
| **LivesAtLinks.Name** | सूत्र | `Concat(SubjectLabel, " lives at ", ObjectLabel)` |
| **LivesAtLinks.LivesAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtLinks.LivesAtStatedHere** | सूत्र | `If(And(IsStated, LivesAtIsIn), True())` |
| **LivesAtLinks.LivesAtFromHasHomeLinksCount** | समुच्चय | `Count(HasHomeLinks via Subject)` |
| **LivesAtLinks.LivesAtFromLivesAtPathsCount** | समुच्चय | `Count(LivesAtPaths via PathStart)` |
| **LivesAtLinks.LivesAtHolds** | सूत्र | `If(Or(LivesAtStatedHere, LivesAtFromHasHomeLinksCount > 0, LivesAtFromLivesAtPathsCount > 0), True())` |
| **LivesAtLinks.LivesAtIsConcluded** | सूत्र | `If(And(LivesAtHolds, Not(IsStated)), True())` |
| **LivesAtLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **LivesAtLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **LivesAtLinks.LivesAtIsStatedAndIn** | सूत्र | `And(IsStated, LivesAtIsIn)` |
| **LivesAtLinks.ConclusionCount** | सूत्र | `If(LivesAtIsConcluded, 1, 0)` |
| **LivesAtLinks.StatedCount** | सूत्र | `If(LivesAtIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | सूत्र | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | समुच्चय | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | सूत्र | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | सूत्र | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | सूत्र | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | सूत्र | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | सूत्र | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | सूत्र | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | सूत्र | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | समुच्चय | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | सूत्र | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | सूत्र | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | सूत्र | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | सूत्र | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | सूत्र | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **TeachesAtLinks.Name** | सूत्र | `Concat(SubjectLabel, " teaches at ", ObjectLabel)` |
| **TeachesAtLinks.TeachesAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtLinks.TeachesAtStatedHere** | सूत्र | `If(And(IsStated, TeachesAtIsIn), True())` |
| **TeachesAtLinks.TeachesAtFromTeachesAtPathsCount** | समुच्चय | `Count(TeachesAtPaths via PathStart)` |
| **TeachesAtLinks.TeachesAtHolds** | सूत्र | `If(Or(TeachesAtStatedHere, TeachesAtFromTeachesAtPathsCount > 0), True())` |
| **TeachesAtLinks.TeachesAtIsConcluded** | सूत्र | `If(And(TeachesAtHolds, Not(IsStated)), True())` |
| **TeachesAtLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **TeachesAtLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **TeachesAtLinks.TeachesAtIsStatedAndIn** | सूत्र | `And(IsStated, TeachesAtIsIn)` |
| **TeachesAtLinks.ConclusionCount** | सूत्र | `If(TeachesAtIsConcluded, 1, 0)` |
| **TeachesAtLinks.StatedCount** | सूत्र | `If(TeachesAtIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | सूत्र | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | सूत्र | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | संदर्भ-मान | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | सूत्र | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | समुच्चय | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | सूत्र | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | सूत्र | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | सूत्र | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | सूत्र | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | सूत्र | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **MakesHomeWithLinks.Name** | सूत्र | `Concat(SubjectLabel, " makes their home with ", ObjectLabel)` |
| **MakesHomeWithLinks.MakesHomeWithIsIn** | संदर्भ-मान | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithStatedHere** | सूत्र | `If(And(IsStated, MakesHomeWithIsIn), True())` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfLinksCount** | समुच्चय | `Count(IsChildAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsChildAtHomeOfPathsCount** | समुच्चय | `Count(IsChildAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfLinksCount** | समुच्चय | `Count(IsSpouseAtHomeOfLinks via Subject)` |
| **MakesHomeWithLinks.MakesHomeWithFromIsSpouseAtHomeOfPathsCount** | समुच्चय | `Count(IsSpouseAtHomeOfPaths via PathStart)` |
| **MakesHomeWithLinks.HoldsDirectly** | सूत्र | `If(Or(MakesHomeWithStatedHere, MakesHomeWithFromIsChildAtHomeOfLinksCount > 0, MakesHomeWithFromIsChildAtHomeOfPathsCount > 0, MakesHomeWithFromIsSpouseAtHomeOfLinksCount > 0, MakesHomeWithFromIsSpouseAtHomeOfPathsCount > 0), True())` |
| **MakesHomeWithLinks.MakesHomeWithReachCount** | समुच्चय | `Count(vw_makes_home_with_links_closure_where_holds_directly via FromId)` |
| **MakesHomeWithLinks.TransitiveIsOn** | संदर्भ-मान | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **MakesHomeWithLinks.MakesHomeWithHolds** | सूत्र | `If(Or(HoldsDirectly, And(TransitiveIsOn, MakesHomeWithReachCount > 0)), True())` |
| **MakesHomeWithLinks.MakesHomeWithIsConcluded** | सूत्र | `If(And(MakesHomeWithHolds, Not(IsStated)), True())` |
| **MakesHomeWithLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **MakesHomeWithLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **MakesHomeWithLinks.MakesHomeWithIsStatedAndIn** | सूत्र | `And(IsStated, MakesHomeWithIsIn)` |
| **MakesHomeWithLinks.ConclusionCount** | सूत्र | `If(MakesHomeWithIsConcluded, 1, 0)` |
| **MakesHomeWithLinks.StatedCount** | सूत्र | `If(MakesHomeWithIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | सूत्र | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | सूत्र | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | सूत्र | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | सूत्र | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | सूत्र | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | सूत्र | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | सूत्र | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | संदर्भ-मान | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | सूत्र | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | सूत्र | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | संदर्भ-मान | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | सूत्र | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | सूत्र | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | सूत्र | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | सूत्र | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | समुच्चय | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | समुच्चय | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.HasHomeLinksConclusionCount** | समुच्चय | `Sum(HasHomeLinks.ConclusionCount via Reasoning)` |
| **Reasoning.HasHomeLinksStatedCount** | समुच्चय | `Sum(HasHomeLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | समुच्चय | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsContradictionCount** | समुच्चय | `Sum(Individuals.ContradictionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | समुच्चय | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | समुच्चय | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | समुच्चय | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksConclusionCount** | समुच्चय | `Sum(IsChildAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsChildAtHomeOfLinksStatedCount** | समुच्चय | `Sum(IsChildAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | समुच्चय | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | समुच्चय | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | समुच्चय | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | समुच्चय | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | समुच्चय | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | समुच्चय | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | समुच्चय | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | समुच्चय | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | समुच्चय | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | समुच्चय | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | समुच्चय | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksConclusionCount** | समुच्चय | `Sum(IsSpouseAtHomeOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseAtHomeOfLinksStatedCount** | समुच्चय | `Sum(IsSpouseAtHomeOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | समुच्चय | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | समुच्चय | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.LivesAtLinksConclusionCount** | समुच्चय | `Sum(LivesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.LivesAtLinksStatedCount** | समुच्चय | `Sum(LivesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksConclusionCount** | समुच्चय | `Sum(MakesHomeWithLinks.ConclusionCount via Reasoning)` |
| **Reasoning.MakesHomeWithLinksStatedCount** | समुच्चय | `Sum(MakesHomeWithLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | समुच्चय | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | समुच्चय | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesAtLinksConclusionCount** | समुच्चय | `Sum(TeachesAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesAtLinksStatedCount** | समुच्चय | `Sum(TeachesAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | समुच्चय | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | समुच्चय | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.ChildAtHomeMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.HasNoHomeStatedMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.HouseMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.JugglesMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.NotAParentMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | समुच्चय | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | सूत्र | `AttendsLinksStatedCount + HasHomeLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsChildAtHomeOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseAtHomeOfLinksStatedCount + IsSpouseOfLinksStatedCount + LivesAtLinksStatedCount + MakesHomeWithLinksStatedCount + PlaysAtLinksStatedCount + TeachesAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | सूत्र | `AttendsLinksConclusionCount + HasHomeLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsChildAtHomeOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseAtHomeOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + LivesAtLinksConclusionCount + MakesHomeWithLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | सूत्र | `IndividualsContradictionCount + IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | सूत्र | `0` |
| **Reasoning.IsConsistent** | सूत्र | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsSpouseAtHomeOfPaths.Name** | सूत्र | `Concat(PathStartLabel, " is a spouse at home of ", PathEndLabel)` |
| **IsSpouseAtHomeOfPaths.PathStart** | संदर्भ-मान | `Lookup(IsSpouseOfLinks.Subject via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEnd** | संदर्भ-मान | `Lookup(IsSpouseOfLinks.Object via Upper)` |
| **IsSpouseAtHomeOfPaths.UpperHolds** | संदर्भ-मान | `Lookup(IsSpouseOfLinks.IsSpouseOfHolds via Upper)` |
| **IsSpouseAtHomeOfPaths.Meets** | सूत्र | `PathStart <> PathEnd` |
| **IsSpouseAtHomeOfPaths.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.StartIsHasNoHomeStated** | संदर्भ-मान | `Lookup(Individuals.IsHasNoHomeStated via PathStart)` |
| **IsSpouseAtHomeOfPaths.Holds** | सूत्र | `If(And(Meets, ChainIsOn, UpperHolds, StartIsHasNoHomeStated), True())` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsSpouseAtHomeOfIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.IsSpouseAtHomeOfHolds** | सूत्र | `If(And(Holds, IsSpouseAtHomeOfIsIn), True())` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithIsIn** | संदर्भ-मान | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsSpouseAtHomeOfPaths.MakesHomeWithHolds** | सूत्र | `If(And(Holds, IsSpouseAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsSpouseAtHomeOfPaths.PathStartLabel** | संदर्भ-मान | `Lookup(IsSpouseOfLinks.SubjectLabel via Upper)` |
| **IsSpouseAtHomeOfPaths.PathEndLabel** | संदर्भ-मान | `Lookup(IsSpouseOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.Name** | सूत्र | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | संदर्भ-मान | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | संदर्भ-मान | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | संदर्भ-मान | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | संदर्भ-मान | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | संदर्भ-मान | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | संदर्भ-मान | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | सूत्र | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | सूत्र | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | सूत्र | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |
| **IsChildAtHomeOfPaths.Name** | सूत्र | `Concat(PathStartLabel, " is a child at home of ", PathEndLabel)` |
| **IsChildAtHomeOfPaths.PathStart** | संदर्भ-मान | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsChildAtHomeOfPaths.PathEnd** | संदर्भ-मान | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsChildAtHomeOfPaths.UpperHolds** | संदर्भ-मान | `Lookup(IsParentOfLinks.IsChildOfHoldsReversed via Upper)` |
| **IsChildAtHomeOfPaths.Meets** | सूत्र | `PathStart <> PathEnd` |
| **IsChildAtHomeOfPaths.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.StartIsChildAtHome** | संदर्भ-मान | `Lookup(Individuals.IsChildAtHome via PathStart)` |
| **IsChildAtHomeOfPaths.Holds** | सूत्र | `If(And(Meets, ChainIsOn, UpperHolds, StartIsChildAtHome), True())` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfIsIn** | संदर्भ-मान | `Lookup(Reasoning.IsChildAtHomeOfIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.IsChildAtHomeOfHolds** | सूत्र | `If(And(Holds, IsChildAtHomeOfIsIn), True())` |
| **IsChildAtHomeOfPaths.MakesHomeWithIsIn** | संदर्भ-मान | `Lookup(Reasoning.MakesHomeWithIsIn via Reasoning)` |
| **IsChildAtHomeOfPaths.SubpropertyIsOn** | संदर्भ-मान | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsChildAtHomeOfPaths.MakesHomeWithHolds** | सूत्र | `If(And(Holds, IsChildAtHomeOfIsIn, MakesHomeWithIsIn, SubpropertyIsOn, PathStart <> PathEnd), True())` |
| **IsChildAtHomeOfPaths.PathStartLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsChildAtHomeOfPaths.PathEndLabel** | संदर्भ-मान | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.Name** | सूत्र | `Concat(PathStartLabel, " lives at ", PathEndLabel, " through ", MiddleLabel)` |
| **LivesAtPaths.PathStart** | संदर्भ-मान | `Lookup(MakesHomeWithLinks.Subject via Upper)` |
| **LivesAtPaths.Middle** | संदर्भ-मान | `Lookup(MakesHomeWithLinks.Object via Upper)` |
| **LivesAtPaths.LowerStart** | संदर्भ-मान | `Lookup(HasHomeLinks.Subject via Lower)` |
| **LivesAtPaths.PathEnd** | संदर्भ-मान | `Lookup(HasHomeLinks.Object via Lower)` |
| **LivesAtPaths.UpperHolds** | संदर्भ-मान | `Lookup(MakesHomeWithLinks.MakesHomeWithHolds via Upper)` |
| **LivesAtPaths.LowerHolds** | संदर्भ-मान | `Lookup(HasHomeLinks.HasHomeHolds via Lower)` |
| **LivesAtPaths.Meets** | सूत्र | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **LivesAtPaths.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **LivesAtPaths.Holds** | सूत्र | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **LivesAtPaths.LivesAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.LivesAtIsIn via Reasoning)` |
| **LivesAtPaths.LivesAtHolds** | सूत्र | `If(And(Holds, LivesAtIsIn), True())` |
| **LivesAtPaths.PathStartLabel** | संदर्भ-मान | `Lookup(MakesHomeWithLinks.SubjectLabel via Upper)` |
| **LivesAtPaths.MiddleLabel** | संदर्भ-मान | `Lookup(MakesHomeWithLinks.ObjectLabel via Upper)` |
| **LivesAtPaths.PathEndLabel** | संदर्भ-मान | `Lookup(HasHomeLinks.ObjectLabel via Lower)` |
| **TeachesAtPaths.Name** | सूत्र | `Concat(PathStartLabel, " teaches at ", PathEndLabel, " through ", MiddleLabel)` |
| **TeachesAtPaths.PathStart** | संदर्भ-मान | `Lookup(TeachesLinks.Subject via Upper)` |
| **TeachesAtPaths.Middle** | संदर्भ-मान | `Lookup(TeachesLinks.Object via Upper)` |
| **TeachesAtPaths.LowerStart** | संदर्भ-मान | `Lookup(AttendsLinks.Subject via Lower)` |
| **TeachesAtPaths.PathEnd** | संदर्भ-मान | `Lookup(AttendsLinks.Object via Lower)` |
| **TeachesAtPaths.UpperHolds** | संदर्भ-मान | `Lookup(TeachesLinks.TeachesHolds via Upper)` |
| **TeachesAtPaths.LowerHolds** | संदर्भ-मान | `Lookup(AttendsLinks.AttendsHolds via Lower)` |
| **TeachesAtPaths.Meets** | सूत्र | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **TeachesAtPaths.ChainIsOn** | संदर्भ-मान | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **TeachesAtPaths.Holds** | सूत्र | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **TeachesAtPaths.TeachesAtIsIn** | संदर्भ-मान | `Lookup(Reasoning.TeachesAtIsIn via Reasoning)` |
| **TeachesAtPaths.TeachesAtHolds** | सूत्र | `If(And(Holds, TeachesAtIsIn), True())` |
| **TeachesAtPaths.PathStartLabel** | संदर्भ-मान | `Lookup(TeachesLinks.SubjectLabel via Upper)` |
| **TeachesAtPaths.MiddleLabel** | संदर्भ-मान | `Lookup(TeachesLinks.ObjectLabel via Upper)` |
| **TeachesAtPaths.PathEndLabel** | संदर्भ-मान | `Lookup(AttendsLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — **Ronald G. Ross** द्वारा रचित, **SBVR** के नियमों का पालन करने वाली घोषणात्मक व्यावसायिक-नियम संकेत-पद्धति — जल्द आ रही है। तब तक यह पृष्ठ सामान्य दस्तावेज़ीकरण दिखाता है। [www.RonRoss.info](https://www.RonRoss.info)
