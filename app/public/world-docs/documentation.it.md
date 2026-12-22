# 📘 Effortless Open Worlds, with a rulebook underneath — Documentazione

_Read from an ontology by ontology-to-rulebook; rulebook-to-ontology writes the ontology back from it._

> Regole di business dichiarative generate dal libro delle regole. Ogni enunciato
> esprime una verità del dominio di business — non è una procedura né un imperativo.
> Le formule del libro delle regole sono l'unica fonte di verità; questo documento
> ne è la lettura in linguaggio chiaro.

## 1 Vocabolario di business

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Individual** | Every individual of the ontology. | — |
| Name | Determinato per priorità: l'individual ID se il label è vuoto; in tutti gli altri casi, il label. | _The individual's label, or its id when it has none._ |
| Label | Un attributo definito. | _Its rdfs:label._ |
| Is Stated Bandstand | Vero quando una stringa vuota. | _Stated to be a Bandstand (rdf:type)._ |
| Is Stated Building | Vero quando una stringa vuota. | _Stated to be a Building (rdf:type)._ |
| Is Stated Person | Vero quando una stringa vuota. | _Stated to be a Person (rdf:type)._ |
| Is Stated School | Vero quando una stringa vuota. | _Stated to be a School (rdf:type)._ |
| Is Stated Student | Vero quando una stringa vuota. | _Stated to be a Student (rdf:type)._ |
| Is Stated Teacher | Vero quando una stringa vuota. | _Stated to be a Teacher (rdf:type)._ |
| See Also | Un attributo definito. | _A page about it (rdfs:seeAlso)._ |
| Has Address | Un attributo definito. | _hasAddress._ |
| Has Favorite Color | Un attributo definito. | _hasFavoriteColor._ |
| Has Grade Level | Un attributo definito. | _hasGradeLevel._ |
| Has Role | Un attributo definito. | _hasRole._ |
| Is Juggler | Vero quando una stringa vuota. | _isJuggler._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Bandstand Class is in | Vero quando il reasoning collegato è in. | _Whether the class Bandstand is part of the ontology._ |
| Is Bandstand | Vero quando vale tutto quanto segue: l'indicatore “bandstand class is in” è attivo e l'indicatore “stated bandstand” è attivo. | _TRUE when this individual is a Bandstand: stated, or concluded._ |
| Attends As Object Count | Il numero di attends links dell'individual che soddisfano: holds. | _How many attends facts hold with this individual as their object._ |
| Domain Range is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Is School by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e l'attends as object count è maggiore di 0. | _TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on._ |
| School Class is in | Vero quando il reasoning collegato è in. | _Whether the class School is part of the ontology._ |
| Is School | Vero quando vale tutto quanto segue: l'indicatore “school class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated school” è attivo o l'indicatore “school by domain” è attivo. | _TRUE when this individual is a School: stated, or concluded._ |
| Attends As Subject Count | Il numero di attends links dell'individual che soddisfano: holds. | _How many attends facts hold with this individual as their subject._ |
| Is Student by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: l'attends as subject count è maggiore di 0; il has grade level ha un valore; o il has role ha un valore. | _TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on._ |
| Student Class is in | Vero quando il reasoning collegato è in. | _Whether the class Student is part of the ontology._ |
| Is Student | Vero quando vale tutto quanto segue: l'indicatore “student class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated student” è attivo o l'indicatore “student by domain” è attivo. | _TRUE when this individual is a Student: stated, or concluded._ |
| Big School Min Size | Ripreso dal reasoning collegato. | _The setting BigSchoolMinSize, from the one row of Reasoning._ |
| Big School Count | Il numero di attends links dell'individual che soddisfano: holds e sono subject is student. | _How many attends facts to it whose other end is a Student hold: what BigSchool is defined by._ |
| Big School Class is in | Vero quando il reasoning collegato è in. | _Whether the class BigSchool is part of the ontology._ |
| Is Big School | Vero quando vale tutto quanto segue: l'indicatore “big school class is in” è attivo e vale tutto quanto segue: l'indicatore “school” è attivo e il big school count è almeno il big school min size. | _TRUE when this individual is what BigSchool is defined as._ |
| Big School Student Count | Il numero di attends links dell'individual che soddisfano: holds e sono object is big school. | _How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by._ |
| Big School Student Class is in | Vero quando il reasoning collegato è in. | _Whether the class BigSchoolStudent is part of the ontology._ |
| Is Big School Student | Vero quando vale tutto quanto segue: l'indicatore “big school student class is in” è attivo e il big school student count è maggiore di 0. | _TRUE when this individual is what BigSchoolStudent is defined as._ |
| Subclass is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of._ |
| Is Building by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “school” è attivo. | _TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on._ |
| Building Class is in | Vero quando il reasoning collegato è in. | _Whether the class Building is part of the ontology._ |
| Is Building | Vero quando vale tutto quanto segue: l'indicatore “building class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated building” è attivo o l'indicatore “building by subclass” è attivo. | _TRUE when this individual is a Building: stated, or concluded._ |
| Empty Building Count | Il numero di attends links dell'individual che soddisfano: holds. | _How many attends facts to it hold: what EmptyBuilding is defined by._ |
| Empty Building Class is in | Vero quando il reasoning collegato è in. | _Whether the class EmptyBuilding is part of the ontology._ |
| Is Empty Building | Vero quando vale tutto quanto segue: l'indicatore “empty building class is in” è attivo e vale tutto quanto segue: l'indicatore “building” è attivo e l'empty building count è 0. | _TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand)._ |
| Is Friend of As Subject Count | Il numero di is friend of links dell'individual che sono friend of holds. | _How many isFriendOf facts hold with this individual as their subject._ |
| Is Parent of As Subject Count | Il numero di is parent of links dell'individual che sono parent of holds. | _How many isParentOf facts hold with this individual as their subject._ |
| Is Sibling of As Subject Count | Il numero di is sibling of links dell'individual che sono sibling of holds. | _How many isSiblingOf facts hold with this individual as their subject._ |
| Is Spouse of As Subject Count | Il numero di is spouse of links dell'individual che sono spouse of holds. | _How many isSpouseOf facts hold with this individual as their subject._ |
| Is Friend of As Object Count | Il numero di is friend of links dell'individual che sono friend of holds. | _How many isFriendOf facts hold with this individual as their object._ |
| Is Parent of As Object Count | Il numero di is parent of links dell'individual che sono parent of holds. | _How many isParentOf facts hold with this individual as their object._ |
| Is Person by Domain | Vero quando vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: l'is friend of as subject count è maggiore di 0; l'is parent of as subject count è maggiore di 0; l'is sibling of as subject count è maggiore di 0; l'is spouse of as subject count è maggiore di 0; l'is friend of as object count è maggiore di 0; l'is parent of as object count è maggiore di 0; il has address ha un valore; il has favorite color ha un valore; o l'is juggler, seguito da una stringa vuota ha un valore. | _TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on._ |
| Is Person by Subclass | Vero quando vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “student” è attivo. | _TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on._ |
| Person Class is in | Vero quando il reasoning collegato è in. | _Whether the class Person is part of the ontology._ |
| Is Person | Vero quando vale tutto quanto segue: l'indicatore “person class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated person” è attivo; l'indicatore “person by domain” è attivo; o l'indicatore “person by subclass” è attivo. | _TRUE when this individual is a Person: stated, or concluded._ |
| Teacher Class is in | Vero quando il reasoning collegato è in. | _Whether the class Teacher is part of the ontology._ |
| Is Teacher | Vero quando vale tutto quanto segue: l'indicatore “teacher class is in” è attivo e l'indicatore “stated teacher” è attivo. | _TRUE when this individual is a Teacher: stated, or concluded._ |
| Is Bandstand Concluded | Vero quando vale tutto quanto segue: l'indicatore “bandstand” è attivo e l'indicatore “stated bandstand” non è attivo. | _TRUE when this individual is a Bandstand and nobody stated it: a conclusion._ |
| Is Building Concluded | Vero quando vale tutto quanto segue: l'indicatore “building” è attivo e l'indicatore “stated building” non è attivo. | _TRUE when this individual is a Building and nobody stated it: a conclusion._ |
| Is Person Concluded | Vero quando vale tutto quanto segue: l'indicatore “person” è attivo e l'indicatore “stated person” non è attivo. | _TRUE when this individual is a Person and nobody stated it: a conclusion._ |
| Is School Concluded | Vero quando vale tutto quanto segue: l'indicatore “school” è attivo e l'indicatore “stated school” non è attivo. | _TRUE when this individual is a School and nobody stated it: a conclusion._ |
| Is Student Concluded | Vero quando vale tutto quanto segue: l'indicatore “student” è attivo e l'indicatore “stated student” non è attivo. | _TRUE when this individual is a Student and nobody stated it: a conclusion._ |
| Is Teacher Concluded | Vero quando vale tutto quanto segue: l'indicatore “teacher” è attivo e l'indicatore “stated teacher” non è attivo. | _TRUE when this individual is a Teacher and nobody stated it: a conclusion._ |
| Is Stated Bandstand and in | Vero quando vale tutto quanto segue: l'indicatore “stated bandstand” è attivo e l'indicatore “bandstand class is in” è attivo. | _TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology._ |
| Is Stated Building and in | Vero quando vale tutto quanto segue: l'indicatore “stated building” è attivo e l'indicatore “building class is in” è attivo. | _TRUE when this individual is stated to be a Building and Building is part of the ontology._ |
| Is Stated Person and in | Vero quando vale tutto quanto segue: l'indicatore “stated person” è attivo e l'indicatore “person class is in” è attivo. | _TRUE when this individual is stated to be a Person and Person is part of the ontology._ |
| Is Stated School and in | Vero quando vale tutto quanto segue: l'indicatore “stated school” è attivo e l'indicatore “school class is in” è attivo. | _TRUE when this individual is stated to be a School and School is part of the ontology._ |
| Is Stated Student and in | Vero quando vale tutto quanto segue: l'indicatore “stated student” è attivo e l'indicatore “student class is in” è attivo. | _TRUE when this individual is stated to be a Student and Student is part of the ontology._ |
| Is Stated Teacher and in | Vero quando vale tutto quanto segue: l'indicatore “stated teacher” è attivo e l'indicatore “teacher class is in” è attivo. | _TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology._ |
| Conclusion Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “bandstand concluded” è attivo; l'indicatore “big school” è attivo; l'indicatore “big school student” è attivo; l'indicatore “building concluded” è attivo; l'indicatore “empty building” è attivo; l'indicatore “person concluded” è attivo; l'indicatore “school concluded” è attivo; l'indicatore “student concluded” è attivo; e l'indicatore “teacher concluded” è attivo. | _How many conclusions are counted on this row._ |
| Stated Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “stated bandstand and in” è attivo; l'indicatore “stated building and in” è attivo; l'indicatore “stated person and in” è attivo; l'indicatore “stated school and in” è attivo; l'indicatore “stated student and in” è attivo; l'indicatore “stated teacher and in” è attivo; il has address ha un valore; il has favorite color ha un valore; il has grade level ha un valore; il has role ha un valore; e l'is juggler, seguito da una stringa vuota ha un valore. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Label | Is Stated Bandstand | Is Stated Building | Is Stated Person | Is Stated School | Is Stated Student | Is Stated Teacher | See Also | Has Address | Has Favorite Color | Has Grade Level | Has Role | Is Juggler | Bandstand Class is in ƒ | Is Bandstand ƒ | Attends As Object Count ƒ | Domain Range is on ƒ | Is School by Domain ƒ | School Class is in ƒ | Is School ƒ | Attends As Subject Count ƒ | Is Student by Domain ƒ | Student Class is in ƒ | Is Student ƒ | Big School Min Size ƒ | Big School Count ƒ | Big School Class is in ƒ | Is Big School ƒ | Big School Student Count ƒ | Big School Student Class is in ƒ | Is Big School Student ƒ | Subclass is on ƒ | Is Building by Subclass ƒ | Building Class is in ƒ | Is Building ƒ | Empty Building Count ƒ | Empty Building Class is in ƒ | Is Empty Building ƒ | Is Friend of As Subject Count ƒ | Is Parent of As Subject Count ƒ | Is Sibling of As Subject Count ƒ | Is Spouse of As Subject Count ƒ | Is Friend of As Object Count ƒ | Is Parent of As Object Count ƒ | Is Person by Domain ƒ | Is Person by Subclass ƒ | Person Class is in ƒ | Is Person ƒ | Teacher Class is in ƒ | Is Teacher ƒ | Is Bandstand Concluded ƒ | Is Building Concluded ƒ | Is Person Concluded ƒ | Is School Concluded ƒ | Is Student Concluded ƒ | Is Teacher Concluded ƒ | Is Stated Bandstand and in ƒ | Is Stated Building and in ƒ | Is Stated Person and in ƒ | Is Stated School and in ƒ | Is Stated Student and in ƒ | Is Stated Teacher and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Bremen Elementary | Bremen Elementary | — | — | — | — | — | — | world:bremen-musician-town | — | — | — | — | — | true | — | 4 | true | true | true | true | 0 | false | true | — | 3 | 4 | true | true | 0 | true | — | true | true | true | true | 4 | true | — | 0 | 0 | 0 | 0 | 0 | 0 | false | false | true | — | true | — | — | true | — | true | — | — | false | false | false | false | false | false | 3 | 0 |
| Clara | Clara | — | — | — | — | — | — | world:bremen-musician-town | 12 Old Mill Rd | — | — | — | — | true | — | 0 | true | false | true | — | 0 | false | true | — | 3 | 0 | true | — | 0 | true | — | true | false | true | — | 0 | true | — | 0 | 0 | 0 | 1 | 0 | 0 | true | false | true | true | true | — | — | — | true | — | — | — | false | false | false | false | false | false | 1 | 1 |
| Cleo | Cleo | — | — | — | — | — | — | world:bremen-musician-town | 3 Market Sq | — | 3 | — | — | true | — | 0 | true | false | true | — | 1 | true | true | true | 3 | 0 | true | — | 1 | true | true | true | false | true | — | 0 | true | — | 2 | 0 | 1 | 0 | 2 | 1 | true | true | true | true | true | — | — | — | true | — | true | — | false | false | false | false | false | false | 3 | 2 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Parent of Links** | isParentOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is parent of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Is Stated As Inverse | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Child of is in | Vero quando il reasoning collegato è un child of is in. | _Whether isChildOf is part of the ontology._ |
| Is Parent of is in | Vero quando il reasoning collegato è un parent of is in. | _Whether isParentOf is part of the ontology._ |
| Inverse is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Is Child of Holds Reversed | Vero quando vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. | _TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse._ |
| Is Parent of Holds | Vero quando vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse._ |
| Is Ancestor of is in | Vero quando il reasoning collegato è un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Subproperty is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Is Ancestor of Holds | Vero quando vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty._ |
| Is Child of is Concluded Reversed | Vero quando vale tutto quanto segue: l'indicatore “child of holds reversed” è attivo e l'indicatore “stated as inverse” non è attivo. | _TRUE when isChildOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “parent of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isParentOf holds on this row and nobody stated it: a conclusion._ |
| Is Parent of Meets is Spouse of Count | Il numero di is spouse of links collegati a l'is parent of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads._ |
| Disjoint is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Is Parent of Clashes is Spouse of | Vero quando vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “parent of holds” è attivo; e l'is parent of meets is spouse of count è maggiore di 0. | _TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction._ |
| Subject Label | Il name del subject collegato dell'is parent of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is parent of links. | _The name of the individual the row ends at._ |
| Is Child of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. | _TRUE when this row states isChildOf and isChildOf is part of the ontology._ |
| Is Parent of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo. | _TRUE when this row states isParentOf and isParentOf is part of the ontology._ |
| Conclusion Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is concluded reversed” è attivo e l'indicatore “parent of is concluded” è attivo. | _How many conclusions are counted on this row._ |
| Contradiction Count | Determinato per priorità: 1 se l'indicatore “parent of clashes is spouse of” è attivo; in tutti gli altri casi, 0. | _How many contradictions this row shows._ |
| Stated Count | Calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is stated and in” è attivo e l'indicatore “parent of is stated and in” è attivo. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Stated As Inverse | Is Child of is in ƒ | Is Parent of is in ƒ | Inverse is on ƒ | Is Child of Holds Reversed ƒ | Is Parent of Holds ƒ | Is Ancestor of is in ƒ | Subproperty is on ƒ | Is Ancestor of Holds ƒ | Is Child of is Concluded Reversed ƒ | Is Parent of is Concluded ƒ | Is Parent of Meets is Spouse of Count ƒ | Disjoint is on ƒ | Is Parent of Clashes is Spouse of ƒ | Subject Label ƒ | Object Label ƒ | Is Child of is Stated and in ƒ | Is Parent of is Stated and in ƒ | Conclusion Count ƒ | Contradiction Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is parent of Donny | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Martin | Donny | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Cleo | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Cleo | false | true | 1 | 0 | 1 |
| Ms. Carter is parent of Rory | true | false | true | true | true | true | true | false | true | — | true | — | 0 | true | — | Ms. Carter | Rory | false | true | 1 | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Friend of Links** | isFriendOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is friend of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Friend of is in | Vero quando il reasoning collegato è un friend of is in. | _Whether isFriendOf is part of the ontology._ |
| Is Friend of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. | _TRUE when this row states isFriendOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Friend of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “friend of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Friend of From is Friend of Links Reversed Count | Il numero di is friend of links collegati a l'is friend of links. | _How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends._ |
| Is Friend of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “friend of stated here” è attivo o l'is friend of from is friend of links reversed count è maggiore di 0. | _TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Friend of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “friend of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isFriendOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is friend of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is friend of links. | _The name of the individual the row ends at._ |
| Is Friend of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. | _TRUE when this row states isFriendOf and isFriendOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “friend of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “friend of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Friend of is in ƒ | Is Friend of Stated Here ƒ | Symmetric is on ƒ | Is Friend of Holds Reversed ƒ | Is Friend of From is Friend of Links Reversed Count ƒ | Is Friend of Holds ƒ | Is Friend of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Friend of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is friend of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Donny is friend of Cleo | true | true | true | true | true | 0 | true | — | Donny | Cleo | true | 0 | 1 |
| Donny is friend of Dax | true | true | true | true | true | 0 | true | — | Donny | Dax | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Spouse of Links** | isSpouseOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is spouse of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Spouse of is in | Vero quando il reasoning collegato è un spouse of is in. | _Whether isSpouseOf is part of the ontology._ |
| Is Spouse of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. | _TRUE when this row states isSpouseOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Spouse of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “spouse of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Spouse of From is Spouse of Links Reversed Count | Il numero di is spouse of links collegati a l'is spouse of links. | _How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends._ |
| Is Spouse of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “spouse of stated here” è attivo o l'is spouse of from is spouse of links reversed count è maggiore di 0. | _TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Spouse of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “spouse of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is spouse of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is spouse of links. | _The name of the individual the row ends at._ |
| Is Spouse of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. | _TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “spouse of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “spouse of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Spouse of is in ƒ | Is Spouse of Stated Here ƒ | Symmetric is on ƒ | Is Spouse of Holds Reversed ƒ | Is Spouse of From is Spouse of Links Reversed Count ƒ | Is Spouse of Holds ƒ | Is Spouse of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Spouse of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is spouse of Clara | true | true | true | true | true | 0 | true | — | Martin | Clara | true | 0 | 1 |
| Clara is spouse of Martin | false | true | — | true | — | 1 | true | true | Clara | Martin | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Attends Link** | attends: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « attends », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Attends is in | Vero quando il reasoning collegato è in. | _Whether attends is part of the ontology._ |
| Attends Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. | _TRUE when this row states attends from Subject to Object._ |
| Subject is Student | Vero quando il subject collegato è un student. | _Whether the individual at Subject is a Student._ |
| Object is Big School | Vero quando il object collegato è un big school. | _Whether the individual at Object is a BigSchool._ |
| Attends is Concluded | Vero quando vale tutto quanto segue: l'indicatore “attends holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when attends holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'attends link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'attends link. | _The name of the individual the row ends at._ |
| Attends is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. | _TRUE when this row states attends and attends is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “attends is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “attends is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Attends is in ƒ | Attends Holds ƒ | Subject is Student ƒ | Object is Big School ƒ | Attends is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Attends is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo attends Bremen Elementary | true | true | true | true | true | — | Cleo | Bremen Elementary | true | 0 | 1 |
| Dax attends Bremen Elementary | true | true | true | true | true | — | Dax | Bremen Elementary | true | 0 | 1 |
| Donny attends Bremen Elementary | true | true | true | true | true | — | Donny | Bremen Elementary | true | 0 | 1 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Links** | isGrandparentOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is grandparent of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Grandparent of is in | Vero quando il reasoning collegato è un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. | _TRUE when this row states isGrandparentOf from Subject to Object._ |
| Is Grandparent of From is Grandparent of Paths Count | Il numero di is grandparent of paths collegati a l'is grandparent of links. | _How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends._ |
| Is Grandparent of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “grandparent of stated here” è attivo o l'is grandparent of from is grandparent of paths count è maggiore di 0. | _TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Grandparent of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “grandparent of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is grandparent of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is grandparent of links. | _The name of the individual the row ends at._ |
| Is Grandparent of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. | _TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “grandparent of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “grandparent of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Grandparent of is in ƒ | Is Grandparent of Stated Here ƒ | Is Grandparent of From is Grandparent of Paths Count ƒ | Is Grandparent of Holds ƒ | Is Grandparent of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Grandparent of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny | false | false | — | 0 | — | — | Otto | Donny | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Sibling of Links** | isSiblingOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is sibling of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Sibling of is in | Vero quando il reasoning collegato è un sibling of is in. | _Whether isSiblingOf is part of the ontology._ |
| Is Sibling of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. | _TRUE when this row states isSiblingOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Sibling of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “sibling of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Sibling of From is Sibling of Links Reversed Count | Il numero di is sibling of links collegati a l'is sibling of links. | _How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends._ |
| Is Sibling of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “sibling of stated here” è attivo o l'is sibling of from is sibling of links reversed count è maggiore di 0. | _TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Sibling of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “sibling of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is sibling of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is sibling of links. | _The name of the individual the row ends at._ |
| Is Sibling of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. | _TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “sibling of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “sibling of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Sibling of is in ƒ | Is Sibling of Stated Here ƒ | Symmetric is on ƒ | Is Sibling of Holds Reversed ƒ | Is Sibling of From is Sibling of Links Reversed Count ƒ | Is Sibling of Holds ƒ | Is Sibling of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Sibling of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Cleo is sibling of Rory | true | true | true | true | true | 0 | true | — | Cleo | Rory | true | 0 | 1 |
| Rory is sibling of Cleo | false | true | — | true | — | 1 | true | true | Rory | Cleo | false | 1 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Ancestor of Links** | isAncestorOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is ancestor of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Ancestor of is in | Vero quando il reasoning collegato è un ancestor of is in. | _Whether isAncestorOf is part of the ontology._ |
| Is Ancestor of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. | _TRUE when this row states isAncestorOf from Subject to Object._ |
| Is Ancestor of From is Parent of Links Count | Il numero di is parent of links collegati a l'is ancestor of links. | _How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends._ |
| Holds Directly | Vero quando vale almeno una delle seguenti: l'indicatore “ancestor of stated here” è attivo o l'is ancestor of from is parent of links count è maggiore di 0. | _TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over._ |
| Is Ancestor of Closure | Un attributo definito. | _The transitive closure of isAncestorOf: every pair joined by one or more direct links._ |
| Is Ancestor of Reach Count | Il numero di vw is ancestor of links closure where holds directly collegati a l'is ancestor of links. | _1 when the closure of isAncestorOf joins this row's two ends, by any number of links._ |
| Transitive is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Transitive: a transitive property holds over any number of its links._ |
| Is Ancestor of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “holds directly” è attivo o vale tutto quanto segue: l'indicatore “transitive is on” è attivo e l'is ancestor of reach count è maggiore di 0. | _TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on._ |
| Is Ancestor of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “ancestor of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is ancestor of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is ancestor of links. | _The name of the individual the row ends at._ |
| Is Ancestor of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. | _TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “ancestor of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “ancestor of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Is Stated | Is Ancestor of is in ƒ | Is Ancestor of Stated Here ƒ | Is Ancestor of From is Parent of Links Count ƒ | Holds Directly ƒ | Is Ancestor of Reach Count ƒ | Transitive is on ƒ | Is Ancestor of Holds ƒ | Is Ancestor of is Concluded ƒ | Subject Label ƒ | Object Label ƒ | Is Ancestor of is Stated and in ƒ | Conclusion Count ƒ | Stated Count ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Martin is ancestor of Donny | false | false | — | 0 | — | 0 | true | — | — | Martin | Donny | false | 0 | 0 |
| Ms. Carter is ancestor of Cleo | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Cleo | false | 0 | 0 |
| Ms. Carter is ancestor of Rory | false | false | — | 0 | — | 0 | true | — | — | Ms. Carter | Rory | false | 0 | 0 |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Classmate of Links** | isClassmateOf: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « is classmate of », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Is Classmate of is in | Vero quando il reasoning collegato è un classmate of is in. | _Whether isClassmateOf is part of the ontology._ |
| Is Classmate of Stated Here | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. | _TRUE when this row states isClassmateOf from Subject to Object._ |
| Symmetric is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways._ |
| Is Classmate of Holds Reversed | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “classmate of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. | _TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric._ |
| Is Classmate of From is Classmate of Links Reversed Count | Il numero di is classmate of links collegati a l'is classmate of links. | _How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends._ |
| Is Classmate of Holds | Vero quando vale almeno una delle seguenti: l'indicatore “classmate of stated here” è attivo o l'is classmate of from is classmate of links reversed count è maggiore di 0. | _TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table._ |
| Is Classmate of is Concluded | Vero quando vale tutto quanto segue: l'indicatore “classmate of holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato dell'is classmate of links. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato dell'is classmate of links. | _The name of the individual the row ends at._ |
| Is Classmate of is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. | _TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “classmate of is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “classmate of is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Plays At Link** | playsAt: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « plays at », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Plays At is in | Vero quando il reasoning collegato è in. | _Whether playsAt is part of the ontology._ |
| Plays At Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. | _TRUE when this row states playsAt from Subject to Object._ |
| Plays At is Concluded | Vero quando vale tutto quanto segue: l'indicatore “plays at holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when playsAt holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del plays at link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del plays at link. | _The name of the individual the row ends at._ |
| Plays At is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. | _TRUE when this row states playsAt and playsAt is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “plays at is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “plays at is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Teaches Link** | teaches: one row per pair it links. | — |
| Name | Calcolato come il subject label, seguito da « teaches », seguito da l'object label. | _The row in words._ |
| Subject | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Is Stated | Vero quando una stringa vuota. | — |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Teaches is in | Vero quando il reasoning collegato è in. | _Whether teaches is part of the ontology._ |
| Teaches Holds | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. | _TRUE when this row states teaches from Subject to Object._ |
| Teaches is Concluded | Vero quando vale tutto quanto segue: l'indicatore “teaches holds” è attivo e l'indicatore “stated” non è attivo. | _TRUE when teaches holds on this row and nobody stated it: a conclusion._ |
| Subject Label | Il name del subject collegato del teaches link. | _The name of the individual the row begins at._ |
| Object Label | Il name del object collegato del teaches link. | _The name of the individual the row ends at._ |
| Teaches is Stated and in | Vero quando vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. | _TRUE when this row states teaches and teaches is part of the ontology._ |
| Conclusion Count | Determinato per priorità: 1 se l'indicatore “teaches is concluded” è attivo; in tutti gli altri casi, 0. | _How many conclusions are counted on this row._ |
| Stated Count | Determinato per priorità: 1 se l'indicatore “teaches is stated and in” è attivo; in tutti gli altri casi, 0. | _How many facts this row states._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Table** | Un ERB table è identificato dal suo table name. | — |
| Table Name | Un attributo definito. | — |
| Ontology Role | Un attributo definito. | — |
| Ontology Label | Un attributo definito. | — |
| Rdfs Label | Un attributo definito. | — |
| Subject Field | Un attributo definito. | — |
| Object Field | Un attributo definito. | — |
| Value Field | Un attributo definito. | — |
| Stated Field | Un attributo definito. | — |
| Inverse Label | Un attributo definito. | — |
| Inverse Rdfs Label | Un attributo definito. | — |
| Inverse Stated Field | Un attributo definito. | — |
| Is Symmetric | Vero quando una stringa vuota. | — |
| Is Transitive | Vero quando una stringa vuota. | — |
| Is Functional | Vero quando una stringa vuota. | — |
| Is Irreflexive | Vero quando una stringa vuota. | — |
| Is Asymmetric | Vero quando una stringa vuota. | — |
| Sub Property of | Un attributo definito. | — |
| Disjoint With | Un attributo definito. | — |
| Chain of | Un attributo definito. | — |
| Domain Class | Un attributo definito. | — |
| Range Class | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Table Name | Ontology Role | Ontology Label | Rdfs Label | Subject Field | Object Field | Value Field | Stated Field | Inverse Label | Inverse Rdfs Label | Inverse Stated Field | Is Symmetric | Is Transitive | Is Functional | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Chain of | Domain Class | Range Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | individuals | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| IsParentOfLinks | relationship | isParentOf | is parent of | Subject | Object | — | IsStated | isChildOf | is child of | IsStatedAsInverse | — | — | — | — | — | isAncestorOf | isSpouseOf | — | Person | Person |
| IsFriendOfLinks | relationship | isFriendOf | is friend of | Subject | Object | — | IsStated | — | — | — | true | — | — | — | — | — | — | — | Person | Person |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Field** | Un ERB field è identificato dal suo ERB table. | — |
| ERB Table | Un attributo definito. | — |
| Field Name | Un attributo definito. | — |
| Ontology Role | Un attributo definito. | — |
| Ontology Label | Un attributo definito. | — |
| Type of | Un attributo definito. | — |
| Rdfs Label | Un attributo definito. | — |
| Disjoint Classes | Un attributo definito. | — |
| Rows are Distinct | Vero quando una stringa vuota. | — |
| Is Functional | Vero quando una stringa vuota. | — |
| Is Symmetric | Vero quando una stringa vuota. | — |
| Is Transitive | Vero quando una stringa vuota. | — |
| Is Irreflexive | Vero quando una stringa vuota. | — |
| Is Asymmetric | Vero quando una stringa vuota. | — |
| Sub Property of | Un attributo definito. | — |
| Disjoint With | Un attributo definito. | — |
| Domain Class | Un attributo definito. | — |
| Range Class | Un attributo definito. | — |
| Intersection of | Un attributo definito. | — |
| On Property | Un attributo definito. | — |
| On Inverse | Vero quando una stringa vuota. | — |
| Has Value | Un attributo definito. | — |
| Some Values From | Un attributo definito. | — |
| Min Count | Un attributo definito. | — |
| On Class | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| ERB Table | Field Name | Ontology Role | Ontology Label | Type of | Rdfs Label | Disjoint Classes | Rows are Distinct | Is Functional | Is Symmetric | Is Transitive | Is Irreflexive | Is Asymmetric | Sub Property of | Disjoint With | Domain Class | Range Class | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | On Class |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Individuals | Label | label | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBandstand | type | — | Bandstand | Bandstand | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |
| Individuals | IsStatedBuilding | type | — | Building | Building | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Ontology Axiom** | What the ontology says that the tables above do not hold, kept as it is. | — |
| Subject | Un attributo definito. | — |
| Predicate | Un attributo definito. | — |
| Object | Un attributo definito. | — |
| Object is Literal | Vero quando una stringa vuota. | — |
| Datatype | Un attributo definito. | — |
| Turtle | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Subject | Predicate | Object | Object is Literal | Datatype | Turtle |
|---|---|---|---|---|---|
| {School} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Building} | — | — | — |
| {Student} | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | {Person} | — | — | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary** | Un vocabulary è identificato dal suo label. | — |
| Label | Un attributo definito. | — |
| Namespace | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Label | Namespace |
|---|---|
| foaf | http://xmlns.com/foaf/0.1/ |
| rel | http://purl.org/vocab/relationship/ |
| schema | https://schema.org/ |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Vocabulary Link** | Un vocabulary link è identificato dal suo thing. | — |
| Thing | Un attributo definito. | — |
| Property | Un attributo definito. | — |
| Relation | Un attributo definito. | — |
| Vocabulary | Un attributo definito. | — |
| Local Name | Un attributo definito. | — |
| Outside Label | Un attributo definito. | — |

<details open>
<summary>Dati di esempio</summary>

| Thing | Property | Relation | Vocabulary | Local Name | Outside Label |
|---|---|---|---|---|---|
| Person | — | rdfs:subClassOf | foaf | Person | — |
| Person | — | rdfs:subClassOf | schema | Person | — |
| School | — | rdfs:subClassOf | schema | School | — |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Reasoning** | Which rules are switched on. One row; every table reads its switches from it. | — |
| Inverse is on | Vero quando una stringa vuota. | _Inverse: a fact of a property is the fact of its inverse read the other way._ |
| Symmetric is on | Vero quando una stringa vuota. | _Symmetric: a fact of a symmetric property holds both ways._ |
| Subproperty is on | Vero quando una stringa vuota. | _Subproperty: a fact of a property is a fact of each property it is a subproperty of._ |
| Chain is on | Vero quando una stringa vuota. | _Property chain: a property follows from one link then another._ |
| Transitive is on | Vero quando una stringa vuota. | _Transitive: a transitive property holds over any number of its links._ |
| Domain Range is on | Vero quando una stringa vuota. | _Domain and range: what a property is said of, and what it links to, is of the property's classes._ |
| Subclass is on | Vero quando una stringa vuota. | _Subclass: a member of a class is a member of each class it is a kind of._ |
| Disjoint is on | Vero quando una stringa vuota. | _Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction._ |
| Attends is in | Vero quando una stringa vuota. | _Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Ancestor of is in | Vero quando una stringa vuota. | _Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Child of is in | Vero quando una stringa vuota. | _Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Classmate of is in | Vero quando una stringa vuota. | _Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Friend of is in | Vero quando una stringa vuota. | _Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Grandparent of is in | Vero quando una stringa vuota. | _Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Parent of is in | Vero quando una stringa vuota. | _Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Sibling of is in | Vero quando una stringa vuota. | _Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Is Spouse of is in | Vero quando una stringa vuota. | _Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Plays At is in | Vero quando una stringa vuota. | _Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Teaches is in | Vero quando una stringa vuota. | _Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it._ |
| Bandstand Class is in | Vero quando una stringa vuota. | _Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded._ |
| Big School Class is in | Vero quando una stringa vuota. | _Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded._ |
| Big School Student Class is in | Vero quando una stringa vuota. | _Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded._ |
| Building Class is in | Vero quando una stringa vuota. | _Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded._ |
| Empty Building Class is in | Vero quando una stringa vuota. | _Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded._ |
| Person Class is in | Vero quando una stringa vuota. | _Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded._ |
| School Class is in | Vero quando una stringa vuota. | _Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded._ |
| Student Class is in | Vero quando una stringa vuota. | _Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded._ |
| Teacher Class is in | Vero quando una stringa vuota. | _Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded._ |
| Clock Instant | Un attributo definito. | _The world's clock: the time it showed when it was last set (paused, run, sped up or wound back)._ |
| Clock Set At | Un attributo definito. | _The time outside the world (the engine's NOW()) when the clock was last set._ |
| Clock is Running | Vero quando una stringa vuota. | _Whether the world's clock runs. Stopped, the world's now stays at ClockInstant._ |
| Clock Speed | Un attributo definito. | _How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times)._ |
| World Now | Calcolato come il numero di secondi da il clock set at a la data e l'ora correnti per il clock speed arrotondato a 0 decimale/i secondi dopo il clock instant se vale tutto quanto segue: l'indicatore “clock is running” è attivo e il clock set at ha un valore, in tutti gli altri casi il clock instant se il clock instant ha un valore, in tutti gli altri casi nessun valore. ⚠︎ meccanica <!-- rulespeak:reword --> | _The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it._ |
| Big School Min Size | Un attributo definito. | _A setting: the least number that makes a BigSchool._ |
| Attends Links Conclusion Count | Il totale di conclusion count tra i attends links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of AttendsLinks._ |
| Attends Links Stated Count | Il totale di stated count tra i attends links collegati a il reasoning. | _How many facts this row states, over every row of AttendsLinks._ |
| Individuals Conclusion Count | Il totale di conclusion count tra i individuals collegati a il reasoning. | _How many conclusions are counted on this row, over every row of Individuals._ |
| Individuals Stated Count | Il totale di stated count tra i individuals collegati a il reasoning. | _How many facts this row states, over every row of Individuals._ |
| Is Ancestor of Links Conclusion Count | Il totale di conclusion count tra i is ancestor of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsAncestorOfLinks._ |
| Is Ancestor of Links Stated Count | Il totale di stated count tra i is ancestor of links collegati a il reasoning. | _How many facts this row states, over every row of IsAncestorOfLinks._ |
| Is Classmate of Links Conclusion Count | Il totale di conclusion count tra i is classmate of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsClassmateOfLinks._ |
| Is Classmate of Links Stated Count | Il totale di stated count tra i is classmate of links collegati a il reasoning. | _How many facts this row states, over every row of IsClassmateOfLinks._ |
| Is Friend of Links Conclusion Count | Il totale di conclusion count tra i is friend of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsFriendOfLinks._ |
| Is Friend of Links Stated Count | Il totale di stated count tra i is friend of links collegati a il reasoning. | _How many facts this row states, over every row of IsFriendOfLinks._ |
| Is Grandparent of Links Conclusion Count | Il totale di conclusion count tra i is grandparent of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsGrandparentOfLinks._ |
| Is Grandparent of Links Stated Count | Il totale di stated count tra i is grandparent of links collegati a il reasoning. | _How many facts this row states, over every row of IsGrandparentOfLinks._ |
| Is Parent of Links Conclusion Count | Il totale di conclusion count tra i is parent of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsParentOfLinks._ |
| Is Parent of Links Contradiction Count | Il totale di contradiction count tra i is parent of links collegati a il reasoning. | _How many contradictions this row shows, over every row of IsParentOfLinks._ |
| Is Parent of Links Stated Count | Il totale di stated count tra i is parent of links collegati a il reasoning. | _How many facts this row states, over every row of IsParentOfLinks._ |
| Is Sibling of Links Conclusion Count | Il totale di conclusion count tra i is sibling of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsSiblingOfLinks._ |
| Is Sibling of Links Stated Count | Il totale di stated count tra i is sibling of links collegati a il reasoning. | _How many facts this row states, over every row of IsSiblingOfLinks._ |
| Is Spouse of Links Conclusion Count | Il totale di conclusion count tra i is spouse of links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of IsSpouseOfLinks._ |
| Is Spouse of Links Stated Count | Il totale di stated count tra i is spouse of links collegati a il reasoning. | _How many facts this row states, over every row of IsSpouseOfLinks._ |
| Plays At Links Conclusion Count | Il totale di conclusion count tra i plays at links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of PlaysAtLinks._ |
| Plays At Links Stated Count | Il totale di stated count tra i plays at links collegati a il reasoning. | _How many facts this row states, over every row of PlaysAtLinks._ |
| Teaches Links Conclusion Count | Il totale di conclusion count tra i teaches links collegati a il reasoning. | _How many conclusions are counted on this row, over every row of TeachesLinks._ |
| Teaches Links Stated Count | Il totale di stated count tra i teaches links collegati a il reasoning. | _How many facts this row states, over every row of TeachesLinks._ |
| Bandstand Member Count | Il numero di individuals del reasoning che sono bandstand. | _How many individuals are a Bandstand: stated, concluded or by its definition._ |
| Big School Member Count | Il numero di individuals del reasoning che sono big school. | _How many individuals are a BigSchool: stated, concluded or by its definition._ |
| Big School Student Member Count | Il numero di individuals del reasoning che sono big school student. | _How many individuals are a BigSchoolStudent: stated, concluded or by its definition._ |
| Building Member Count | Il numero di individuals del reasoning che sono building. | _How many individuals are a Building: stated, concluded or by its definition._ |
| Empty Building Member Count | Il numero di individuals del reasoning che sono empty building. | _How many individuals are a EmptyBuilding: stated, concluded or by its definition._ |
| Person Member Count | Il numero di individuals del reasoning che sono person. | _How many individuals are a Person: stated, concluded or by its definition._ |
| School Member Count | Il numero di individuals del reasoning che sono school. | _How many individuals are a School: stated, concluded or by its definition._ |
| Student Member Count | Il numero di individuals del reasoning che sono student. | _How many individuals are a Student: stated, concluded or by its definition._ |
| Teacher Member Count | Il numero di individuals del reasoning che sono teacher. | _How many individuals are a Teacher: stated, concluded or by its definition._ |
| Count of Stated Facts | Calcolato come l'attends links stated count più l'individuals stated count più l'is ancestor of links stated count più l'is classmate of links stated count più l'is friend of links stated count più l'is grandparent of links stated count più l'is parent of links stated count più l'is sibling of links stated count più l'is spouse of links stated count più il plays at links stated count più il teaches links stated count. | _How many facts are stated._ |
| Count of Conclusions | Calcolato come l'attends links conclusion count più l'individuals conclusion count più l'is ancestor of links conclusion count più l'is classmate of links conclusion count più l'is friend of links conclusion count più l'is grandparent of links conclusion count più l'is parent of links conclusion count più l'is sibling of links conclusion count più l'is spouse of links conclusion count più il plays at links conclusion count più il teaches links conclusion count. | _How many facts hold that nobody stated, each counted once._ |
| Count of Contradictions | Uguale a is parent of links contradiction count. | _How many times two disjoint properties, or two disjoint classes, both hold._ |
| Count of Violations | Calcolato come 0. | _How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways._ |
| Is Consistent | Vero quando vale tutto quanto segue: il count of contradictions è 0 e il count of violations è 0. | _TRUE when nothing that must not hold does._ |

<details open>
<summary>Dati di esempio</summary>

| Inverse is on | Symmetric is on | Subproperty is on | Chain is on | Transitive is on | Domain Range is on | Subclass is on | Disjoint is on | Attends is in | Is Ancestor of is in | Is Child of is in | Is Classmate of is in | Is Friend of is in | Is Grandparent of is in | Is Parent of is in | Is Sibling of is in | Is Spouse of is in | Plays At is in | Teaches is in | Bandstand Class is in | Big School Class is in | Big School Student Class is in | Building Class is in | Empty Building Class is in | Person Class is in | School Class is in | Student Class is in | Teacher Class is in | Clock Instant | Clock Set At | Clock is Running | Clock Speed | World Now ƒ | Big School Min Size | Attends Links Conclusion Count ƒ | Attends Links Stated Count ƒ | Individuals Conclusion Count ƒ | Individuals Stated Count ƒ | Is Ancestor of Links Conclusion Count ƒ | Is Ancestor of Links Stated Count ƒ | Is Classmate of Links Conclusion Count ƒ | Is Classmate of Links Stated Count ƒ | Is Friend of Links Conclusion Count ƒ | Is Friend of Links Stated Count ƒ | Is Grandparent of Links Conclusion Count ƒ | Is Grandparent of Links Stated Count ƒ | Is Parent of Links Conclusion Count ƒ | Is Parent of Links Contradiction Count ƒ | Is Parent of Links Stated Count ƒ | Is Sibling of Links Conclusion Count ƒ | Is Sibling of Links Stated Count ƒ | Is Spouse of Links Conclusion Count ƒ | Is Spouse of Links Stated Count ƒ | Plays At Links Conclusion Count ƒ | Plays At Links Stated Count ƒ | Teaches Links Conclusion Count ƒ | Teaches Links Stated Count ƒ | Bandstand Member Count ƒ | Big School Member Count ƒ | Big School Student Member Count ƒ | Building Member Count ƒ | Empty Building Member Count ƒ | Person Member Count ƒ | School Member Count ƒ | Student Member Count ƒ | Teacher Member Count ƒ | Count of Stated Facts ƒ | Count of Conclusions ƒ | Count of Contradictions ƒ | Count of Violations ƒ | Is Consistent ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| true | true | true | true | true | true | true | true | true | false | true | false | true | false | true | true | true | false | false | true | true | true | true | true | true | true | true | true | 2026-12-20T12:00:00Z | 2026-12-20T12:00:00Z | true | 1 | — | 3 | 0 | 4 | 18 | 15 | 0 | 0 | 0 | 0 | 3 | 3 | 0 | 0 | 4 | 0 | 4 | 1 | 1 | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 1 | 4 | 1 | 0 | 8 | 1 | 4 | 1 | 28 | 27 | 0 | 0 | true |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Is Grandparent of Paths** | isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do. | — |
| Name | Calcolato come il path start label, seguito da « is grandparent of », seguito da il path end label, seguito da « through », seguito da il middle label. | _The row in words._ |
| Upper | Un attributo definito. | _The row that makes isParentOf true._ |
| Lower | Un attributo definito. | _The row that makes isParentOf true._ |
| Path Start | Il subject del upper collegato dell'is grandparent of paths. | _Where the path begins: who the isParentOf fact is said of._ |
| Middle | Il object del upper collegato dell'is grandparent of paths. | _Where the isParentOf fact ends._ |
| Lower Start | Il subject del lower collegato dell'is grandparent of paths. | _Where the isParentOf fact begins._ |
| Path End | Il object del lower collegato dell'is grandparent of paths. | _Where the path ends: what the isParentOf fact links to._ |
| Upper Holds | Vero quando il upper collegato è un parent of holds. | _Whether the isParentOf fact holds._ |
| Lower Holds | Vero quando il lower collegato è un parent of holds. | _Whether the isParentOf fact holds._ |
| Reasoning | Un attributo definito. | _The row of Reasoning this row reads its switches from._ |
| Meets | Vero quando vale tutto quanto segue: il middle è il lower start e il path start non è il path end. | _Whether the first fact ends where the second begins, and the path does not come back to where it began._ |
| Chain is on | Vero quando il reasoning collegato è on. | _Whether the rule is switched on. Property chain: a property follows from one link then another._ |
| Holds | Vero quando vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. | _TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on._ |
| Is Grandparent of is in | Vero quando il reasoning collegato è un grandparent of is in. | _Whether isGrandparentOf is part of the ontology._ |
| Is Grandparent of Holds | Vero quando vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “grandparent of is in” è attivo. | _TRUE when this row states isGrandparentOf from PathStart to PathEnd._ |
| Path Start Label | Il subject label del upper collegato dell'is grandparent of paths. | _The name of the individual the path begins at._ |
| Middle Label | Il object label del upper collegato dell'is grandparent of paths. | _The name of the individual the path passes through._ |
| Path End Label | Il object label del lower collegato dell'is grandparent of paths. | _The name of the individual the path ends at._ |

<details open>
<summary>Dati di esempio</summary>

| Name ƒ | Path Start ƒ | Middle ƒ | Lower Start ƒ | Path End ƒ | Upper Holds ƒ | Lower Holds ƒ | Meets ƒ | Chain is on ƒ | Holds ƒ | Is Grandparent of is in ƒ | Is Grandparent of Holds ƒ | Path Start Label ƒ | Middle Label ƒ | Path End Label ƒ |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Otto is grandparent of Donny through Martin | Otto | Martin | Martin | Donny | true | true | true | true | true | false | — | Otto | Martin | Donny |

_ƒ indica una colonna calcolata._

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Fact Source** | Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts. | — |
| Kind | Un attributo definito. | _link (a property's fact) or class (a membership)._ |
| Term | Un attributo definito. | _The property or the class._ |
| Words | Un attributo definito. | _The term in words: its label where the ontology gives one._ |
| Table Name | Un attributo definito. | _The table whose rows are its facts: one row for each._ |
| Subject Field | Un attributo definito. | _The field holding who the fact is said of._ |
| Object Field | Un attributo definito. | _The field holding what it links to; none for a class._ |
| Holds Field | Un attributo definito. | _The yes/no field that is TRUE on a row that makes the fact true._ |
| Stated Field | Un attributo definito. | _The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it._ |
| Concluded Field | Un attributo definito. | _The yes/no field that is TRUE when the row makes the fact true and nobody stated it._ |
| Rules | Un attributo definito. | _The kinds of rule that can make the fact true here; none when the row can only state it._ |

<details open>
<summary>Dati di esempio</summary>

| Kind | Term | Words | Table Name | Subject Field | Object Field | Holds Field | Stated Field | Concluded Field | Rules |
|---|---|---|---|---|---|---|---|---|---|
| link | attends | attends | AttendsLinks | Subject | Object | AttendsHolds | IsStated | AttendsIsConcluded | — |
| link | isAncestorOf | is ancestor of | IsAncestorOfLinks | Subject | Object | IsAncestorOfHolds | IsStated | IsAncestorOfIsConcluded | inverse, subproperty, transitive |
| link | isChildOf | is child of | IsParentOfLinks | Object | Subject | IsChildOfHoldsReversed | IsStatedAsInverse | IsChildOfIsConcludedReversed | inverse |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Check Source** | Where each thing that must not hold is reported: the contract for whoever lists them. | — |
| Kind | Un attributo definito. | _disjoint, disjoint-classes, irreflexive or asymmetric._ |
| Terms | Un attributo definito. | _The property, the two properties or the two classes the check is about._ |
| Table Name | Un attributo definito. | _The table whose rows can fail it._ |
| Subject Field | Un attributo definito. | _The field holding the first individual._ |
| Object Field | Un attributo definito. | _The field holding the second; none for classes._ |
| Flag Field | Un attributo definito. | _The yes/no field that is TRUE on a row where the check fails._ |

<details open>
<summary>Dati di esempio</summary>

| Kind | Terms | Table Name | Subject Field | Object Field | Flag Field |
|---|---|---|---|---|---|
| disjoint | isParentOf, isSpouseOf | IsParentOfLinks | Subject | Object | IsParentOfClashesIsSpouseOf |

</details>

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **ERB Reasoning Gap** | What the ontology says that no formula here reads: listed, never dropped, never claimed. | — |
| Axiom | Un attributo definito. | _What it says._ |
| Why | Un attributo definito. | _Why no formula reads it._ |

| Termine | Descrizione | Commento narrativo |
|------|-------------|-------------------|
| **Class Definition** | The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them. | — |
| Label | Un attributo definito. | _The class in words._ |
| Intersection of | Un attributo definito. | _The classes a member is of, all of them (comma-separated)._ |
| On Property | Un attributo definito. | _The property the definition asks about._ |
| On Inverse | Vero quando una stringa vuota. | _TRUE when the property is read backwards._ |
| Has Value | Un attributo definito. | _The value, or the individual, the property must have._ |
| Some Values From | Un attributo definito. | _The class at least one of the property's values must be of._ |
| Min Count | Un attributo definito. | _The least number of the property's values._ |
| Min Count From | Un attributo definito. | _Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning)._ |
| On Class | Un attributo definito. | _The class the counted values must be of._ |
| Max Count | Un attributo definito. | _The greatest number of the property's values (closed world only)._ |
| Is Closed World | Vero quando una stringa vuota. | _TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it._ |
| Compare Value | Un attributo definito. | _A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end._ |
| Compare Op | Un attributo definito. | _How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values._ |
| Compare to Value | Un attributo definito. | _A value property of the individual at the property's other end (minHeight)._ |
| Not in | Un attributo definito. | _The classes a member is concluded NOT to be of, over the facts in hand (comma-separated; closed world only)._ |

<details open>
<summary>Dati di esempio</summary>

| Label | Intersection of | On Property | On Inverse | Has Value | Some Values From | Min Count | Min Count From | On Class | Max Count | Is Closed World | Compare Value | Compare Op | Compare to Value | Not in |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Big school | School | attends | true | — | — | — | Reasoning.BigSchoolMinSize | Student | — | — | — | — | — | — |
| At a big school | — | attends | — | — | BigSchool | — | — | — | — | — | — | — | — | — |
| Empty building | Building | attends | true | — | — | — | — | — | 0 | true | — | — | — | — |

</details>

## 2 Tipi di fatto

- un **is parent of links** può referenziare un **individual**
- un **is friend of links** può referenziare un **individual**
- un **is spouse of links** può referenziare un **individual**
- un **attends link** può referenziare un **individual**
- un **is grandparent of links** può referenziare un **individual**
- un **is sibling of links** può referenziare un **individual**
- un **is ancestor of links** può referenziare un **individual**
- un **is classmate of links** può referenziare un **individual**
- un **plays at link** può referenziare un **individual**
- un **teaches link** può referenziare un **individual**
- un **is grandparent of paths** può referenziare un **is parent of links**

## 2b Regole di raggiungibilità

_Una regola di raggiungibilità è una chiusura transitiva: relazioni valide non solo
direttamente ma attraverso qualsiasi catena della stessa relazione. Gli archi asseriti
sono l'unica fonte di verità; quelli inferiti ne sono le conseguenze necessarie._

- **Is Ancestor of Closure** — un is ancestor of links è raggiungibile da un altro tramite la relazione **is ancestor of**
  quando il secondo può essere raggiunto dal primo seguendo uno o più archi **is ancestor of**
  (dal suo subject al suo object), sia asserita direttamente sia raggiunta transitivamente.
  - Un arco è **asserito** quando esiste direttamente in is ancestor of links; è **inferito**
    quando nessun arco diretto lo enuncia ma discende da una catena di archi asseriti.
  - La **distanza in salti** di una coppia raggiungibile è la lunghezza della catena più corta
    (1 per un arco asserito direttamente).
  - _The transitive closure of isAncestorOf: every pair joined by one or more direct links._

## 3 Regole operative

_Ancora nessuna regola operativa. I campi obbligatori e le chiavi esterne implicano
automaticamente regole `deve` strutturali; per dichiarare obblighi semantici
(`deve` / `non deve` / `dovrebbe`), aggiungete una tabella **Constraints** le cui righe
puntino a campi booleani calcolati. Si veda il README dello strumento._

## 4 Regole definitorie

_Tutti gli enunciati esprimono verità del dominio di business; non sono procedure
né imperativi. Si evita «se e solo se» a favore di «solo se», affinché una necessità
unidirezionale non venga scambiata per un'equivalenza. Un contrassegno
**⚠︎ meccanica** segnala una regola la cui formulazione deterministica è fedele ma
legnosa — un segnale per una riscrittura opzionale, non un difetto._

| ID | Regola dichiarativa |
|----|------------------|
| **DR-1 Name** | Il campo “name” dell'individual è determinato secondo la seguente priorità:<br>1. l'individual ID, se il label è vuoto;<br>2. in tutti gli altri casi, il label. |
| **DR-2 Bandstand Class is in** | Un individual: bandstand class is in è vero quando il reasoning collegato è in. |
| **DR-3 Is Bandstand** | Un individual è considerato un bandstand se vale tutto quanto segue: l'indicatore “bandstand class is in” è attivo e l'indicatore “stated bandstand” è attivo. |
| **DR-4 Attends As Object Count** | Un individual: attends as object count è il numero di attends links dell'individual che soddisfano: holds. |
| **DR-5 Domain Range is on** | Un individual: domain range is on è vero quando il reasoning collegato è on. |
| **DR-6 Is School by Domain** | Un individual è considerato un school by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e l'attends as object count è maggiore di 0. |
| **DR-7 School Class is in** | Un individual: school class is in è vero quando il reasoning collegato è in. |
| **DR-8 Is School** | Un individual è considerato un school se vale tutto quanto segue: l'indicatore “school class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated school” è attivo o l'indicatore “school by domain” è attivo. |
| **DR-9 Attends As Subject Count** | Un individual: attends as subject count è il numero di attends links dell'individual che soddisfano: holds. |
| **DR-10 Is Student by Domain** | Un individual è considerato un student by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: l'attends as subject count è maggiore di 0; il has grade level ha un valore; o il has role ha un valore. |
| **DR-11 Student Class is in** | Un individual: student class is in è vero quando il reasoning collegato è in. |
| **DR-12 Is Student** | Un individual è considerato un student se vale tutto quanto segue: l'indicatore “student class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated student” è attivo o l'indicatore “student by domain” è attivo. |
| **DR-13 Big School Min Size** | Un individual: big school min size — ripreso dal reasoning collegato. |
| **DR-14 Big School Count** | Un individual: big school count è il numero di attends links dell'individual che soddisfano: holds e sono subject is student. |
| **DR-15 Big School Class is in** | Un individual: big school class is in è vero quando il reasoning collegato è in. |
| **DR-16 Is Big School** | Un individual è considerato un big school se vale tutto quanto segue: l'indicatore “big school class is in” è attivo e vale tutto quanto segue: l'indicatore “school” è attivo e il big school count è almeno il big school min size. |
| **DR-17 Big School Student Count** | Un individual: big school student count è il numero di attends links dell'individual che soddisfano: holds e sono object is big school. |
| **DR-18 Big School Student Class is in** | Un individual: big school student class is in è vero quando il reasoning collegato è in. |
| **DR-19 Is Big School Student** | Un individual è considerato un big school student se vale tutto quanto segue: l'indicatore “big school student class is in” è attivo e il big school student count è maggiore di 0. |
| **DR-20 Subclass is on** | Un individual: subclass is on è vero quando il reasoning collegato è on. |
| **DR-21 Is Building by Subclass** | Un individual è considerato un building by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “school” è attivo. |
| **DR-22 Building Class is in** | Un individual: building class is in è vero quando il reasoning collegato è in. |
| **DR-23 Is Building** | Un individual è considerato building se vale tutto quanto segue: l'indicatore “building class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated building” è attivo o l'indicatore “building by subclass” è attivo. |
| **DR-24 Empty Building Count** | Un individual: empty building count è il numero di attends links dell'individual che soddisfano: holds. |
| **DR-25 Empty Building Class is in** | Un individual: empty building class is in è vero quando il reasoning collegato è in. |
| **DR-26 Is Empty Building** | Un individual è considerato empty building se vale tutto quanto segue: l'indicatore “empty building class is in” è attivo e vale tutto quanto segue: l'indicatore “building” è attivo e l'empty building count è 0. |
| **DR-27 Is Friend of As Subject Count** | Un individual: is friend of as subject count è il numero di is friend of links dell'individual che sono friend of holds. |
| **DR-28 Is Parent of As Subject Count** | Un individual: is parent of as subject count è il numero di is parent of links dell'individual che sono parent of holds. |
| **DR-29 Is Sibling of As Subject Count** | Un individual: is sibling of as subject count è il numero di is sibling of links dell'individual che sono sibling of holds. |
| **DR-30 Is Spouse of As Subject Count** | Un individual: is spouse of as subject count è il numero di is spouse of links dell'individual che sono spouse of holds. |
| **DR-31 Is Friend of As Object Count** | Un individual: is friend of as object count è il numero di is friend of links dell'individual che sono friend of holds. |
| **DR-32 Is Parent of As Object Count** | Un individual: is parent of as object count è il numero di is parent of links dell'individual che sono parent of holds. |
| **DR-33 Is Person by Domain** | Un individual è considerato un person by domain se vale tutto quanto segue: l'indicatore “domain range is on” è attivo e vale almeno una delle seguenti: l'is friend of as subject count è maggiore di 0; l'is parent of as subject count è maggiore di 0; l'is sibling of as subject count è maggiore di 0; l'is spouse of as subject count è maggiore di 0; l'is friend of as object count è maggiore di 0; l'is parent of as object count è maggiore di 0; il has address ha un valore; il has favorite color ha un valore; o l'is juggler, seguito da una stringa vuota ha un valore. |
| **DR-34 Is Person by Subclass** | Un individual è considerato un person by subclass se vale tutto quanto segue: l'indicatore “subclass is on” è attivo e l'indicatore “student” è attivo. |
| **DR-35 Person Class is in** | Un individual: person class is in è vero quando il reasoning collegato è in. |
| **DR-36 Is Person** | Un individual è considerato un person se vale tutto quanto segue: l'indicatore “person class is in” è attivo e vale almeno una delle seguenti: l'indicatore “stated person” è attivo; l'indicatore “person by domain” è attivo; o l'indicatore “person by subclass” è attivo. |
| **DR-37 Teacher Class is in** | Un individual: teacher class is in è vero quando il reasoning collegato è in. |
| **DR-38 Is Teacher** | Un individual è considerato un teacher se vale tutto quanto segue: l'indicatore “teacher class is in” è attivo e l'indicatore “stated teacher” è attivo. |
| **DR-39 Is Bandstand Concluded** | Un individual è considerato bandstand concluded se vale tutto quanto segue: l'indicatore “bandstand” è attivo e l'indicatore “stated bandstand” non è attivo. |
| **DR-40 Is Building Concluded** | Un individual è considerato building concluded se vale tutto quanto segue: l'indicatore “building” è attivo e l'indicatore “stated building” non è attivo. |
| **DR-41 Is Person Concluded** | Un individual è considerato person concluded se vale tutto quanto segue: l'indicatore “person” è attivo e l'indicatore “stated person” non è attivo. |
| **DR-42 Is School Concluded** | Un individual è considerato school concluded se vale tutto quanto segue: l'indicatore “school” è attivo e l'indicatore “stated school” non è attivo. |
| **DR-43 Is Student Concluded** | Un individual è considerato student concluded se vale tutto quanto segue: l'indicatore “student” è attivo e l'indicatore “stated student” non è attivo. |
| **DR-44 Is Teacher Concluded** | Un individual è considerato teacher concluded se vale tutto quanto segue: l'indicatore “teacher” è attivo e l'indicatore “stated teacher” non è attivo. |
| **DR-45 Is Stated Bandstand and in** | Un individual è considerato un stated bandstand and in se vale tutto quanto segue: l'indicatore “stated bandstand” è attivo e l'indicatore “bandstand class is in” è attivo. |
| **DR-46 Is Stated Building and in** | Un individual è considerato un stated building and in se vale tutto quanto segue: l'indicatore “stated building” è attivo e l'indicatore “building class is in” è attivo. |
| **DR-47 Is Stated Person and in** | Un individual è considerato un stated person and in se vale tutto quanto segue: l'indicatore “stated person” è attivo e l'indicatore “person class is in” è attivo. |
| **DR-48 Is Stated School and in** | Un individual è considerato un stated school and in se vale tutto quanto segue: l'indicatore “stated school” è attivo e l'indicatore “school class is in” è attivo. |
| **DR-49 Is Stated Student and in** | Un individual è considerato un stated student and in se vale tutto quanto segue: l'indicatore “stated student” è attivo e l'indicatore “student class is in” è attivo. |
| **DR-50 Is Stated Teacher and in** | Un individual è considerato un stated teacher and in se vale tutto quanto segue: l'indicatore “stated teacher” è attivo e l'indicatore “teacher class is in” è attivo. |
| **DR-51 Conclusion Count** | Un individual: conclusion count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “bandstand concluded” è attivo; l'indicatore “big school” è attivo; l'indicatore “big school student” è attivo; l'indicatore “building concluded” è attivo; l'indicatore “empty building” è attivo; l'indicatore “person concluded” è attivo; l'indicatore “school concluded” è attivo; l'indicatore “student concluded” è attivo; e l'indicatore “teacher concluded” è attivo. |
| **DR-52 Stated Count** | Un individual: stated count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “stated bandstand and in” è attivo; l'indicatore “stated building and in” è attivo; l'indicatore “stated person and in” è attivo; l'indicatore “stated school and in” è attivo; l'indicatore “stated student and in” è attivo; l'indicatore “stated teacher and in” è attivo; il has address ha un valore; il has favorite color ha un valore; il has grade level ha un valore; il has role ha un valore; e l'is juggler, seguito da una stringa vuota ha un valore. |
| **DR-53 Name** | Un is parent of links: name è calcolato come il subject label, seguito da « is parent of », seguito da l'object label. |
| **DR-54 Is Child of is in** | Un is parent of links: is child of is in è vero quando il reasoning collegato è un child of is in. |
| **DR-55 Is Parent of is in** | Un is parent of links: is parent of is in è vero quando il reasoning collegato è un parent of is in. |
| **DR-56 Inverse is on** | Un is parent of links: inverse is on è vero quando il reasoning collegato è on. |
| **DR-57 Is Child of Holds Reversed** | Un is parent of links è considerato child of holds reversed se vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. |
| **DR-58 Is Parent of Holds** | Un is parent of links è considerato un parent of holds se vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; e il subject non è l'object. |
| **DR-59 Is Ancestor of is in** | Un is parent of links: is ancestor of is in è vero quando il reasoning collegato è un ancestor of is in. |
| **DR-60 Subproperty is on** | Un is parent of links: subproperty is on è vero quando il reasoning collegato è on. |
| **DR-61 Is Ancestor of Holds** | Un is parent of links è considerato un ancestor of holds se vale almeno una delle seguenti: vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object o vale tutto quanto segue: l'indicatore “stated as inverse” è attivo; l'indicatore “ancestor of is in” è attivo; l'indicatore “child of is in” è attivo; l'indicatore “parent of is in” è attivo; l'indicatore “inverse is on” è attivo; l'indicatore “subproperty is on” è attivo; e il subject non è l'object. |
| **DR-62 Is Child of is Concluded Reversed** | Un is parent of links è considerato child of is concluded reversed se vale tutto quanto segue: l'indicatore “child of holds reversed” è attivo e l'indicatore “stated as inverse” non è attivo. |
| **DR-63 Is Parent of is Concluded** | Un is parent of links è considerato parent of is concluded se vale tutto quanto segue: l'indicatore “parent of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-64 Is Parent of Meets is Spouse of Count** | Un is parent of links: is parent of meets is spouse of count è il numero di is spouse of links collegati a l'is parent of links. |
| **DR-65 Disjoint is on** | Un is parent of links: disjoint is on è vero quando il reasoning collegato è on. |
| **DR-66 Is Parent of Clashes is Spouse of** | Un is parent of links è considerato un parent of clashes is spouse of se vale tutto quanto segue: l'indicatore “disjoint is on” è attivo; l'indicatore “parent of holds” è attivo; e l'is parent of meets is spouse of count è maggiore di 0. |
| **DR-67 Subject Label** | Un is parent of links: subject label è il name del subject collegato. |
| **DR-68 Object Label** | Un is parent of links: object label è il name del object collegato. |
| **DR-69 Is Child of is Stated and in** | Un is parent of links è considerato un child of is stated and in se vale tutto quanto segue: l'indicatore “stated as inverse” è attivo e l'indicatore “child of is in” è attivo. |
| **DR-70 Is Parent of is Stated and in** | Un is parent of links è considerato un parent of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “parent of is in” è attivo. |
| **DR-71 Conclusion Count** | Un is parent of links: conclusion count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is concluded reversed” è attivo e l'indicatore “parent of is concluded” è attivo. |
| **DR-72 Contradiction Count** | Il campo “contradiction count” dell'is parent of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “parent of clashes is spouse of” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-73 Stated Count** | Un is parent of links: stated count è calcolato come il numero delle seguenti condizioni soddisfatte: l'indicatore “child of is stated and in” è attivo e l'indicatore “parent of is stated and in” è attivo. |
| **DR-74 Name** | Un is friend of links: name è calcolato come il subject label, seguito da « is friend of », seguito da l'object label. |
| **DR-75 Is Friend of is in** | Un is friend of links: is friend of is in è vero quando il reasoning collegato è un friend of is in. |
| **DR-76 Is Friend of Stated Here** | Un is friend of links è considerato un friend of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. |
| **DR-77 Symmetric is on** | Un is friend of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-78 Is Friend of Holds Reversed** | Un is friend of links è considerato friend of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “friend of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-79 Is Friend of From is Friend of Links Reversed Count** | Un is friend of links: is friend of from is friend of links reversed count è il numero di is friend of links collegati a l'is friend of links. |
| **DR-80 Is Friend of Holds** | Un is friend of links è considerato un friend of holds se vale almeno una delle seguenti: l'indicatore “friend of stated here” è attivo o l'is friend of from is friend of links reversed count è maggiore di 0. |
| **DR-81 Is Friend of is Concluded** | Un is friend of links è considerato friend of is concluded se vale tutto quanto segue: l'indicatore “friend of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-82 Subject Label** | Un is friend of links: subject label è il name del subject collegato. |
| **DR-83 Object Label** | Un is friend of links: object label è il name del object collegato. |
| **DR-84 Is Friend of is Stated and in** | Un is friend of links è considerato un friend of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “friend of is in” è attivo. |
| **DR-85 Conclusion Count** | Il campo “conclusion count” dell'is friend of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “friend of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-86 Stated Count** | Il campo “stated count” dell'is friend of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “friend of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-87 Name** | Un is spouse of links: name è calcolato come il subject label, seguito da « is spouse of », seguito da l'object label. |
| **DR-88 Is Spouse of is in** | Un is spouse of links: is spouse of is in è vero quando il reasoning collegato è un spouse of is in. |
| **DR-89 Is Spouse of Stated Here** | Un is spouse of links è considerato un spouse of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. |
| **DR-90 Symmetric is on** | Un is spouse of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-91 Is Spouse of Holds Reversed** | Un is spouse of links è considerato spouse of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “spouse of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-92 Is Spouse of From is Spouse of Links Reversed Count** | Un is spouse of links: is spouse of from is spouse of links reversed count è il numero di is spouse of links collegati a l'is spouse of links. |
| **DR-93 Is Spouse of Holds** | Un is spouse of links è considerato un spouse of holds se vale almeno una delle seguenti: l'indicatore “spouse of stated here” è attivo o l'is spouse of from is spouse of links reversed count è maggiore di 0. |
| **DR-94 Is Spouse of is Concluded** | Un is spouse of links è considerato spouse of is concluded se vale tutto quanto segue: l'indicatore “spouse of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-95 Subject Label** | Un is spouse of links: subject label è il name del subject collegato. |
| **DR-96 Object Label** | Un is spouse of links: object label è il name del object collegato. |
| **DR-97 Is Spouse of is Stated and in** | Un is spouse of links è considerato un spouse of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “spouse of is in” è attivo. |
| **DR-98 Conclusion Count** | Il campo “conclusion count” dell'is spouse of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “spouse of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-99 Stated Count** | Il campo “stated count” dell'is spouse of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “spouse of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-100 Name** | Un attends link: name è calcolato come il subject label, seguito da « attends », seguito da l'object label. |
| **DR-101 Attends is in** | Un attends link: attends is in è vero quando il reasoning collegato è in. |
| **DR-102 Attends Holds** | Un attends link è considerato come soddisfacente: holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. |
| **DR-103 Subject is Student** | Un attends link: subject is student è vero quando il subject collegato è un student. |
| **DR-104 Object is Big School** | Un attends link: object is big school è vero quando il object collegato è un big school. |
| **DR-105 Attends is Concluded** | Un attends link è considerato come soddisfacente: is concluded se vale tutto quanto segue: l'indicatore “attends holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-106 Subject Label** | Un attends link: subject label è il name del subject collegato. |
| **DR-107 Object Label** | Un attends link: object label è il name del object collegato. |
| **DR-108 Attends is Stated and in** | Un attends link è considerato come soddisfacente: is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “attends is in” è attivo. |
| **DR-109 Conclusion Count** | Il campo “conclusion count” dell'attends link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “attends is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-110 Stated Count** | Il campo “stated count” dell'attends link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “attends is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-111 Name** | Un is grandparent of links: name è calcolato come il subject label, seguito da « is grandparent of », seguito da l'object label. |
| **DR-112 Is Grandparent of is in** | Un is grandparent of links: is grandparent of is in è vero quando il reasoning collegato è un grandparent of is in. |
| **DR-113 Is Grandparent of Stated Here** | Un is grandparent of links è considerato un grandparent of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. |
| **DR-114 Is Grandparent of From is Grandparent of Paths Count** | Un is grandparent of links: is grandparent of from is grandparent of paths count è il numero di is grandparent of paths collegati a l'is grandparent of links. |
| **DR-115 Is Grandparent of Holds** | Un is grandparent of links è considerato un grandparent of holds se vale almeno una delle seguenti: l'indicatore “grandparent of stated here” è attivo o l'is grandparent of from is grandparent of paths count è maggiore di 0. |
| **DR-116 Is Grandparent of is Concluded** | Un is grandparent of links è considerato grandparent of is concluded se vale tutto quanto segue: l'indicatore “grandparent of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-117 Subject Label** | Un is grandparent of links: subject label è il name del subject collegato. |
| **DR-118 Object Label** | Un is grandparent of links: object label è il name del object collegato. |
| **DR-119 Is Grandparent of is Stated and in** | Un is grandparent of links è considerato un grandparent of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “grandparent of is in” è attivo. |
| **DR-120 Conclusion Count** | Il campo “conclusion count” dell'is grandparent of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “grandparent of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-121 Stated Count** | Il campo “stated count” dell'is grandparent of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “grandparent of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-122 Name** | Un is sibling of links: name è calcolato come il subject label, seguito da « is sibling of », seguito da l'object label. |
| **DR-123 Is Sibling of is in** | Un is sibling of links: is sibling of is in è vero quando il reasoning collegato è un sibling of is in. |
| **DR-124 Is Sibling of Stated Here** | Un is sibling of links è considerato un sibling of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. |
| **DR-125 Symmetric is on** | Un is sibling of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-126 Is Sibling of Holds Reversed** | Un is sibling of links è considerato sibling of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “sibling of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-127 Is Sibling of From is Sibling of Links Reversed Count** | Un is sibling of links: is sibling of from is sibling of links reversed count è il numero di is sibling of links collegati a l'is sibling of links. |
| **DR-128 Is Sibling of Holds** | Un is sibling of links è considerato un sibling of holds se vale almeno una delle seguenti: l'indicatore “sibling of stated here” è attivo o l'is sibling of from is sibling of links reversed count è maggiore di 0. |
| **DR-129 Is Sibling of is Concluded** | Un is sibling of links è considerato sibling of is concluded se vale tutto quanto segue: l'indicatore “sibling of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-130 Subject Label** | Un is sibling of links: subject label è il name del subject collegato. |
| **DR-131 Object Label** | Un is sibling of links: object label è il name del object collegato. |
| **DR-132 Is Sibling of is Stated and in** | Un is sibling of links è considerato un sibling of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “sibling of is in” è attivo. |
| **DR-133 Conclusion Count** | Il campo “conclusion count” dell'is sibling of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “sibling of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-134 Stated Count** | Il campo “stated count” dell'is sibling of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “sibling of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-135 Name** | Un is ancestor of links: name è calcolato come il subject label, seguito da « is ancestor of », seguito da l'object label. |
| **DR-136 Is Ancestor of is in** | Un is ancestor of links: is ancestor of is in è vero quando il reasoning collegato è un ancestor of is in. |
| **DR-137 Is Ancestor of Stated Here** | Un is ancestor of links è considerato un ancestor of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. |
| **DR-138 Is Ancestor of From is Parent of Links Count** | Un is ancestor of links: is ancestor of from is parent of links count è il numero di is parent of links collegati a l'is ancestor of links. |
| **DR-139 Holds Directly** | Un is ancestor of links è considerato come soddisfacente: directly se vale almeno una delle seguenti: l'indicatore “ancestor of stated here” è attivo o l'is ancestor of from is parent of links count è maggiore di 0. |
| **DR-140 Is Ancestor of Reach Count** | Un is ancestor of links: is ancestor of reach count è il numero di vw is ancestor of links closure where holds directly collegati a l'is ancestor of links. |
| **DR-141 Transitive is on** | Un is ancestor of links: transitive is on è vero quando il reasoning collegato è on. |
| **DR-142 Is Ancestor of Holds** | Un is ancestor of links è considerato un ancestor of holds se vale almeno una delle seguenti: l'indicatore “holds directly” è attivo o vale tutto quanto segue: l'indicatore “transitive is on” è attivo e l'is ancestor of reach count è maggiore di 0. |
| **DR-143 Is Ancestor of is Concluded** | Un is ancestor of links è considerato ancestor of is concluded se vale tutto quanto segue: l'indicatore “ancestor of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-144 Subject Label** | Un is ancestor of links: subject label è il name del subject collegato. |
| **DR-145 Object Label** | Un is ancestor of links: object label è il name del object collegato. |
| **DR-146 Is Ancestor of is Stated and in** | Un is ancestor of links è considerato un ancestor of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “ancestor of is in” è attivo. |
| **DR-147 Conclusion Count** | Il campo “conclusion count” dell'is ancestor of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “ancestor of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-148 Stated Count** | Il campo “stated count” dell'is ancestor of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “ancestor of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-149 Name** | Un is classmate of links: name è calcolato come il subject label, seguito da « is classmate of », seguito da l'object label. |
| **DR-150 Is Classmate of is in** | Un is classmate of links: is classmate of is in è vero quando il reasoning collegato è un classmate of is in. |
| **DR-151 Is Classmate of Stated Here** | Un is classmate of links è considerato un classmate of stated here se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. |
| **DR-152 Symmetric is on** | Un is classmate of links: symmetric is on è vero quando il reasoning collegato è on. |
| **DR-153 Is Classmate of Holds Reversed** | Un is classmate of links è considerato classmate of holds reversed se vale tutto quanto segue: l'indicatore “stated” è attivo; l'indicatore “classmate of is in” è attivo; l'indicatore “symmetric is on” è attivo; e il subject non è l'object. |
| **DR-154 Is Classmate of From is Classmate of Links Reversed Count** | Un is classmate of links: is classmate of from is classmate of links reversed count è il numero di is classmate of links collegati a l'is classmate of links. |
| **DR-155 Is Classmate of Holds** | Un is classmate of links è considerato un classmate of holds se vale almeno una delle seguenti: l'indicatore “classmate of stated here” è attivo o l'is classmate of from is classmate of links reversed count è maggiore di 0. |
| **DR-156 Is Classmate of is Concluded** | Un is classmate of links è considerato classmate of is concluded se vale tutto quanto segue: l'indicatore “classmate of holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-157 Subject Label** | Un is classmate of links: subject label è il name del subject collegato. |
| **DR-158 Object Label** | Un is classmate of links: object label è il name del object collegato. |
| **DR-159 Is Classmate of is Stated and in** | Un is classmate of links è considerato un classmate of is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “classmate of is in” è attivo. |
| **DR-160 Conclusion Count** | Il campo “conclusion count” dell'is classmate of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “classmate of is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-161 Stated Count** | Il campo “stated count” dell'is classmate of links è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “classmate of is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-162 Name** | Un plays at link: name è calcolato come il subject label, seguito da « plays at », seguito da l'object label. |
| **DR-163 Plays At is in** | Un plays at link: plays at is in è vero quando il reasoning collegato è in. |
| **DR-164 Plays At Holds** | Un plays at link è considerato come soddisfacente: at holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. |
| **DR-165 Plays At is Concluded** | Un plays at link è considerato come soddisfacente: at is concluded se vale tutto quanto segue: l'indicatore “plays at holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-166 Subject Label** | Un plays at link: subject label è il name del subject collegato. |
| **DR-167 Object Label** | Un plays at link: object label è il name del object collegato. |
| **DR-168 Plays At is Stated and in** | Un plays at link è considerato come soddisfacente: at is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “plays at is in” è attivo. |
| **DR-169 Conclusion Count** | Il campo “conclusion count” del plays at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “plays at is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-170 Stated Count** | Il campo “stated count” del plays at link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “plays at is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-171 Name** | Un teaches link: name è calcolato come il subject label, seguito da « teaches », seguito da l'object label. |
| **DR-172 Teaches is in** | Un teaches link: teaches is in è vero quando il reasoning collegato è in. |
| **DR-173 Teaches Holds** | Un teaches link è considerato come soddisfacente: holds se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. |
| **DR-174 Teaches is Concluded** | Un teaches link è considerato come soddisfacente: is concluded se vale tutto quanto segue: l'indicatore “teaches holds” è attivo e l'indicatore “stated” non è attivo. |
| **DR-175 Subject Label** | Un teaches link: subject label è il name del subject collegato. |
| **DR-176 Object Label** | Un teaches link: object label è il name del object collegato. |
| **DR-177 Teaches is Stated and in** | Un teaches link è considerato come soddisfacente: is stated and in se vale tutto quanto segue: l'indicatore “stated” è attivo e l'indicatore “teaches is in” è attivo. |
| **DR-178 Conclusion Count** | Il campo “conclusion count” del teaches link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “teaches is concluded” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-179 Stated Count** | Il campo “stated count” del teaches link è determinato secondo la seguente priorità:<br>1. 1, se l'indicatore “teaches is stated and in” è attivo;<br>2. in tutti gli altri casi, 0. |
| **DR-180 World Now** | Un reasoning: world now è calcolato come il numero di secondi da il clock set at a la data e l'ora correnti per il clock speed arrotondato a 0 decimale/i secondi dopo il clock instant se vale tutto quanto segue: l'indicatore “clock is running” è attivo e il clock set at ha un valore, in tutti gli altri casi il clock instant se il clock instant ha un valore, in tutti gli altri casi nessun valore. ⚠︎ meccanica <!-- rulespeak:reword --> |
| **DR-181 Attends Links Conclusion Count** | Un reasoning: attends links conclusion count è il totale di conclusion count tra i attends links collegati a il reasoning. |
| **DR-182 Attends Links Stated Count** | Un reasoning: attends links stated count è il totale di stated count tra i attends links collegati a il reasoning. |
| **DR-183 Individuals Conclusion Count** | Un reasoning: individuals conclusion count è il totale di conclusion count tra i individuals collegati a il reasoning. |
| **DR-184 Individuals Stated Count** | Un reasoning: individuals stated count è il totale di stated count tra i individuals collegati a il reasoning. |
| **DR-185 Is Ancestor of Links Conclusion Count** | Un reasoning: is ancestor of links conclusion count è il totale di conclusion count tra i is ancestor of links collegati a il reasoning. |
| **DR-186 Is Ancestor of Links Stated Count** | Un reasoning: is ancestor of links stated count è il totale di stated count tra i is ancestor of links collegati a il reasoning. |
| **DR-187 Is Classmate of Links Conclusion Count** | Un reasoning: is classmate of links conclusion count è il totale di conclusion count tra i is classmate of links collegati a il reasoning. |
| **DR-188 Is Classmate of Links Stated Count** | Un reasoning: is classmate of links stated count è il totale di stated count tra i is classmate of links collegati a il reasoning. |
| **DR-189 Is Friend of Links Conclusion Count** | Un reasoning: is friend of links conclusion count è il totale di conclusion count tra i is friend of links collegati a il reasoning. |
| **DR-190 Is Friend of Links Stated Count** | Un reasoning: is friend of links stated count è il totale di stated count tra i is friend of links collegati a il reasoning. |
| **DR-191 Is Grandparent of Links Conclusion Count** | Un reasoning: is grandparent of links conclusion count è il totale di conclusion count tra i is grandparent of links collegati a il reasoning. |
| **DR-192 Is Grandparent of Links Stated Count** | Un reasoning: is grandparent of links stated count è il totale di stated count tra i is grandparent of links collegati a il reasoning. |
| **DR-193 Is Parent of Links Conclusion Count** | Un reasoning: is parent of links conclusion count è il totale di conclusion count tra i is parent of links collegati a il reasoning. |
| **DR-194 Is Parent of Links Contradiction Count** | Un reasoning: is parent of links contradiction count è il totale di contradiction count tra i is parent of links collegati a il reasoning. |
| **DR-195 Is Parent of Links Stated Count** | Un reasoning: is parent of links stated count è il totale di stated count tra i is parent of links collegati a il reasoning. |
| **DR-196 Is Sibling of Links Conclusion Count** | Un reasoning: is sibling of links conclusion count è il totale di conclusion count tra i is sibling of links collegati a il reasoning. |
| **DR-197 Is Sibling of Links Stated Count** | Un reasoning: is sibling of links stated count è il totale di stated count tra i is sibling of links collegati a il reasoning. |
| **DR-198 Is Spouse of Links Conclusion Count** | Un reasoning: is spouse of links conclusion count è il totale di conclusion count tra i is spouse of links collegati a il reasoning. |
| **DR-199 Is Spouse of Links Stated Count** | Un reasoning: is spouse of links stated count è il totale di stated count tra i is spouse of links collegati a il reasoning. |
| **DR-200 Plays At Links Conclusion Count** | Un reasoning: plays at links conclusion count è il totale di conclusion count tra i plays at links collegati a il reasoning. |
| **DR-201 Plays At Links Stated Count** | Un reasoning: plays at links stated count è il totale di stated count tra i plays at links collegati a il reasoning. |
| **DR-202 Teaches Links Conclusion Count** | Un reasoning: teaches links conclusion count è il totale di conclusion count tra i teaches links collegati a il reasoning. |
| **DR-203 Teaches Links Stated Count** | Un reasoning: teaches links stated count è il totale di stated count tra i teaches links collegati a il reasoning. |
| **DR-204 Bandstand Member Count** | Un reasoning: bandstand member count è il numero di individuals del reasoning che sono bandstand. |
| **DR-205 Big School Member Count** | Un reasoning: big school member count è il numero di individuals del reasoning che sono big school. |
| **DR-206 Big School Student Member Count** | Un reasoning: big school student member count è il numero di individuals del reasoning che sono big school student. |
| **DR-207 Building Member Count** | Un reasoning: building member count è il numero di individuals del reasoning che sono building. |
| **DR-208 Empty Building Member Count** | Un reasoning: empty building member count è il numero di individuals del reasoning che sono empty building. |
| **DR-209 Person Member Count** | Un reasoning: person member count è il numero di individuals del reasoning che sono person. |
| **DR-210 School Member Count** | Un reasoning: school member count è il numero di individuals del reasoning che sono school. |
| **DR-211 Student Member Count** | Un reasoning: student member count è il numero di individuals del reasoning che sono student. |
| **DR-212 Teacher Member Count** | Un reasoning: teacher member count è il numero di individuals del reasoning che sono teacher. |
| **DR-213 Count of Stated Facts** | Un reasoning: count of stated facts è calcolato come l'attends links stated count più l'individuals stated count più l'is ancestor of links stated count più l'is classmate of links stated count più l'is friend of links stated count più l'is grandparent of links stated count più l'is parent of links stated count più l'is sibling of links stated count più l'is spouse of links stated count più il plays at links stated count più il teaches links stated count. |
| **DR-214 Count of Conclusions** | Un reasoning: count of conclusions è calcolato come l'attends links conclusion count più l'individuals conclusion count più l'is ancestor of links conclusion count più l'is classmate of links conclusion count più l'is friend of links conclusion count più l'is grandparent of links conclusion count più l'is parent of links conclusion count più l'is sibling of links conclusion count più l'is spouse of links conclusion count più il plays at links conclusion count più il teaches links conclusion count. |
| **DR-215 Count of Contradictions** | Un reasoning: count of contradictions è uguale a is parent of links contradiction count. |
| **DR-216 Count of Violations** | Un reasoning: count of violations è calcolato come 0. |
| **DR-217 Is Consistent** | Un reasoning è considerato consistent se vale tutto quanto segue: il count of contradictions è 0 e il count of violations è 0. |
| **DR-218 Name** | Un is grandparent of paths: name è calcolato come il path start label, seguito da « is grandparent of », seguito da il path end label, seguito da « through », seguito da il middle label. |
| **DR-219 Path Start** | Un is grandparent of paths: path start è il subject del upper collegato. |
| **DR-220 Middle** | Un is grandparent of paths: middle è il object del upper collegato. |
| **DR-221 Lower Start** | Un is grandparent of paths: lower start è il subject del lower collegato. |
| **DR-222 Path End** | Un is grandparent of paths: path end è il object del lower collegato. |
| **DR-223 Upper Holds** | Un is grandparent of paths: upper holds è vero quando il upper collegato è un parent of holds. |
| **DR-224 Lower Holds** | Un is grandparent of paths: lower holds è vero quando il lower collegato è un parent of holds. |
| **DR-225 Meets** | Un is grandparent of paths è considerato come soddisfacente: se vale tutto quanto segue: il middle è il lower start e il path start non è il path end. |
| **DR-226 Chain is on** | Un is grandparent of paths: chain is on è vero quando il reasoning collegato è on. |
| **DR-227 Holds** | Un is grandparent of paths è considerato come soddisfacente: se vale tutto quanto segue: l'indicatore “meets” è attivo; l'indicatore “chain is on” è attivo; l'indicatore “upper holds” è attivo; e l'indicatore “lower holds” è attivo. |
| **DR-228 Is Grandparent of is in** | Un is grandparent of paths: is grandparent of is in è vero quando il reasoning collegato è un grandparent of is in. |
| **DR-229 Is Grandparent of Holds** | Un is grandparent of paths è considerato un grandparent of holds se vale tutto quanto segue: l'indicatore “holds” è attivo e l'indicatore “grandparent of is in” è attivo. |
| **DR-230 Path Start Label** | Un is grandparent of paths: path start label è il subject label del upper collegato. |
| **DR-231 Middle Label** | Un is grandparent of paths: middle label è il object label del upper collegato. |
| **DR-232 Path End Label** | Un is grandparent of paths: path end label è il object label del lower collegato. |

## 5 Tracciabilità allo schema

_La colonna espressione è la definizione della regola in notazione Documentazione —
la stessa logica che il libro delle regole memorizza, scritta per un lettore di business._

| Elemento dello schema | Tipo | Espressione |
|----------------|------|------------|
| **Individuals.Name** | formula | `If(Label = "", IndividualId, Label)` |
| **Individuals.BandstandClassIsIn** | ricerca | `Lookup(Reasoning.BandstandClassIsIn via Reasoning)` |
| **Individuals.IsBandstand** | formula | `If(And(BandstandClassIsIn, IsStatedBandstand), True())` |
| **Individuals.AttendsAsObjectCount** | aggregato | `Count(AttendsLinks via Object)` |
| **Individuals.DomainRangeIsOn** | ricerca | `Lookup(Reasoning.DomainRangeIsOn via Reasoning)` |
| **Individuals.IsSchoolByDomain** | formula | `And(DomainRangeIsOn, AttendsAsObjectCount > 0)` |
| **Individuals.SchoolClassIsIn** | ricerca | `Lookup(Reasoning.SchoolClassIsIn via Reasoning)` |
| **Individuals.IsSchool** | formula | `If(And(SchoolClassIsIn, Or(IsStatedSchool, IsSchoolByDomain)), True())` |
| **Individuals.AttendsAsSubjectCount** | aggregato | `Count(AttendsLinks via Subject)` |
| **Individuals.IsStudentByDomain** | formula | `And(DomainRangeIsOn, Or(AttendsAsSubjectCount > 0, HasGradeLevel <> "", HasRole <> ""))` |
| **Individuals.StudentClassIsIn** | ricerca | `Lookup(Reasoning.StudentClassIsIn via Reasoning)` |
| **Individuals.IsStudent** | formula | `If(And(StudentClassIsIn, Or(IsStatedStudent, IsStudentByDomain)), True())` |
| **Individuals.BigSchoolMinSize** | ricerca | `Lookup(Reasoning.BigSchoolMinSize via Reasoning)` |
| **Individuals.BigSchoolCount** | aggregato | `Count(AttendsLinks via Object)` |
| **Individuals.BigSchoolClassIsIn** | ricerca | `Lookup(Reasoning.BigSchoolClassIsIn via Reasoning)` |
| **Individuals.IsBigSchool** | formula | `If(And(BigSchoolClassIsIn, And(IsSchool, BigSchoolCount >= BigSchoolMinSize)), True())` |
| **Individuals.BigSchoolStudentCount** | aggregato | `Count(AttendsLinks via Subject)` |
| **Individuals.BigSchoolStudentClassIsIn** | ricerca | `Lookup(Reasoning.BigSchoolStudentClassIsIn via Reasoning)` |
| **Individuals.IsBigSchoolStudent** | formula | `If(And(BigSchoolStudentClassIsIn, BigSchoolStudentCount > 0), True())` |
| **Individuals.SubclassIsOn** | ricerca | `Lookup(Reasoning.SubclassIsOn via Reasoning)` |
| **Individuals.IsBuildingBySubclass** | formula | `And(SubclassIsOn, IsSchool)` |
| **Individuals.BuildingClassIsIn** | ricerca | `Lookup(Reasoning.BuildingClassIsIn via Reasoning)` |
| **Individuals.IsBuilding** | formula | `If(And(BuildingClassIsIn, Or(IsStatedBuilding, IsBuildingBySubclass)), True())` |
| **Individuals.EmptyBuildingCount** | aggregato | `Count(AttendsLinks via Object)` |
| **Individuals.EmptyBuildingClassIsIn** | ricerca | `Lookup(Reasoning.EmptyBuildingClassIsIn via Reasoning)` |
| **Individuals.IsEmptyBuilding** | formula | `If(And(EmptyBuildingClassIsIn, And(IsBuilding, EmptyBuildingCount = 0)), True())` |
| **Individuals.IsFriendOfAsSubjectCount** | aggregato | `Count(IsFriendOfLinks via Subject)` |
| **Individuals.IsParentOfAsSubjectCount** | aggregato | `Count(IsParentOfLinks via Subject)` |
| **Individuals.IsSiblingOfAsSubjectCount** | aggregato | `Count(IsSiblingOfLinks via Subject)` |
| **Individuals.IsSpouseOfAsSubjectCount** | aggregato | `Count(IsSpouseOfLinks via Subject)` |
| **Individuals.IsFriendOfAsObjectCount** | aggregato | `Count(IsFriendOfLinks via Object)` |
| **Individuals.IsParentOfAsObjectCount** | aggregato | `Count(IsParentOfLinks via Object)` |
| **Individuals.IsPersonByDomain** | formula | `And(DomainRangeIsOn, Or(IsFriendOfAsSubjectCount > 0, IsParentOfAsSubjectCount > 0, IsSiblingOfAsSubjectCount > 0, IsSpouseOfAsSubjectCount > 0, IsFriendOfAsObjectCount > 0, IsParentOfAsObjectCount > 0, HasAddress <> "", HasFavoriteColor <> "", Concat(IsJuggler, "") <> ""))` |
| **Individuals.IsPersonBySubclass** | formula | `And(SubclassIsOn, IsStudent)` |
| **Individuals.PersonClassIsIn** | ricerca | `Lookup(Reasoning.PersonClassIsIn via Reasoning)` |
| **Individuals.IsPerson** | formula | `If(And(PersonClassIsIn, Or(IsStatedPerson, IsPersonByDomain, IsPersonBySubclass)), True())` |
| **Individuals.TeacherClassIsIn** | ricerca | `Lookup(Reasoning.TeacherClassIsIn via Reasoning)` |
| **Individuals.IsTeacher** | formula | `If(And(TeacherClassIsIn, IsStatedTeacher), True())` |
| **Individuals.IsBandstandConcluded** | formula | `If(And(IsBandstand, Not(IsStatedBandstand)), True())` |
| **Individuals.IsBuildingConcluded** | formula | `If(And(IsBuilding, Not(IsStatedBuilding)), True())` |
| **Individuals.IsPersonConcluded** | formula | `If(And(IsPerson, Not(IsStatedPerson)), True())` |
| **Individuals.IsSchoolConcluded** | formula | `If(And(IsSchool, Not(IsStatedSchool)), True())` |
| **Individuals.IsStudentConcluded** | formula | `If(And(IsStudent, Not(IsStatedStudent)), True())` |
| **Individuals.IsTeacherConcluded** | formula | `If(And(IsTeacher, Not(IsStatedTeacher)), True())` |
| **Individuals.IsStatedBandstandAndIn** | formula | `And(IsStatedBandstand, BandstandClassIsIn)` |
| **Individuals.IsStatedBuildingAndIn** | formula | `And(IsStatedBuilding, BuildingClassIsIn)` |
| **Individuals.IsStatedPersonAndIn** | formula | `And(IsStatedPerson, PersonClassIsIn)` |
| **Individuals.IsStatedSchoolAndIn** | formula | `And(IsStatedSchool, SchoolClassIsIn)` |
| **Individuals.IsStatedStudentAndIn** | formula | `And(IsStatedStudent, StudentClassIsIn)` |
| **Individuals.IsStatedTeacherAndIn** | formula | `And(IsStatedTeacher, TeacherClassIsIn)` |
| **Individuals.ConclusionCount** | formula | `If(IsBandstandConcluded, 1, 0) + If(IsBigSchool, 1, 0) + If(IsBigSchoolStudent, 1, 0) + If(IsBuildingConcluded, 1, 0) + If(IsEmptyBuilding, 1, 0) + If(IsPersonConcluded, 1, 0) + If(IsSchoolConcluded, 1, 0) + If(IsStudentConcluded, 1, 0) + If(IsTeacherConcluded, 1, 0)` |
| **Individuals.StatedCount** | formula | `If(IsStatedBandstandAndIn, 1, 0) + If(IsStatedBuildingAndIn, 1, 0) + If(IsStatedPersonAndIn, 1, 0) + If(IsStatedSchoolAndIn, 1, 0) + If(IsStatedStudentAndIn, 1, 0) + If(IsStatedTeacherAndIn, 1, 0) + If(HasAddress <> "", 1, 0) + If(HasFavoriteColor <> "", 1, 0) + If(HasGradeLevel <> "", 1, 0) + If(HasRole <> "", 1, 0) + If(Concat(IsJuggler, "") <> "", 1, 0)` |
| **IsParentOfLinks.Name** | formula | `Concat(SubjectLabel, " is parent of ", ObjectLabel)` |
| **IsParentOfLinks.IsChildOfIsIn** | ricerca | `Lookup(Reasoning.IsChildOfIsIn via Reasoning)` |
| **IsParentOfLinks.IsParentOfIsIn** | ricerca | `Lookup(Reasoning.IsParentOfIsIn via Reasoning)` |
| **IsParentOfLinks.InverseIsOn** | ricerca | `Lookup(Reasoning.InverseIsOn via Reasoning)` |
| **IsParentOfLinks.IsChildOfHoldsReversed** | formula | `If(Or(And(IsStated, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object), And(IsStatedAsInverse, IsChildOfIsIn)), True())` |
| **IsParentOfLinks.IsParentOfHolds** | formula | `If(Or(And(IsStated, IsParentOfIsIn), And(IsStatedAsInverse, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsAncestorOfIsIn** | ricerca | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsParentOfLinks.SubpropertyIsOn** | ricerca | `Lookup(Reasoning.SubpropertyIsOn via Reasoning)` |
| **IsParentOfLinks.IsAncestorOfHolds** | formula | `If(Or(And(IsStated, IsAncestorOfIsIn, IsParentOfIsIn, SubpropertyIsOn, Subject <> Object), And(IsStatedAsInverse, IsAncestorOfIsIn, IsChildOfIsIn, IsParentOfIsIn, InverseIsOn, SubpropertyIsOn, Subject <> Object)), True())` |
| **IsParentOfLinks.IsChildOfIsConcludedReversed** | formula | `If(And(IsChildOfHoldsReversed, Not(IsStatedAsInverse)), True())` |
| **IsParentOfLinks.IsParentOfIsConcluded** | formula | `If(And(IsParentOfHolds, Not(IsStated)), True())` |
| **IsParentOfLinks.IsParentOfMeetsIsSpouseOfCount** | aggregato | `Count(IsSpouseOfLinks via Subject)` |
| **IsParentOfLinks.DisjointIsOn** | ricerca | `Lookup(Reasoning.DisjointIsOn via Reasoning)` |
| **IsParentOfLinks.IsParentOfClashesIsSpouseOf** | formula | `If(And(DisjointIsOn, IsParentOfHolds, IsParentOfMeetsIsSpouseOfCount > 0), True())` |
| **IsParentOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsParentOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsParentOfLinks.IsChildOfIsStatedAndIn** | formula | `And(IsStatedAsInverse, IsChildOfIsIn)` |
| **IsParentOfLinks.IsParentOfIsStatedAndIn** | formula | `And(IsStated, IsParentOfIsIn)` |
| **IsParentOfLinks.ConclusionCount** | formula | `If(IsChildOfIsConcludedReversed, 1, 0) + If(IsParentOfIsConcluded, 1, 0)` |
| **IsParentOfLinks.ContradictionCount** | formula | `If(IsParentOfClashesIsSpouseOf, 1, 0)` |
| **IsParentOfLinks.StatedCount** | formula | `If(IsChildOfIsStatedAndIn, 1, 0) + If(IsParentOfIsStatedAndIn, 1, 0)` |
| **IsFriendOfLinks.Name** | formula | `Concat(SubjectLabel, " is friend of ", ObjectLabel)` |
| **IsFriendOfLinks.IsFriendOfIsIn** | ricerca | `Lookup(Reasoning.IsFriendOfIsIn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfStatedHere** | formula | `If(And(IsStated, IsFriendOfIsIn), True())` |
| **IsFriendOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsFriendOfLinks.IsFriendOfHoldsReversed** | formula | `If(And(IsStated, IsFriendOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsFriendOfLinks.IsFriendOfFromIsFriendOfLinksReversedCount** | aggregato | `Count(IsFriendOfLinks via Object)` |
| **IsFriendOfLinks.IsFriendOfHolds** | formula | `If(Or(IsFriendOfStatedHere, IsFriendOfFromIsFriendOfLinksReversedCount > 0), True())` |
| **IsFriendOfLinks.IsFriendOfIsConcluded** | formula | `If(And(IsFriendOfHolds, Not(IsStated)), True())` |
| **IsFriendOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsFriendOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsFriendOfLinks.IsFriendOfIsStatedAndIn** | formula | `And(IsStated, IsFriendOfIsIn)` |
| **IsFriendOfLinks.ConclusionCount** | formula | `If(IsFriendOfIsConcluded, 1, 0)` |
| **IsFriendOfLinks.StatedCount** | formula | `If(IsFriendOfIsStatedAndIn, 1, 0)` |
| **IsSpouseOfLinks.Name** | formula | `Concat(SubjectLabel, " is spouse of ", ObjectLabel)` |
| **IsSpouseOfLinks.IsSpouseOfIsIn** | ricerca | `Lookup(Reasoning.IsSpouseOfIsIn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfStatedHere** | formula | `If(And(IsStated, IsSpouseOfIsIn), True())` |
| **IsSpouseOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSpouseOfLinks.IsSpouseOfHoldsReversed** | formula | `If(And(IsStated, IsSpouseOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSpouseOfLinks.IsSpouseOfFromIsSpouseOfLinksReversedCount** | aggregato | `Count(IsSpouseOfLinks via Object)` |
| **IsSpouseOfLinks.IsSpouseOfHolds** | formula | `If(Or(IsSpouseOfStatedHere, IsSpouseOfFromIsSpouseOfLinksReversedCount > 0), True())` |
| **IsSpouseOfLinks.IsSpouseOfIsConcluded** | formula | `If(And(IsSpouseOfHolds, Not(IsStated)), True())` |
| **IsSpouseOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsSpouseOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsSpouseOfLinks.IsSpouseOfIsStatedAndIn** | formula | `And(IsStated, IsSpouseOfIsIn)` |
| **IsSpouseOfLinks.ConclusionCount** | formula | `If(IsSpouseOfIsConcluded, 1, 0)` |
| **IsSpouseOfLinks.StatedCount** | formula | `If(IsSpouseOfIsStatedAndIn, 1, 0)` |
| **AttendsLinks.Name** | formula | `Concat(SubjectLabel, " attends ", ObjectLabel)` |
| **AttendsLinks.AttendsIsIn** | ricerca | `Lookup(Reasoning.AttendsIsIn via Reasoning)` |
| **AttendsLinks.AttendsHolds** | formula | `If(And(IsStated, AttendsIsIn), True())` |
| **AttendsLinks.SubjectIsStudent** | ricerca | `Lookup(Individuals.IsStudent via Subject)` |
| **AttendsLinks.ObjectIsBigSchool** | ricerca | `Lookup(Individuals.IsBigSchool via Object)` |
| **AttendsLinks.AttendsIsConcluded** | formula | `If(And(AttendsHolds, Not(IsStated)), True())` |
| **AttendsLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **AttendsLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **AttendsLinks.AttendsIsStatedAndIn** | formula | `And(IsStated, AttendsIsIn)` |
| **AttendsLinks.ConclusionCount** | formula | `If(AttendsIsConcluded, 1, 0)` |
| **AttendsLinks.StatedCount** | formula | `If(AttendsIsStatedAndIn, 1, 0)` |
| **IsGrandparentOfLinks.Name** | formula | `Concat(SubjectLabel, " is grandparent of ", ObjectLabel)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsIn** | ricerca | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfLinks.IsGrandparentOfStatedHere** | formula | `If(And(IsStated, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfFromIsGrandparentOfPathsCount** | aggregato | `Count(IsGrandparentOfPaths via PathStart)` |
| **IsGrandparentOfLinks.IsGrandparentOfHolds** | formula | `If(Or(IsGrandparentOfStatedHere, IsGrandparentOfFromIsGrandparentOfPathsCount > 0), True())` |
| **IsGrandparentOfLinks.IsGrandparentOfIsConcluded** | formula | `If(And(IsGrandparentOfHolds, Not(IsStated)), True())` |
| **IsGrandparentOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsGrandparentOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsGrandparentOfLinks.IsGrandparentOfIsStatedAndIn** | formula | `And(IsStated, IsGrandparentOfIsIn)` |
| **IsGrandparentOfLinks.ConclusionCount** | formula | `If(IsGrandparentOfIsConcluded, 1, 0)` |
| **IsGrandparentOfLinks.StatedCount** | formula | `If(IsGrandparentOfIsStatedAndIn, 1, 0)` |
| **IsSiblingOfLinks.Name** | formula | `Concat(SubjectLabel, " is sibling of ", ObjectLabel)` |
| **IsSiblingOfLinks.IsSiblingOfIsIn** | ricerca | `Lookup(Reasoning.IsSiblingOfIsIn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfStatedHere** | formula | `If(And(IsStated, IsSiblingOfIsIn), True())` |
| **IsSiblingOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsSiblingOfLinks.IsSiblingOfHoldsReversed** | formula | `If(And(IsStated, IsSiblingOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsSiblingOfLinks.IsSiblingOfFromIsSiblingOfLinksReversedCount** | aggregato | `Count(IsSiblingOfLinks via Object)` |
| **IsSiblingOfLinks.IsSiblingOfHolds** | formula | `If(Or(IsSiblingOfStatedHere, IsSiblingOfFromIsSiblingOfLinksReversedCount > 0), True())` |
| **IsSiblingOfLinks.IsSiblingOfIsConcluded** | formula | `If(And(IsSiblingOfHolds, Not(IsStated)), True())` |
| **IsSiblingOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsSiblingOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsSiblingOfLinks.IsSiblingOfIsStatedAndIn** | formula | `And(IsStated, IsSiblingOfIsIn)` |
| **IsSiblingOfLinks.ConclusionCount** | formula | `If(IsSiblingOfIsConcluded, 1, 0)` |
| **IsSiblingOfLinks.StatedCount** | formula | `If(IsSiblingOfIsStatedAndIn, 1, 0)` |
| **IsAncestorOfLinks.Name** | formula | `Concat(SubjectLabel, " is ancestor of ", ObjectLabel)` |
| **IsAncestorOfLinks.IsAncestorOfIsIn** | ricerca | `Lookup(Reasoning.IsAncestorOfIsIn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfStatedHere** | formula | `If(And(IsStated, IsAncestorOfIsIn), True())` |
| **IsAncestorOfLinks.IsAncestorOfFromIsParentOfLinksCount** | aggregato | `Count(IsParentOfLinks via Subject)` |
| **IsAncestorOfLinks.HoldsDirectly** | formula | `If(Or(IsAncestorOfStatedHere, IsAncestorOfFromIsParentOfLinksCount > 0), True())` |
| **IsAncestorOfLinks.IsAncestorOfReachCount** | aggregato | `Count(vw_is_ancestor_of_links_closure_where_holds_directly via FromId)` |
| **IsAncestorOfLinks.TransitiveIsOn** | ricerca | `Lookup(Reasoning.TransitiveIsOn via Reasoning)` |
| **IsAncestorOfLinks.IsAncestorOfHolds** | formula | `If(Or(HoldsDirectly, And(TransitiveIsOn, IsAncestorOfReachCount > 0)), True())` |
| **IsAncestorOfLinks.IsAncestorOfIsConcluded** | formula | `If(And(IsAncestorOfHolds, Not(IsStated)), True())` |
| **IsAncestorOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsAncestorOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsAncestorOfLinks.IsAncestorOfIsStatedAndIn** | formula | `And(IsStated, IsAncestorOfIsIn)` |
| **IsAncestorOfLinks.ConclusionCount** | formula | `If(IsAncestorOfIsConcluded, 1, 0)` |
| **IsAncestorOfLinks.StatedCount** | formula | `If(IsAncestorOfIsStatedAndIn, 1, 0)` |
| **IsClassmateOfLinks.Name** | formula | `Concat(SubjectLabel, " is classmate of ", ObjectLabel)` |
| **IsClassmateOfLinks.IsClassmateOfIsIn** | ricerca | `Lookup(Reasoning.IsClassmateOfIsIn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfStatedHere** | formula | `If(And(IsStated, IsClassmateOfIsIn), True())` |
| **IsClassmateOfLinks.SymmetricIsOn** | ricerca | `Lookup(Reasoning.SymmetricIsOn via Reasoning)` |
| **IsClassmateOfLinks.IsClassmateOfHoldsReversed** | formula | `If(And(IsStated, IsClassmateOfIsIn, SymmetricIsOn, Subject <> Object), True())` |
| **IsClassmateOfLinks.IsClassmateOfFromIsClassmateOfLinksReversedCount** | aggregato | `Count(IsClassmateOfLinks via Object)` |
| **IsClassmateOfLinks.IsClassmateOfHolds** | formula | `If(Or(IsClassmateOfStatedHere, IsClassmateOfFromIsClassmateOfLinksReversedCount > 0), True())` |
| **IsClassmateOfLinks.IsClassmateOfIsConcluded** | formula | `If(And(IsClassmateOfHolds, Not(IsStated)), True())` |
| **IsClassmateOfLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **IsClassmateOfLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **IsClassmateOfLinks.IsClassmateOfIsStatedAndIn** | formula | `And(IsStated, IsClassmateOfIsIn)` |
| **IsClassmateOfLinks.ConclusionCount** | formula | `If(IsClassmateOfIsConcluded, 1, 0)` |
| **IsClassmateOfLinks.StatedCount** | formula | `If(IsClassmateOfIsStatedAndIn, 1, 0)` |
| **PlaysAtLinks.Name** | formula | `Concat(SubjectLabel, " plays at ", ObjectLabel)` |
| **PlaysAtLinks.PlaysAtIsIn** | ricerca | `Lookup(Reasoning.PlaysAtIsIn via Reasoning)` |
| **PlaysAtLinks.PlaysAtHolds** | formula | `If(And(IsStated, PlaysAtIsIn), True())` |
| **PlaysAtLinks.PlaysAtIsConcluded** | formula | `If(And(PlaysAtHolds, Not(IsStated)), True())` |
| **PlaysAtLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **PlaysAtLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **PlaysAtLinks.PlaysAtIsStatedAndIn** | formula | `And(IsStated, PlaysAtIsIn)` |
| **PlaysAtLinks.ConclusionCount** | formula | `If(PlaysAtIsConcluded, 1, 0)` |
| **PlaysAtLinks.StatedCount** | formula | `If(PlaysAtIsStatedAndIn, 1, 0)` |
| **TeachesLinks.Name** | formula | `Concat(SubjectLabel, " teaches ", ObjectLabel)` |
| **TeachesLinks.TeachesIsIn** | ricerca | `Lookup(Reasoning.TeachesIsIn via Reasoning)` |
| **TeachesLinks.TeachesHolds** | formula | `If(And(IsStated, TeachesIsIn), True())` |
| **TeachesLinks.TeachesIsConcluded** | formula | `If(And(TeachesHolds, Not(IsStated)), True())` |
| **TeachesLinks.SubjectLabel** | ricerca | `Lookup(Individuals.Name via Subject)` |
| **TeachesLinks.ObjectLabel** | ricerca | `Lookup(Individuals.Name via Object)` |
| **TeachesLinks.TeachesIsStatedAndIn** | formula | `And(IsStated, TeachesIsIn)` |
| **TeachesLinks.ConclusionCount** | formula | `If(TeachesIsConcluded, 1, 0)` |
| **TeachesLinks.StatedCount** | formula | `If(TeachesIsStatedAndIn, 1, 0)` |
| **Reasoning.WorldNow** | formula | `If(ClockInstant <> "", If(And(ClockIsRunning, ClockSetAt <> ""), DateAdd(ClockInstant, Round(DaysBetween(Now(), ClockSetAt) * ClockSpeed, 0), "seconds"), ClockInstant))` |
| **Reasoning.AttendsLinksConclusionCount** | aggregato | `Sum(AttendsLinks.ConclusionCount via Reasoning)` |
| **Reasoning.AttendsLinksStatedCount** | aggregato | `Sum(AttendsLinks.StatedCount via Reasoning)` |
| **Reasoning.IndividualsConclusionCount** | aggregato | `Sum(Individuals.ConclusionCount via Reasoning)` |
| **Reasoning.IndividualsStatedCount** | aggregato | `Sum(Individuals.StatedCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksConclusionCount** | aggregato | `Sum(IsAncestorOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsAncestorOfLinksStatedCount** | aggregato | `Sum(IsAncestorOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksConclusionCount** | aggregato | `Sum(IsClassmateOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsClassmateOfLinksStatedCount** | aggregato | `Sum(IsClassmateOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksConclusionCount** | aggregato | `Sum(IsFriendOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsFriendOfLinksStatedCount** | aggregato | `Sum(IsFriendOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksConclusionCount** | aggregato | `Sum(IsGrandparentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsGrandparentOfLinksStatedCount** | aggregato | `Sum(IsGrandparentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsParentOfLinksConclusionCount** | aggregato | `Sum(IsParentOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksContradictionCount** | aggregato | `Sum(IsParentOfLinks.ContradictionCount via Reasoning)` |
| **Reasoning.IsParentOfLinksStatedCount** | aggregato | `Sum(IsParentOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksConclusionCount** | aggregato | `Sum(IsSiblingOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSiblingOfLinksStatedCount** | aggregato | `Sum(IsSiblingOfLinks.StatedCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksConclusionCount** | aggregato | `Sum(IsSpouseOfLinks.ConclusionCount via Reasoning)` |
| **Reasoning.IsSpouseOfLinksStatedCount** | aggregato | `Sum(IsSpouseOfLinks.StatedCount via Reasoning)` |
| **Reasoning.PlaysAtLinksConclusionCount** | aggregato | `Sum(PlaysAtLinks.ConclusionCount via Reasoning)` |
| **Reasoning.PlaysAtLinksStatedCount** | aggregato | `Sum(PlaysAtLinks.StatedCount via Reasoning)` |
| **Reasoning.TeachesLinksConclusionCount** | aggregato | `Sum(TeachesLinks.ConclusionCount via Reasoning)` |
| **Reasoning.TeachesLinksStatedCount** | aggregato | `Sum(TeachesLinks.StatedCount via Reasoning)` |
| **Reasoning.BandstandMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.BigSchoolStudentMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.BuildingMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.EmptyBuildingMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.PersonMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.SchoolMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.StudentMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.TeacherMemberCount** | aggregato | `Count(Individuals via Reasoning)` |
| **Reasoning.CountOfStatedFacts** | formula | `AttendsLinksStatedCount + IndividualsStatedCount + IsAncestorOfLinksStatedCount + IsClassmateOfLinksStatedCount + IsFriendOfLinksStatedCount + IsGrandparentOfLinksStatedCount + IsParentOfLinksStatedCount + IsSiblingOfLinksStatedCount + IsSpouseOfLinksStatedCount + PlaysAtLinksStatedCount + TeachesLinksStatedCount` |
| **Reasoning.CountOfConclusions** | formula | `AttendsLinksConclusionCount + IndividualsConclusionCount + IsAncestorOfLinksConclusionCount + IsClassmateOfLinksConclusionCount + IsFriendOfLinksConclusionCount + IsGrandparentOfLinksConclusionCount + IsParentOfLinksConclusionCount + IsSiblingOfLinksConclusionCount + IsSpouseOfLinksConclusionCount + PlaysAtLinksConclusionCount + TeachesLinksConclusionCount` |
| **Reasoning.CountOfContradictions** | formula | `IsParentOfLinksContradictionCount` |
| **Reasoning.CountOfViolations** | formula | `0` |
| **Reasoning.IsConsistent** | formula | `And(CountOfContradictions = 0, CountOfViolations = 0)` |
| **IsGrandparentOfPaths.Name** | formula | `Concat(PathStartLabel, " is grandparent of ", PathEndLabel, " through ", MiddleLabel)` |
| **IsGrandparentOfPaths.PathStart** | ricerca | `Lookup(IsParentOfLinks.Subject via Upper)` |
| **IsGrandparentOfPaths.Middle** | ricerca | `Lookup(IsParentOfLinks.Object via Upper)` |
| **IsGrandparentOfPaths.LowerStart** | ricerca | `Lookup(IsParentOfLinks.Subject via Lower)` |
| **IsGrandparentOfPaths.PathEnd** | ricerca | `Lookup(IsParentOfLinks.Object via Lower)` |
| **IsGrandparentOfPaths.UpperHolds** | ricerca | `Lookup(IsParentOfLinks.IsParentOfHolds via Upper)` |
| **IsGrandparentOfPaths.LowerHolds** | ricerca | `Lookup(IsParentOfLinks.IsParentOfHolds via Lower)` |
| **IsGrandparentOfPaths.Meets** | formula | `And(Middle = LowerStart, PathStart <> PathEnd)` |
| **IsGrandparentOfPaths.ChainIsOn** | ricerca | `Lookup(Reasoning.ChainIsOn via Reasoning)` |
| **IsGrandparentOfPaths.Holds** | formula | `If(And(Meets, ChainIsOn, UpperHolds, LowerHolds), True())` |
| **IsGrandparentOfPaths.IsGrandparentOfIsIn** | ricerca | `Lookup(Reasoning.IsGrandparentOfIsIn via Reasoning)` |
| **IsGrandparentOfPaths.IsGrandparentOfHolds** | formula | `If(And(Holds, IsGrandparentOfIsIn), True())` |
| **IsGrandparentOfPaths.PathStartLabel** | ricerca | `Lookup(IsParentOfLinks.SubjectLabel via Upper)` |
| **IsGrandparentOfPaths.MiddleLabel** | ricerca | `Lookup(IsParentOfLinks.ObjectLabel via Upper)` |
| **IsGrandparentOfPaths.PathEndLabel** | ricerca | `Lookup(IsParentOfLinks.ObjectLabel via Lower)` |

---

> **RuleSpeak®** — la notazione dichiarativa delle regole di business creata da **Ronald G. Ross**, secondo le convenzioni di **SBVR** — arriverà presto. Fino ad allora questa pagina mostra la documentazione normale. [www.RonRoss.info](https://www.RonRoss.info)
