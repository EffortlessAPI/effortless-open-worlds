// ERB SDK (GENERATED - DO NOT EDIT)
// ===================================
// Generated from: effortless-rulebook/effortless-open-worlds-with-a-rulebook-underneath-rulebook.json
//
// One interface per table, a calc<Table><Field>() function per calculated field,
// the table registry main.ts runs, and evaluate(rows) for an app that computes
// in-process. Formulas compute through erb_runtime.ts; nothing here parses a
// formula, reads the rulebook, or calls a database.

/* eslint-disable */
import {
  Null,
  Value,
  vB,
  vS,
  vI,
  vF,
  vStr,
  vStrPlain,
  vBool,
  vBoolPlain,
  vInt,
  vIntPlain,
  vNum,
  vNumPlain,
  vAny,
  toStringPtr,
  strPlain,
  toBoolPtr,
  boolPlain,
  toIntPtr,
  intPlain,
  toFloatPtr,
  floatPlain,
  anyPlain,
  erbTextOr,
  erbTextNotNull,
  erbDatetimeText,
  erbText,
  erbConcat,
  erbConfigure,
  erbNeg,
  erbAdd,
  erbSub,
  erbMul,
  erbDiv,
  erbInteger,
  erbValue,
  erbRound,
  erbRoundup,
  erbAbs,
  erbPower,
  erbSqrt,
  erbTan,
  erbLog,
  erbLog10,
  erbMaxMin,
  erbSum,
  erbPi,
  erbBool3,
  erbIsTrue,
  erbHasValue,
  erbAnd,
  erbOr,
  erbNot,
  erbIf,
  erbSwitch,
  erbIsBlank,
  erbIsNotBlank,
  erbNullif,
  erbEq,
  erbNe,
  erbCmp,
  erbCoalesce,
  erbTry,
  erbIsError,
  erbNotFound,
  erbWhen,
  erbDatevalue,
  erbDate,
  erbLower,
  erbUpper,
  erbTrim,
  erbLen,
  erbLeft,
  erbRight,
  erbMid,
  erbSubstitute,
  erbFind,
  erbCast,
  erbTextDate,
  erbTextNumber,
  erbDatetimeDiff,
  erbDateadd,
  erbNow,
  calcGuard,
  loadRows,
  erbEvaluate,
} from "./erb_runtime.js";
import type { ClosureSpec, FieldType, TableSpec } from "./erb_runtime.js";

/** The ERB build parameters this SDK was generated under
 *  (docs/ERB-BUILD-PARAMETERS.md). The runtime refuses to run unconfigured. */
export const erbBuildParameters: Record<string, string> = { "erbDateDiff": "calendar", "erbTimezone": "UTC", "erbDateTimeText": "iso8601", "erbBlankLogic": "coerce", "erbWholeNumber": "by-field-type" };
erbConfigure(erbBuildParameters);

// =============================================================================
// __META__ TABLE
// =============================================================================

/** A row in the __meta__ table. */
export interface __meta__Row {
  meta_key: string | null;
  value_type: string | null;
  string_value: string | null;
  _erb_errors?: Record<string, string>;
}

const __meta__FieldTypes: Record<string, FieldType> = {
  meta_key: "*string",
  value_type: "*string",
  string_value: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function compute__meta__(tc: __meta__Row): __meta__Row {
  return tc;
}

/** Reads __meta__ rows from a JSON array file. */
export function load__meta__Rows(file: string): __meta__Row[] {
  return loadRows(file, { fields: __meta__FieldTypes }) as unknown as __meta__Row[];
}

// =============================================================================
// INDIVIDUALS TABLE
// Every individual of the ontology.
// =============================================================================

/** A row in the Individuals table. */
export interface IndividualsRow {
  /** The individual. */
  individual_id: string | null;
  /** The individual's label, or its id when it has none. */
  name: string | null;
  /** Its rdfs:label. */
  label: string | null;
  /** Stated to be a Bandstand (rdf:type). */
  is_stated_bandstand: boolean | null;
  /** Stated to be a Building (rdf:type). */
  is_stated_building: boolean | null;
  /** Stated to be a ChildAtHome (rdf:type). */
  is_stated_child_at_home: boolean | null;
  /** Stated to be a HasNoHomeStated (rdf:type). */
  is_stated_has_no_home_stated: boolean | null;
  /** Stated to be a House (rdf:type). */
  is_stated_house: boolean | null;
  /** Stated to be a Person (rdf:type). */
  is_stated_person: boolean | null;
  /** Stated to be a School (rdf:type). */
  is_stated_school: boolean | null;
  /** Stated to be a Student (rdf:type). */
  is_stated_student: boolean | null;
  /** Stated to be a Teacher (rdf:type). */
  is_stated_teacher: boolean | null;
  /** A page about it (rdfs:seeAlso). */
  see_also: string | null;
  /** hasFavoriteColor. */
  has_favorite_color: string | null;
  /** hasGradeLevel. */
  has_grade_level: number | null;
  /** hasRole. */
  has_role: string | null;
  /** houseNumber. */
  house_number: number | null;
  /** isJuggler. */
  is_juggler: boolean | null;
  /** onStreet. */
  on_street: string | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether the class Bandstand is part of the ontology. */
  bandstand_class_is_in: boolean | null;
  /** TRUE when this individual is a Bandstand: stated, or concluded. */
  is_bandstand: boolean | null;
  /** How many attends facts hold with this individual as their object. */
  attends_as_object_count: number | null;
  /** Whether the rule is switched on. Domain and range: what a property is said of, and what it links to, is of the property's classes. */
  domain_range_is_on: boolean | null;
  /** TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on. */
  is_school_by_domain: boolean | null;
  /** Whether the class School is part of the ontology. */
  school_class_is_in: boolean | null;
  /** TRUE when this individual is a School: stated, or concluded. */
  is_school: boolean | null;
  /** How many attends facts hold with this individual as their subject. */
  attends_as_subject_count: number | null;
  /** TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on. */
  is_student_by_domain: boolean | null;
  /** Whether the class Student is part of the ontology. */
  student_class_is_in: boolean | null;
  /** TRUE when this individual is a Student: stated, or concluded. */
  is_student: boolean | null;
  /** The setting BigSchoolMinSize, from the one row of Reasoning. */
  big_school_min_size: number | null;
  /** How many attends facts to it whose other end is a Student hold: what BigSchool is defined by. */
  big_school_count: number | null;
  /** Whether the class BigSchool is part of the ontology. */
  big_school_class_is_in: boolean | null;
  /** TRUE when this individual is what BigSchool is defined as. */
  is_big_school: boolean | null;
  /** How many attends facts of it whose other end is a BigSchool hold: what BigSchoolStudent is defined by. */
  big_school_student_count: number | null;
  /** Whether the class BigSchoolStudent is part of the ontology. */
  big_school_student_class_is_in: boolean | null;
  /** TRUE when this individual is what BigSchoolStudent is defined as. */
  is_big_school_student: boolean | null;
  /** Whether the rule is switched on. Subclass: a member of a class is a member of each class it is a kind of. */
  subclass_is_on: boolean | null;
  /** TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on. */
  is_building_by_subclass: boolean | null;
  /** Whether the class Building is part of the ontology. */
  building_class_is_in: boolean | null;
  /** TRUE when this individual is a Building: stated, or concluded. */
  is_building: boolean | null;
  /** Whether the class ChildAtHome is part of the ontology. */
  child_at_home_class_is_in: boolean | null;
  /** TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules. */
  is_child_at_home_itself: boolean | null;
  /** TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on. */
  is_has_no_home_stated_by_subclass: boolean | null;
  /** Whether the class HasNoHomeStated is part of the ontology. */
  has_no_home_stated_class_is_in: boolean | null;
  /** TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules. */
  is_has_no_home_stated_itself: boolean | null;
  /** How many hasHome facts hold with this individual as their subject. */
  has_home_as_subject_count: number | null;
  /** How many isAncestorOf facts hold with this individual as their subject. */
  is_ancestor_of_as_subject_count: number | null;
  /** How many isFriendOf facts hold with this individual as their subject. */
  is_friend_of_as_subject_count: number | null;
  /** How many isParentOf facts hold with this individual as their subject. */
  is_parent_of_as_subject_count: number | null;
  /** How many isSiblingOf facts hold with this individual as their subject. */
  is_sibling_of_as_subject_count: number | null;
  /** How many isSpouseOf facts hold with this individual as their subject. */
  is_spouse_of_as_subject_count: number | null;
  /** How many isAncestorOf facts hold with this individual as their object. */
  is_ancestor_of_as_object_count: number | null;
  /** How many isFriendOf facts hold with this individual as their object. */
  is_friend_of_as_object_count: number | null;
  /** How many isParentOf facts hold with this individual as their object. */
  is_parent_of_as_object_count: number | null;
  /** TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on. */
  is_person_by_domain: boolean | null;
  /** TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on. */
  is_not_a_parent_by_subclass: boolean | null;
  /** Whether the class NotAParent is part of the ontology. */
  not_a_parent_class_is_in: boolean | null;
  /** TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules. */
  is_not_a_parent_itself: boolean | null;
  /** TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on. */
  is_person_by_subclass: boolean | null;
  /** Whether the class Person is part of the ontology. */
  person_class_is_in: boolean | null;
  /** TRUE when this individual is a Person: stated, or concluded. */
  is_person: boolean | null;
  /** How many hasHome facts of it hold: what HasNoHomeStated is defined by. */
  has_no_home_stated_count: number | null;
  /** TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand). */
  is_has_no_home_stated_by_definition: boolean | null;
  /** TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition. */
  is_has_no_home_stated: boolean | null;
  /** How many isParentOf facts of it hold: what NotAParent is defined by. */
  not_a_parent_count: number | null;
  /** TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand). */
  is_not_a_parent_by_definition: boolean | null;
  /** TRUE when this individual is a NotAParent: stated, concluded, or by its definition. */
  is_not_a_parent: boolean | null;
  /** TRUE when this individual is what ChildAtHome is defined as. */
  is_child_at_home_by_definition: boolean | null;
  /** TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition. */
  is_child_at_home: boolean | null;
  /** How many attends facts to it hold: what EmptyBuilding is defined by. */
  empty_building_count: number | null;
  /** Whether the class EmptyBuilding is part of the ontology. */
  empty_building_class_is_in: boolean | null;
  /** TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand). */
  is_empty_building: boolean | null;
  /** How many hasHome facts hold with this individual as their object. */
  has_home_as_object_count: number | null;
  /** How many keepsHouseAt facts hold with this individual as their object. */
  keeps_house_at_as_object_count: number | null;
  /** How many livesAt facts hold with this individual as their object. */
  lives_at_as_object_count: number | null;
  /** How many parentHome facts hold with this individual as their object. */
  parent_home_as_object_count: number | null;
  /** How many spouseHome facts hold with this individual as their object. */
  spouse_home_as_object_count: number | null;
  /** TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on. */
  is_house_by_domain: boolean | null;
  /** Whether the class House is part of the ontology. */
  house_class_is_in: boolean | null;
  /** TRUE when this individual is a House: stated, or concluded. */
  is_house: boolean | null;
  /** Whether the class Juggles is part of the ontology. */
  juggles_class_is_in: boolean | null;
  /** TRUE when this individual is what Juggles is defined as. */
  is_juggles: boolean | null;
  /** Whether the class Teacher is part of the ontology. */
  teacher_class_is_in: boolean | null;
  /** TRUE when this individual is a Teacher: stated, or concluded. */
  is_teacher: boolean | null;
  /** TRUE when this individual is a Bandstand and nobody stated it: a conclusion. */
  is_bandstand_concluded: boolean | null;
  /** TRUE when this individual is a Building and nobody stated it: a conclusion. */
  is_building_concluded: boolean | null;
  /** TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion. */
  is_child_at_home_concluded: boolean | null;
  /** TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion. */
  is_has_no_home_stated_concluded: boolean | null;
  /** TRUE when this individual is a House and nobody stated it: a conclusion. */
  is_house_concluded: boolean | null;
  /** TRUE when this individual is a Person and nobody stated it: a conclusion. */
  is_person_concluded: boolean | null;
  /** TRUE when this individual is a School and nobody stated it: a conclusion. */
  is_school_concluded: boolean | null;
  /** TRUE when this individual is a Student and nobody stated it: a conclusion. */
  is_student_concluded: boolean | null;
  /** TRUE when this individual is a Teacher and nobody stated it: a conclusion. */
  is_teacher_concluded: boolean | null;
  /** Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction. */
  disjoint_is_on: boolean | null;
  /** TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction. */
  is_house_and_person: boolean | null;
  /** TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology. */
  is_stated_bandstand_and_in: boolean | null;
  /** TRUE when this individual is stated to be a Building and Building is part of the ontology. */
  is_stated_building_and_in: boolean | null;
  /** TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology. */
  is_stated_child_at_home_and_in: boolean | null;
  /** TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology. */
  is_stated_has_no_home_stated_and_in: boolean | null;
  /** TRUE when this individual is stated to be a House and House is part of the ontology. */
  is_stated_house_and_in: boolean | null;
  /** TRUE when this individual is stated to be a Person and Person is part of the ontology. */
  is_stated_person_and_in: boolean | null;
  /** TRUE when this individual is stated to be a School and School is part of the ontology. */
  is_stated_school_and_in: boolean | null;
  /** TRUE when this individual is stated to be a Student and Student is part of the ontology. */
  is_stated_student_and_in: boolean | null;
  /** TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology. */
  is_stated_teacher_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many contradictions this row shows. */
  contradiction_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const individualsFieldTypes: Record<string, FieldType> = {
  individual_id: "*string",
  name: "*string",
  label: "*string",
  is_stated_bandstand: "*bool",
  is_stated_building: "*bool",
  is_stated_child_at_home: "*bool",
  is_stated_has_no_home_stated: "*bool",
  is_stated_house: "*bool",
  is_stated_person: "*bool",
  is_stated_school: "*bool",
  is_stated_student: "*bool",
  is_stated_teacher: "*bool",
  see_also: "*string",
  has_favorite_color: "*string",
  has_grade_level: "*int",
  has_role: "*string",
  house_number: "*int",
  is_juggler: "*bool",
  on_street: "*string",
  reasoning: "*string",
  bandstand_class_is_in: "*bool",
  is_bandstand: "*bool",
  attends_as_object_count: "*int",
  domain_range_is_on: "*bool",
  is_school_by_domain: "*bool",
  school_class_is_in: "*bool",
  is_school: "*bool",
  attends_as_subject_count: "*int",
  is_student_by_domain: "*bool",
  student_class_is_in: "*bool",
  is_student: "*bool",
  big_school_min_size: "*int",
  big_school_count: "*int",
  big_school_class_is_in: "*bool",
  is_big_school: "*bool",
  big_school_student_count: "*int",
  big_school_student_class_is_in: "*bool",
  is_big_school_student: "*bool",
  subclass_is_on: "*bool",
  is_building_by_subclass: "*bool",
  building_class_is_in: "*bool",
  is_building: "*bool",
  child_at_home_class_is_in: "*bool",
  is_child_at_home_itself: "*bool",
  is_has_no_home_stated_by_subclass: "*bool",
  has_no_home_stated_class_is_in: "*bool",
  is_has_no_home_stated_itself: "*bool",
  has_home_as_subject_count: "*int",
  is_ancestor_of_as_subject_count: "*int",
  is_friend_of_as_subject_count: "*int",
  is_parent_of_as_subject_count: "*int",
  is_sibling_of_as_subject_count: "*int",
  is_spouse_of_as_subject_count: "*int",
  is_ancestor_of_as_object_count: "*int",
  is_friend_of_as_object_count: "*int",
  is_parent_of_as_object_count: "*int",
  is_person_by_domain: "*bool",
  is_not_a_parent_by_subclass: "*bool",
  not_a_parent_class_is_in: "*bool",
  is_not_a_parent_itself: "*bool",
  is_person_by_subclass: "*bool",
  person_class_is_in: "*bool",
  is_person: "*bool",
  has_no_home_stated_count: "*int",
  is_has_no_home_stated_by_definition: "*bool",
  is_has_no_home_stated: "*bool",
  not_a_parent_count: "*int",
  is_not_a_parent_by_definition: "*bool",
  is_not_a_parent: "*bool",
  is_child_at_home_by_definition: "*bool",
  is_child_at_home: "*bool",
  empty_building_count: "*int",
  empty_building_class_is_in: "*bool",
  is_empty_building: "*bool",
  has_home_as_object_count: "*int",
  keeps_house_at_as_object_count: "*int",
  lives_at_as_object_count: "*int",
  parent_home_as_object_count: "*int",
  spouse_home_as_object_count: "*int",
  is_house_by_domain: "*bool",
  house_class_is_in: "*bool",
  is_house: "*bool",
  juggles_class_is_in: "*bool",
  is_juggles: "*bool",
  teacher_class_is_in: "*bool",
  is_teacher: "*bool",
  is_bandstand_concluded: "*bool",
  is_building_concluded: "*bool",
  is_child_at_home_concluded: "*bool",
  is_has_no_home_stated_concluded: "*bool",
  is_house_concluded: "*bool",
  is_person_concluded: "*bool",
  is_school_concluded: "*bool",
  is_student_concluded: "*bool",
  is_teacher_concluded: "*bool",
  disjoint_is_on: "*bool",
  is_house_and_person: "*bool",
  is_stated_bandstand_and_in: "*bool",
  is_stated_building_and_in: "*bool",
  is_stated_child_at_home_and_in: "*bool",
  is_stated_has_no_home_stated_and_in: "*bool",
  is_stated_house_and_in: "*bool",
  is_stated_person_and_in: "*bool",
  is_stated_school_and_in: "*bool",
  is_stated_student_and_in: "*bool",
  is_stated_teacher_and_in: "*bool",
  conclusion_count: "*int",
  contradiction_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The individual's label, or its id when it has none.
 *  Formula: =IF({{Label}} = "", {{IndividualId}}, {{Label}}) */
export function calcIndividualsName(tc: IndividualsRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsBlank(vStr(tc.label))), () => vStr(tc.individual_id), () => vStr(tc.label)));
}

/** Computes the IsBandstand calculated field.
 *  TRUE when this individual is a Bandstand: stated, or concluded.
 *  Formula: =IF(AND({{BandstandClassIsIn}}, {{IsStatedBandstand}}), TRUE()) */
export function calcIndividualsIsBandstand(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.bandstand_class_is_in)), erbIsTrue(vBool(tc.is_stated_bandstand)))), () => vB(true), () => Null));
}

/** Computes the IsSchoolByDomain calculated field.
 *  TRUE when a property whose domain or range is School is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, {{AttendsAsObjectCount}} > 0) */
export function calcIndividualsIsSchoolByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbCmp(vInt(tc.attends_as_object_count), ">", vI(0)))));
}

/** Computes the IsSchool calculated field.
 *  TRUE when this individual is a School: stated, or concluded.
 *  Formula: =IF(AND({{SchoolClassIsIn}}, OR({{IsStatedSchool}}, {{IsSchoolByDomain}})), TRUE()) */
export function calcIndividualsIsSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.school_class_is_in)), erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_school)), erbBool3(vBool(tc.is_school_by_domain)))))), () => vB(true), () => Null));
}

/** Computes the IsStudentByDomain calculated field.
 *  TRUE when a property whose domain or range is Student is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, OR({{AttendsAsSubjectCount}} > 0, {{HasGradeLevel}} <> "", {{HasRole}} <> "")) */
export function calcIndividualsIsStudentByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbOr(erbBool3(erbCmp(vInt(tc.attends_as_subject_count), ">", vI(0))), erbBool3(erbIsNotBlank(vInt(tc.has_grade_level))), erbBool3(erbIsNotBlank(vStr(tc.has_role)))))));
}

/** Computes the IsStudent calculated field.
 *  TRUE when this individual is a Student: stated, or concluded.
 *  Formula: =IF(AND({{StudentClassIsIn}}, OR({{IsStatedStudent}}, {{IsStudentByDomain}})), TRUE()) */
export function calcIndividualsIsStudent(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.student_class_is_in)), erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_student)), erbBool3(vBool(tc.is_student_by_domain)))))), () => vB(true), () => Null));
}

/** Computes the IsBigSchool calculated field.
 *  TRUE when this individual is what BigSchool is defined as.
 *  Formula: =IF(AND({{BigSchoolClassIsIn}}, AND({{IsSchool}}, {{BigSchoolCount}} >= {{BigSchoolMinSize}})), TRUE()) */
export function calcIndividualsIsBigSchool(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.big_school_class_is_in)), erbBool3(erbAnd(erbBool3(vBool(tc.is_school)), erbBool3(erbCmp(vInt(tc.big_school_count), ">=", vInt(tc.big_school_min_size))))))), () => vB(true), () => Null));
}

/** Computes the IsBigSchoolStudent calculated field.
 *  TRUE when this individual is what BigSchoolStudent is defined as.
 *  Formula: =IF(AND({{BigSchoolStudentClassIsIn}}, {{BigSchoolStudentCount}} > 0), TRUE()) */
export function calcIndividualsIsBigSchoolStudent(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.big_school_student_class_is_in)), erbBool3(erbCmp(vInt(tc.big_school_student_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsBuildingBySubclass calculated field.
 *  TRUE when this individual is of a class that is a kind of Building, and the Subclass rule is on.
 *  Formula: =AND({{SubclassIsOn}}, {{IsSchool}}) */
export function calcIndividualsIsBuildingBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(vBool(tc.is_school))));
}

/** Computes the IsBuilding calculated field.
 *  TRUE when this individual is a Building: stated, or concluded.
 *  Formula: =IF(AND({{BuildingClassIsIn}}, OR({{IsStatedBuilding}}, {{IsBuildingBySubclass}})), TRUE()) */
export function calcIndividualsIsBuilding(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.building_class_is_in)), erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_building)), erbBool3(vBool(tc.is_building_by_subclass)))))), () => vB(true), () => Null));
}

/** Computes the IsChildAtHomeItself calculated field.
 *  TRUE when this individual is a ChildAtHome without its definition: stated, or concluded by the other rules.
 *  Formula: =IF(AND({{ChildAtHomeClassIsIn}}, {{IsStatedChildAtHome}}), TRUE()) */
export function calcIndividualsIsChildAtHomeItself(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.child_at_home_class_is_in)), erbIsTrue(vBool(tc.is_stated_child_at_home)))), () => vB(true), () => Null));
}

/** Computes the IsHasNoHomeStatedBySubclass calculated field.
 *  TRUE when this individual is of a class that is a kind of HasNoHomeStated, and the Subclass rule is on.
 *  Formula: =AND({{SubclassIsOn}}, {{IsChildAtHomeItself}}) */
export function calcIndividualsIsHasNoHomeStatedBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(vBool(tc.is_child_at_home_itself))));
}

/** Computes the IsHasNoHomeStatedItself calculated field.
 *  TRUE when this individual is a HasNoHomeStated without its definition: stated, or concluded by the other rules.
 *  Formula: =IF(AND({{HasNoHomeStatedClassIsIn}}, OR({{IsStatedHasNoHomeStated}}, {{IsHasNoHomeStatedBySubclass}})), TRUE()) */
export function calcIndividualsIsHasNoHomeStatedItself(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.has_no_home_stated_class_is_in)), erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_has_no_home_stated)), erbBool3(vBool(tc.is_has_no_home_stated_by_subclass)))))), () => vB(true), () => Null));
}

/** Computes the IsPersonByDomain calculated field.
 *  TRUE when a property whose domain or range is Person is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, OR({{HasHomeAsSubjectCount}} > 0, {{IsAncestorOfAsSubjectCount}} > 0, {{IsFriendOfAsSubjectCount}} > 0, {{IsParentOfAsSubjectCount}} > 0, {{IsSiblingOfAsSubjectCount}} > 0, {{IsSpouseOfAsSubjectCount}} > 0, {{IsAncestorOfAsObjectCount}} > 0, {{IsFriendOfAsObjectCount}} > 0, {{IsParentOfAsObjectCount}} > 0, {{HasFavoriteColor}} <> "", CONCAT({{IsJuggler}}, "") <> "")) */
export function calcIndividualsIsPersonByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbOr(erbBool3(erbCmp(vInt(tc.has_home_as_subject_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_ancestor_of_as_subject_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_friend_of_as_subject_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_parent_of_as_subject_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_sibling_of_as_subject_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_spouse_of_as_subject_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_ancestor_of_as_object_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_friend_of_as_object_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.is_parent_of_as_object_count), ">", vI(0))), erbBool3(erbIsNotBlank(vStr(tc.has_favorite_color))), erbBool3(erbIsNotBlank(erbConcat(erbText(vBool(tc.is_juggler)), vS(""))))))));
}

/** Computes the IsNotAParentBySubclass calculated field.
 *  TRUE when this individual is of a class that is a kind of NotAParent, and the Subclass rule is on.
 *  Formula: =AND({{SubclassIsOn}}, {{IsChildAtHomeItself}}) */
export function calcIndividualsIsNotAParentBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(vBool(tc.is_child_at_home_itself))));
}

/** Computes the IsNotAParentItself calculated field.
 *  TRUE when this individual is a NotAParent without its definition: stated, or concluded by the other rules.
 *  Formula: =IF(AND({{NotAParentClassIsIn}}, {{IsNotAParentBySubclass}}), TRUE()) */
export function calcIndividualsIsNotAParentItself(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.not_a_parent_class_is_in)), erbBool3(vBool(tc.is_not_a_parent_by_subclass)))), () => vB(true), () => Null));
}

/** Computes the IsPersonBySubclass calculated field.
 *  TRUE when this individual is of a class that is a kind of Person, and the Subclass rule is on.
 *  Formula: =AND({{SubclassIsOn}}, OR({{IsHasNoHomeStatedItself}}, {{IsNotAParentItself}}, {{IsStudent}})) */
export function calcIndividualsIsPersonBySubclass(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.subclass_is_on)), erbBool3(erbOr(erbBool3(vBool(tc.is_has_no_home_stated_itself)), erbBool3(vBool(tc.is_not_a_parent_itself)), erbBool3(vBool(tc.is_student))))));
}

/** Computes the IsPerson calculated field.
 *  TRUE when this individual is a Person: stated, or concluded.
 *  Formula: =IF(AND({{PersonClassIsIn}}, OR({{IsStatedPerson}}, {{IsPersonByDomain}}, {{IsPersonBySubclass}})), TRUE()) */
export function calcIndividualsIsPerson(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.person_class_is_in)), erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_person)), erbBool3(vBool(tc.is_person_by_domain)), erbBool3(vBool(tc.is_person_by_subclass)))))), () => vB(true), () => Null));
}

/** Computes the IsHasNoHomeStatedByDefinition calculated field.
 *  TRUE when this individual is what HasNoHomeStated is defined as (closed world: counted over the facts in hand).
 *  Formula: =AND({{IsPerson}}, {{HasNoHomeStatedCount}} = 0) */
export function calcIndividualsIsHasNoHomeStatedByDefinition(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.is_person)), erbBool3(erbEq(vInt(tc.has_no_home_stated_count), vI(0)))));
}

/** Computes the IsHasNoHomeStated calculated field.
 *  TRUE when this individual is a HasNoHomeStated: stated, concluded, or by its definition.
 *  Formula: =IF(AND({{HasNoHomeStatedClassIsIn}}, OR({{IsHasNoHomeStatedItself}}, {{IsHasNoHomeStatedByDefinition}})), TRUE()) */
export function calcIndividualsIsHasNoHomeStated(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.has_no_home_stated_class_is_in)), erbBool3(erbOr(erbBool3(vBool(tc.is_has_no_home_stated_itself)), erbBool3(vBool(tc.is_has_no_home_stated_by_definition)))))), () => vB(true), () => Null));
}

/** Computes the IsNotAParentByDefinition calculated field.
 *  TRUE when this individual is what NotAParent is defined as (closed world: counted over the facts in hand).
 *  Formula: =AND({{IsPerson}}, {{NotAParentCount}} = 0) */
export function calcIndividualsIsNotAParentByDefinition(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.is_person)), erbBool3(erbEq(vInt(tc.not_a_parent_count), vI(0)))));
}

/** Computes the IsNotAParent calculated field.
 *  TRUE when this individual is a NotAParent: stated, concluded, or by its definition.
 *  Formula: =IF(AND({{NotAParentClassIsIn}}, OR({{IsNotAParentItself}}, {{IsNotAParentByDefinition}})), TRUE()) */
export function calcIndividualsIsNotAParent(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.not_a_parent_class_is_in)), erbBool3(erbOr(erbBool3(vBool(tc.is_not_a_parent_itself)), erbBool3(vBool(tc.is_not_a_parent_by_definition)))))), () => vB(true), () => Null));
}

/** Computes the IsChildAtHomeByDefinition calculated field.
 *  TRUE when this individual is what ChildAtHome is defined as.
 *  Formula: =AND({{IsHasNoHomeStated}}, {{IsNotAParent}}) */
export function calcIndividualsIsChildAtHomeByDefinition(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.is_has_no_home_stated)), erbBool3(vBool(tc.is_not_a_parent))));
}

/** Computes the IsChildAtHome calculated field.
 *  TRUE when this individual is a ChildAtHome: stated, concluded, or by its definition.
 *  Formula: =IF(AND({{ChildAtHomeClassIsIn}}, OR({{IsChildAtHomeItself}}, {{IsChildAtHomeByDefinition}})), TRUE()) */
export function calcIndividualsIsChildAtHome(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.child_at_home_class_is_in)), erbBool3(erbOr(erbBool3(vBool(tc.is_child_at_home_itself)), erbBool3(vBool(tc.is_child_at_home_by_definition)))))), () => vB(true), () => Null));
}

/** Computes the IsEmptyBuilding calculated field.
 *  TRUE when this individual is what EmptyBuilding is defined as (closed world: counted over the facts in hand).
 *  Formula: =IF(AND({{EmptyBuildingClassIsIn}}, AND({{IsBuilding}}, {{EmptyBuildingCount}} = 0)), TRUE()) */
export function calcIndividualsIsEmptyBuilding(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.empty_building_class_is_in)), erbBool3(erbAnd(erbBool3(vBool(tc.is_building)), erbBool3(erbEq(vInt(tc.empty_building_count), vI(0))))))), () => vB(true), () => Null));
}

/** Computes the IsHouseByDomain calculated field.
 *  TRUE when a property whose domain or range is House is said of, or links to, this individual, and the Domain and range rule is on.
 *  Formula: =AND({{DomainRangeIsOn}}, OR({{HasHomeAsObjectCount}} > 0, {{KeepsHouseAtAsObjectCount}} > 0, {{LivesAtAsObjectCount}} > 0, {{ParentHomeAsObjectCount}} > 0, {{SpouseHomeAsObjectCount}} > 0, {{HouseNumber}} <> "", {{OnStreet}} <> "")) */
export function calcIndividualsIsHouseByDomain(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(vBool(tc.domain_range_is_on)), erbBool3(erbOr(erbBool3(erbCmp(vInt(tc.has_home_as_object_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.keeps_house_at_as_object_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.lives_at_as_object_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.parent_home_as_object_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.spouse_home_as_object_count), ">", vI(0))), erbBool3(erbIsNotBlank(vInt(tc.house_number))), erbBool3(erbIsNotBlank(vStr(tc.on_street)))))));
}

/** Computes the IsHouse calculated field.
 *  TRUE when this individual is a House: stated, or concluded.
 *  Formula: =IF(AND({{HouseClassIsIn}}, OR({{IsStatedHouse}}, {{IsHouseByDomain}})), TRUE()) */
export function calcIndividualsIsHouse(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.house_class_is_in)), erbBool3(erbOr(erbIsTrue(vBool(tc.is_stated_house)), erbBool3(vBool(tc.is_house_by_domain)))))), () => vB(true), () => Null));
}

/** Computes the IsJuggles calculated field.
 *  TRUE when this individual is what Juggles is defined as.
 *  Formula: =IF(AND({{JugglesClassIsIn}}, AND(CONCAT({{IsJuggler}}, "") <> "", {{IsJuggler}} = TRUE())), TRUE()) */
export function calcIndividualsIsJuggles(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.juggles_class_is_in)), erbBool3(erbAnd(erbBool3(erbIsNotBlank(erbConcat(erbText(vBool(tc.is_juggler)), vS("")))), erbBool3(erbEq(erbNullif(vBool(tc.is_juggler)), vB(true))))))), () => vB(true), () => Null));
}

/** Computes the IsTeacher calculated field.
 *  TRUE when this individual is a Teacher: stated, or concluded.
 *  Formula: =IF(AND({{TeacherClassIsIn}}, {{IsStatedTeacher}}), TRUE()) */
export function calcIndividualsIsTeacher(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.teacher_class_is_in)), erbIsTrue(vBool(tc.is_stated_teacher)))), () => vB(true), () => Null));
}

/** Computes the IsBandstandConcluded calculated field.
 *  TRUE when this individual is a Bandstand and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsBandstand}}, NOT({{IsStatedBandstand}})), TRUE()) */
export function calcIndividualsIsBandstandConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_bandstand)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_bandstand)))))), () => vB(true), () => Null));
}

/** Computes the IsBuildingConcluded calculated field.
 *  TRUE when this individual is a Building and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsBuilding}}, NOT({{IsStatedBuilding}})), TRUE()) */
export function calcIndividualsIsBuildingConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_building)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_building)))))), () => vB(true), () => Null));
}

/** Computes the IsChildAtHomeConcluded calculated field.
 *  TRUE when this individual is a ChildAtHome and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsChildAtHome}}, NOT({{IsStatedChildAtHome}})), TRUE()) */
export function calcIndividualsIsChildAtHomeConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_child_at_home)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_child_at_home)))))), () => vB(true), () => Null));
}

/** Computes the IsHasNoHomeStatedConcluded calculated field.
 *  TRUE when this individual is a HasNoHomeStated and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsHasNoHomeStated}}, NOT({{IsStatedHasNoHomeStated}})), TRUE()) */
export function calcIndividualsIsHasNoHomeStatedConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_has_no_home_stated)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_has_no_home_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsHouseConcluded calculated field.
 *  TRUE when this individual is a House and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsHouse}}, NOT({{IsStatedHouse}})), TRUE()) */
export function calcIndividualsIsHouseConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_house)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_house)))))), () => vB(true), () => Null));
}

/** Computes the IsPersonConcluded calculated field.
 *  TRUE when this individual is a Person and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsPerson}}, NOT({{IsStatedPerson}})), TRUE()) */
export function calcIndividualsIsPersonConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_person)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_person)))))), () => vB(true), () => Null));
}

/** Computes the IsSchoolConcluded calculated field.
 *  TRUE when this individual is a School and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsSchool}}, NOT({{IsStatedSchool}})), TRUE()) */
export function calcIndividualsIsSchoolConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_school)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_school)))))), () => vB(true), () => Null));
}

/** Computes the IsStudentConcluded calculated field.
 *  TRUE when this individual is a Student and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsStudent}}, NOT({{IsStatedStudent}})), TRUE()) */
export function calcIndividualsIsStudentConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_student)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_student)))))), () => vB(true), () => Null));
}

/** Computes the IsTeacherConcluded calculated field.
 *  TRUE when this individual is a Teacher and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsTeacher}}, NOT({{IsStatedTeacher}})), TRUE()) */
export function calcIndividualsIsTeacherConcluded(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_teacher)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_teacher)))))), () => vB(true), () => Null));
}

/** Computes the IsHouseAndPerson calculated field.
 *  TRUE when this individual is a House and a Person, which are disjoint, and the Disjoint rule is on: a contradiction.
 *  Formula: =IF(AND({{DisjointIsOn}}, {{IsHouse}}, {{IsPerson}}), TRUE()) */
export function calcIndividualsIsHouseAndPerson(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.disjoint_is_on)), erbBool3(vBool(tc.is_house)), erbBool3(vBool(tc.is_person)))), () => vB(true), () => Null));
}

/** Computes the IsStatedBandstandAndIn calculated field.
 *  TRUE when this individual is stated to be a Bandstand and Bandstand is part of the ontology.
 *  Formula: =AND({{IsStatedBandstand}}, {{BandstandClassIsIn}}) */
export function calcIndividualsIsStatedBandstandAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_bandstand)), erbBool3(vBool(tc.bandstand_class_is_in))));
}

/** Computes the IsStatedBuildingAndIn calculated field.
 *  TRUE when this individual is stated to be a Building and Building is part of the ontology.
 *  Formula: =AND({{IsStatedBuilding}}, {{BuildingClassIsIn}}) */
export function calcIndividualsIsStatedBuildingAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_building)), erbBool3(vBool(tc.building_class_is_in))));
}

/** Computes the IsStatedChildAtHomeAndIn calculated field.
 *  TRUE when this individual is stated to be a ChildAtHome and ChildAtHome is part of the ontology.
 *  Formula: =AND({{IsStatedChildAtHome}}, {{ChildAtHomeClassIsIn}}) */
export function calcIndividualsIsStatedChildAtHomeAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_child_at_home)), erbBool3(vBool(tc.child_at_home_class_is_in))));
}

/** Computes the IsStatedHasNoHomeStatedAndIn calculated field.
 *  TRUE when this individual is stated to be a HasNoHomeStated and HasNoHomeStated is part of the ontology.
 *  Formula: =AND({{IsStatedHasNoHomeStated}}, {{HasNoHomeStatedClassIsIn}}) */
export function calcIndividualsIsStatedHasNoHomeStatedAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_has_no_home_stated)), erbBool3(vBool(tc.has_no_home_stated_class_is_in))));
}

/** Computes the IsStatedHouseAndIn calculated field.
 *  TRUE when this individual is stated to be a House and House is part of the ontology.
 *  Formula: =AND({{IsStatedHouse}}, {{HouseClassIsIn}}) */
export function calcIndividualsIsStatedHouseAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_house)), erbBool3(vBool(tc.house_class_is_in))));
}

/** Computes the IsStatedPersonAndIn calculated field.
 *  TRUE when this individual is stated to be a Person and Person is part of the ontology.
 *  Formula: =AND({{IsStatedPerson}}, {{PersonClassIsIn}}) */
export function calcIndividualsIsStatedPersonAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_person)), erbBool3(vBool(tc.person_class_is_in))));
}

/** Computes the IsStatedSchoolAndIn calculated field.
 *  TRUE when this individual is stated to be a School and School is part of the ontology.
 *  Formula: =AND({{IsStatedSchool}}, {{SchoolClassIsIn}}) */
export function calcIndividualsIsStatedSchoolAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_school)), erbBool3(vBool(tc.school_class_is_in))));
}

/** Computes the IsStatedStudentAndIn calculated field.
 *  TRUE when this individual is stated to be a Student and Student is part of the ontology.
 *  Formula: =AND({{IsStatedStudent}}, {{StudentClassIsIn}}) */
export function calcIndividualsIsStatedStudentAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_student)), erbBool3(vBool(tc.student_class_is_in))));
}

/** Computes the IsStatedTeacherAndIn calculated field.
 *  TRUE when this individual is stated to be a Teacher and Teacher is part of the ontology.
 *  Formula: =AND({{IsStatedTeacher}}, {{TeacherClassIsIn}}) */
export function calcIndividualsIsStatedTeacherAndIn(tc: IndividualsRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_teacher)), erbBool3(vBool(tc.teacher_class_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsBandstandConcluded}}, 1, 0) + IF({{IsBigSchool}}, 1, 0) + IF({{IsBigSchoolStudent}}, 1, 0) + IF({{IsBuildingConcluded}}, 1, 0) + IF({{IsChildAtHomeConcluded}}, 1, 0) + IF({{IsEmptyBuilding}}, 1, 0) + IF({{IsHasNoHomeStatedConcluded}}, 1, 0) + IF({{IsHouseConcluded}}, 1, 0) + IF({{IsJuggles}}, 1, 0) + IF({{IsNotAParent}}, 1, 0) + IF({{IsPersonConcluded}}, 1, 0) + IF({{IsSchoolConcluded}}, 1, 0) + IF({{IsStudentConcluded}}, 1, 0) + IF({{IsTeacherConcluded}}, 1, 0) */
export function calcIndividualsConclusionCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbIf(erbBool3(vBool(tc.is_bandstand_concluded)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_big_school)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_big_school_student)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_building_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_child_at_home_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_empty_building)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_has_no_home_stated_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_house_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_juggles)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_not_a_parent)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_person_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_school_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_student_concluded)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_teacher_concluded)), () => vI(1), () => vI(0)))));
}

/** Computes the ContradictionCount calculated field.
 *  How many contradictions this row shows.
 *  Formula: =IF({{IsHouseAndPerson}}, 1, 0) */
export function calcIndividualsContradictionCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_house_and_person)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsStatedBandstandAndIn}}, 1, 0) + IF({{IsStatedBuildingAndIn}}, 1, 0) + IF({{IsStatedChildAtHomeAndIn}}, 1, 0) + IF({{IsStatedHasNoHomeStatedAndIn}}, 1, 0) + IF({{IsStatedHouseAndIn}}, 1, 0) + IF({{IsStatedPersonAndIn}}, 1, 0) + IF({{IsStatedSchoolAndIn}}, 1, 0) + IF({{IsStatedStudentAndIn}}, 1, 0) + IF({{IsStatedTeacherAndIn}}, 1, 0) + IF({{HasFavoriteColor}} <> "", 1, 0) + IF({{HasGradeLevel}} <> "", 1, 0) + IF({{HasRole}} <> "", 1, 0) + IF({{HouseNumber}} <> "", 1, 0) + IF(CONCAT({{IsJuggler}}, "") <> "", 1, 0) + IF({{OnStreet}} <> "", 1, 0) */
export function calcIndividualsStatedCount(tc: IndividualsRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbIf(erbBool3(vBool(tc.is_stated_bandstand_and_in)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_stated_building_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_child_at_home_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_has_no_home_stated_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_house_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_person_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_school_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_student_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(vBool(tc.is_stated_teacher_and_in)), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vStr(tc.has_favorite_color))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vInt(tc.has_grade_level))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vStr(tc.has_role))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vInt(tc.house_number))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(erbConcat(erbText(vBool(tc.is_juggler)), vS("")))), () => vI(1), () => vI(0))), erbIf(erbBool3(erbIsNotBlank(vStr(tc.on_street))), () => vI(1), () => vI(0)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIndividuals(tc: IndividualsRow): IndividualsRow {
  // Level 1
  calcGuard(tc, individualsFieldTypes, "name", () => { tc.name = calcIndividualsName(tc); });
  calcGuard(tc, individualsFieldTypes, "is_bandstand", () => { tc.is_bandstand = calcIndividualsIsBandstand(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school_by_domain", () => { tc.is_school_by_domain = calcIndividualsIsSchoolByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student_by_domain", () => { tc.is_student_by_domain = calcIndividualsIsStudentByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_big_school_student", () => { tc.is_big_school_student = calcIndividualsIsBigSchoolStudent(tc); });
  calcGuard(tc, individualsFieldTypes, "is_child_at_home_itself", () => { tc.is_child_at_home_itself = calcIndividualsIsChildAtHomeItself(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_by_domain", () => { tc.is_person_by_domain = calcIndividualsIsPersonByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_house_by_domain", () => { tc.is_house_by_domain = calcIndividualsIsHouseByDomain(tc); });
  calcGuard(tc, individualsFieldTypes, "is_juggles", () => { tc.is_juggles = calcIndividualsIsJuggles(tc); });
  calcGuard(tc, individualsFieldTypes, "is_teacher", () => { tc.is_teacher = calcIndividualsIsTeacher(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_bandstand_and_in", () => { tc.is_stated_bandstand_and_in = calcIndividualsIsStatedBandstandAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_building_and_in", () => { tc.is_stated_building_and_in = calcIndividualsIsStatedBuildingAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_child_at_home_and_in", () => { tc.is_stated_child_at_home_and_in = calcIndividualsIsStatedChildAtHomeAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_has_no_home_stated_and_in", () => { tc.is_stated_has_no_home_stated_and_in = calcIndividualsIsStatedHasNoHomeStatedAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_house_and_in", () => { tc.is_stated_house_and_in = calcIndividualsIsStatedHouseAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_person_and_in", () => { tc.is_stated_person_and_in = calcIndividualsIsStatedPersonAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_school_and_in", () => { tc.is_stated_school_and_in = calcIndividualsIsStatedSchoolAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_student_and_in", () => { tc.is_stated_student_and_in = calcIndividualsIsStatedStudentAndIn(tc); });
  calcGuard(tc, individualsFieldTypes, "is_stated_teacher_and_in", () => { tc.is_stated_teacher_and_in = calcIndividualsIsStatedTeacherAndIn(tc); });
  // Level 2
  calcGuard(tc, individualsFieldTypes, "is_school", () => { tc.is_school = calcIndividualsIsSchool(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student", () => { tc.is_student = calcIndividualsIsStudent(tc); });
  calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_by_subclass", () => { tc.is_has_no_home_stated_by_subclass = calcIndividualsIsHasNoHomeStatedBySubclass(tc); });
  calcGuard(tc, individualsFieldTypes, "is_not_a_parent_by_subclass", () => { tc.is_not_a_parent_by_subclass = calcIndividualsIsNotAParentBySubclass(tc); });
  calcGuard(tc, individualsFieldTypes, "is_house", () => { tc.is_house = calcIndividualsIsHouse(tc); });
  calcGuard(tc, individualsFieldTypes, "is_bandstand_concluded", () => { tc.is_bandstand_concluded = calcIndividualsIsBandstandConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_teacher_concluded", () => { tc.is_teacher_concluded = calcIndividualsIsTeacherConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "stated_count", () => { tc.stated_count = calcIndividualsStatedCount(tc); });
  // Level 3
  calcGuard(tc, individualsFieldTypes, "is_big_school", () => { tc.is_big_school = calcIndividualsIsBigSchool(tc); });
  calcGuard(tc, individualsFieldTypes, "is_building_by_subclass", () => { tc.is_building_by_subclass = calcIndividualsIsBuildingBySubclass(tc); });
  calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_itself", () => { tc.is_has_no_home_stated_itself = calcIndividualsIsHasNoHomeStatedItself(tc); });
  calcGuard(tc, individualsFieldTypes, "is_not_a_parent_itself", () => { tc.is_not_a_parent_itself = calcIndividualsIsNotAParentItself(tc); });
  calcGuard(tc, individualsFieldTypes, "is_house_concluded", () => { tc.is_house_concluded = calcIndividualsIsHouseConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_school_concluded", () => { tc.is_school_concluded = calcIndividualsIsSchoolConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_student_concluded", () => { tc.is_student_concluded = calcIndividualsIsStudentConcluded(tc); });
  // Level 4
  calcGuard(tc, individualsFieldTypes, "is_building", () => { tc.is_building = calcIndividualsIsBuilding(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_by_subclass", () => { tc.is_person_by_subclass = calcIndividualsIsPersonBySubclass(tc); });
  // Level 5
  calcGuard(tc, individualsFieldTypes, "is_person", () => { tc.is_person = calcIndividualsIsPerson(tc); });
  calcGuard(tc, individualsFieldTypes, "is_empty_building", () => { tc.is_empty_building = calcIndividualsIsEmptyBuilding(tc); });
  calcGuard(tc, individualsFieldTypes, "is_building_concluded", () => { tc.is_building_concluded = calcIndividualsIsBuildingConcluded(tc); });
  // Level 6
  calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_by_definition", () => { tc.is_has_no_home_stated_by_definition = calcIndividualsIsHasNoHomeStatedByDefinition(tc); });
  calcGuard(tc, individualsFieldTypes, "is_not_a_parent_by_definition", () => { tc.is_not_a_parent_by_definition = calcIndividualsIsNotAParentByDefinition(tc); });
  calcGuard(tc, individualsFieldTypes, "is_person_concluded", () => { tc.is_person_concluded = calcIndividualsIsPersonConcluded(tc); });
  calcGuard(tc, individualsFieldTypes, "is_house_and_person", () => { tc.is_house_and_person = calcIndividualsIsHouseAndPerson(tc); });
  // Level 7
  calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated", () => { tc.is_has_no_home_stated = calcIndividualsIsHasNoHomeStated(tc); });
  calcGuard(tc, individualsFieldTypes, "is_not_a_parent", () => { tc.is_not_a_parent = calcIndividualsIsNotAParent(tc); });
  calcGuard(tc, individualsFieldTypes, "contradiction_count", () => { tc.contradiction_count = calcIndividualsContradictionCount(tc); });
  // Level 8
  calcGuard(tc, individualsFieldTypes, "is_child_at_home_by_definition", () => { tc.is_child_at_home_by_definition = calcIndividualsIsChildAtHomeByDefinition(tc); });
  calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_concluded", () => { tc.is_has_no_home_stated_concluded = calcIndividualsIsHasNoHomeStatedConcluded(tc); });
  // Level 9
  calcGuard(tc, individualsFieldTypes, "is_child_at_home", () => { tc.is_child_at_home = calcIndividualsIsChildAtHome(tc); });
  // Level 10
  calcGuard(tc, individualsFieldTypes, "is_child_at_home_concluded", () => { tc.is_child_at_home_concluded = calcIndividualsIsChildAtHomeConcluded(tc); });
  // Level 11
  calcGuard(tc, individualsFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIndividualsConclusionCount(tc); });
  return tc;
}

/** Reads Individuals rows from a JSON array file. */
export function loadIndividualsRows(file: string): IndividualsRow[] {
  return loadRows(file, { fields: individualsFieldTypes }) as unknown as IndividualsRow[];
}

// =============================================================================
// ISPARENTOFLINKS TABLE
// isParentOf: one row per pair it links.
// =============================================================================

/** A row in the IsParentOfLinks table. */
export interface IsParentOfLinksRow {
  is_parent_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  is_stated_as_inverse: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isChildOf is part of the ontology. */
  is_child_of_is_in: boolean | null;
  /** Whether isParentOf is part of the ontology. */
  is_parent_of_is_in: boolean | null;
  /** Whether the rule is switched on. Inverse: a fact of a property is the fact of its inverse read the other way. */
  inverse_is_on: boolean | null;
  /** TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse. */
  is_child_of_holds_reversed: boolean | null;
  /** TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse. */
  is_parent_of_holds: boolean | null;
  /** Whether isAncestorOf is part of the ontology. */
  is_ancestor_of_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty. */
  is_ancestor_of_holds: boolean | null;
  /** TRUE when isChildOf holds on this row and nobody stated it: a conclusion. */
  is_child_of_is_concluded_reversed: boolean | null;
  /** TRUE when isParentOf holds on this row and nobody stated it: a conclusion. */
  is_parent_of_is_concluded: boolean | null;
  /** How many rows of IsSpouseOfLinks make isSpouseOf true between the ends this check reads. */
  is_parent_of_meets_is_spouse_of_count: number | null;
  /** Whether the rule is switched on. Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction. */
  disjoint_is_on: boolean | null;
  /** TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction. */
  is_parent_of_clashes_is_spouse_of: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isChildOf and isChildOf is part of the ontology. */
  is_child_of_is_stated_and_in: boolean | null;
  /** TRUE when this row states isParentOf and isParentOf is part of the ontology. */
  is_parent_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many contradictions this row shows. */
  contradiction_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isParentOfLinksFieldTypes: Record<string, FieldType> = {
  is_parent_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  is_stated_as_inverse: "*bool",
  reasoning: "*string",
  is_child_of_is_in: "*bool",
  is_parent_of_is_in: "*bool",
  inverse_is_on: "*bool",
  is_child_of_holds_reversed: "*bool",
  is_parent_of_holds: "*bool",
  is_ancestor_of_is_in: "*bool",
  subproperty_is_on: "*bool",
  is_ancestor_of_holds: "*bool",
  is_child_of_is_concluded_reversed: "*bool",
  is_parent_of_is_concluded: "*bool",
  is_parent_of_meets_is_spouse_of_count: "*int",
  disjoint_is_on: "*bool",
  is_parent_of_clashes_is_spouse_of: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_child_of_is_stated_and_in: "*bool",
  is_parent_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  contradiction_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is parent of ", {{ObjectLabel}}) */
export function calcIsParentOfLinksName(tc: IsParentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is parent of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsChildOfHoldsReversed calculated field.
 *  TRUE when this row makes isChildOf true from Object to Subject: stated, or concluded by the rules inverse.
 *  Formula: =IF(OR(AND({{IsStated}}, {{IsChildOfIsIn}}, {{IsParentOfIsIn}}, {{InverseIsOn}}, {{Subject}} <> {{Object}}), AND({{IsStatedAsInverse}}, {{IsChildOfIsIn}})), TRUE()) */
export function calcIsParentOfLinksIsChildOfHoldsReversed(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_child_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.inverse_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_child_of_is_in)))))), () => vB(true), () => Null));
}

/** Computes the IsParentOfHolds calculated field.
 *  TRUE when this row makes isParentOf true from Subject to Object: stated, or concluded by the rules inverse.
 *  Formula: =IF(OR(AND({{IsStated}}, {{IsParentOfIsIn}}), AND({{IsStatedAsInverse}}, {{IsChildOfIsIn}}, {{IsParentOfIsIn}}, {{InverseIsOn}}, {{Subject}} <> {{Object}})), TRUE()) */
export function calcIsParentOfLinksIsParentOfHolds(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_parent_of_is_in)))), erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_child_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.inverse_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfHolds calculated field.
 *  TRUE when this row makes isAncestorOf true from Subject to Object: stated, or concluded by the rules inverse, subproperty.
 *  Formula: =IF(OR(AND({{IsStated}}, {{IsAncestorOfIsIn}}, {{IsParentOfIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), AND({{IsStatedAsInverse}}, {{IsAncestorOfIsIn}}, {{IsChildOfIsIn}}, {{IsParentOfIsIn}}, {{InverseIsOn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}})), TRUE()) */
export function calcIsParentOfLinksIsAncestorOfHolds(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_ancestor_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_ancestor_of_is_in)), erbBool3(vBool(tc.is_child_of_is_in)), erbBool3(vBool(tc.is_parent_of_is_in)), erbBool3(vBool(tc.inverse_is_on)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))))), () => vB(true), () => Null));
}

/** Computes the IsChildOfIsConcludedReversed calculated field.
 *  TRUE when isChildOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsChildOfHoldsReversed}}, NOT({{IsStatedAsInverse}})), TRUE()) */
export function calcIsParentOfLinksIsChildOfIsConcludedReversed(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_child_of_holds_reversed)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated_as_inverse)))))), () => vB(true), () => Null));
}

/** Computes the IsParentOfIsConcluded calculated field.
 *  TRUE when isParentOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsParentOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsParentOfLinksIsParentOfIsConcluded(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_parent_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsParentOfClashesIsSpouseOf calculated field.
 *  TRUE when isParentOf and isSpouseOf, which are disjoint, both hold between this row's two ends, and the Disjoint rule is on: a contradiction.
 *  Formula: =IF(AND({{DisjointIsOn}}, {{IsParentOfHolds}}, {{IsParentOfMeetsIsSpouseOfCount}} > 0), TRUE()) */
export function calcIsParentOfLinksIsParentOfClashesIsSpouseOf(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.disjoint_is_on)), erbBool3(vBool(tc.is_parent_of_holds)), erbBool3(erbCmp(vInt(tc.is_parent_of_meets_is_spouse_of_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsChildOfIsStatedAndIn calculated field.
 *  TRUE when this row states isChildOf and isChildOf is part of the ontology.
 *  Formula: =AND({{IsStatedAsInverse}}, {{IsChildOfIsIn}}) */
export function calcIsParentOfLinksIsChildOfIsStatedAndIn(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated_as_inverse)), erbBool3(vBool(tc.is_child_of_is_in))));
}

/** Computes the IsParentOfIsStatedAndIn calculated field.
 *  TRUE when this row states isParentOf and isParentOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsParentOfIsIn}}) */
export function calcIsParentOfLinksIsParentOfIsStatedAndIn(tc: IsParentOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_parent_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsChildOfIsConcludedReversed}}, 1, 0) + IF({{IsParentOfIsConcluded}}, 1, 0) */
export function calcIsParentOfLinksConclusionCount(tc: IsParentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbIf(erbBool3(vBool(tc.is_child_of_is_concluded_reversed)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_parent_of_is_concluded)), () => vI(1), () => vI(0)))));
}

/** Computes the ContradictionCount calculated field.
 *  How many contradictions this row shows.
 *  Formula: =IF({{IsParentOfClashesIsSpouseOf}}, 1, 0) */
export function calcIsParentOfLinksContradictionCount(tc: IsParentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_parent_of_clashes_is_spouse_of)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsChildOfIsStatedAndIn}}, 1, 0) + IF({{IsParentOfIsStatedAndIn}}, 1, 0) */
export function calcIsParentOfLinksStatedCount(tc: IsParentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbIf(erbBool3(vBool(tc.is_child_of_is_stated_and_in)), () => vI(1), () => vI(0)), erbIf(erbBool3(vBool(tc.is_parent_of_is_stated_and_in)), () => vI(1), () => vI(0)))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsParentOfLinks(tc: IsParentOfLinksRow): IsParentOfLinksRow {
  // Level 1
  calcGuard(tc, isParentOfLinksFieldTypes, "name", () => { tc.name = calcIsParentOfLinksName(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_holds_reversed", () => { tc.is_child_of_holds_reversed = calcIsParentOfLinksIsChildOfHoldsReversed(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_holds", () => { tc.is_parent_of_holds = calcIsParentOfLinksIsParentOfHolds(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsParentOfLinksIsAncestorOfHolds(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_stated_and_in", () => { tc.is_child_of_is_stated_and_in = calcIsParentOfLinksIsChildOfIsStatedAndIn(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_stated_and_in", () => { tc.is_parent_of_is_stated_and_in = calcIsParentOfLinksIsParentOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_concluded_reversed", () => { tc.is_child_of_is_concluded_reversed = calcIsParentOfLinksIsChildOfIsConcludedReversed(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_concluded", () => { tc.is_parent_of_is_concluded = calcIsParentOfLinksIsParentOfIsConcluded(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_clashes_is_spouse_of", () => { tc.is_parent_of_clashes_is_spouse_of = calcIsParentOfLinksIsParentOfClashesIsSpouseOf(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsParentOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isParentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsParentOfLinksConclusionCount(tc); });
  calcGuard(tc, isParentOfLinksFieldTypes, "contradiction_count", () => { tc.contradiction_count = calcIsParentOfLinksContradictionCount(tc); });
  return tc;
}

/** Reads IsParentOfLinks rows from a JSON array file. */
export function loadIsParentOfLinksRows(file: string): IsParentOfLinksRow[] {
  return loadRows(file, { fields: isParentOfLinksFieldTypes }) as unknown as IsParentOfLinksRow[];
}

// =============================================================================
// ISFRIENDOFLINKS TABLE
// isFriendOf: one row per pair it links.
// =============================================================================

/** A row in the IsFriendOfLinks table. */
export interface IsFriendOfLinksRow {
  is_friend_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isFriendOf is part of the ontology. */
  is_friend_of_is_in: boolean | null;
  /** TRUE when this row states isFriendOf from Subject to Object. */
  is_friend_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_friend_of_holds_reversed: boolean | null;
  /** How many rows of IsFriendOfLinks make isFriendOf true between this row's two ends. */
  is_friend_of_from_is_friend_of_links_reversed_count: number | null;
  /** TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_friend_of_holds: boolean | null;
  /** TRUE when isFriendOf holds on this row and nobody stated it: a conclusion. */
  is_friend_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isFriendOf and isFriendOf is part of the ontology. */
  is_friend_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isFriendOfLinksFieldTypes: Record<string, FieldType> = {
  is_friend_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_friend_of_is_in: "*bool",
  is_friend_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_friend_of_holds_reversed: "*bool",
  is_friend_of_from_is_friend_of_links_reversed_count: "*int",
  is_friend_of_holds: "*bool",
  is_friend_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_friend_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is friend of ", {{ObjectLabel}}) */
export function calcIsFriendOfLinksName(tc: IsFriendOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is friend of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsFriendOfStatedHere calculated field.
 *  TRUE when this row states isFriendOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsFriendOfIsIn}}), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfStatedHere(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_friend_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfHoldsReversed calculated field.
 *  TRUE when this row makes isFriendOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsFriendOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfHoldsReversed(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_friend_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfHolds calculated field.
 *  TRUE when isFriendOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsFriendOfStatedHere}}, {{IsFriendOfFromIsFriendOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfHolds(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_friend_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_friend_of_from_is_friend_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfIsConcluded calculated field.
 *  TRUE when isFriendOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsFriendOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsFriendOfLinksIsFriendOfIsConcluded(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_friend_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsFriendOfIsStatedAndIn calculated field.
 *  TRUE when this row states isFriendOf and isFriendOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsFriendOfIsIn}}) */
export function calcIsFriendOfLinksIsFriendOfIsStatedAndIn(tc: IsFriendOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_friend_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsFriendOfIsConcluded}}, 1, 0) */
export function calcIsFriendOfLinksConclusionCount(tc: IsFriendOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_friend_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsFriendOfIsStatedAndIn}}, 1, 0) */
export function calcIsFriendOfLinksStatedCount(tc: IsFriendOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_friend_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsFriendOfLinks(tc: IsFriendOfLinksRow): IsFriendOfLinksRow {
  // Level 1
  calcGuard(tc, isFriendOfLinksFieldTypes, "name", () => { tc.name = calcIsFriendOfLinksName(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_stated_here", () => { tc.is_friend_of_stated_here = calcIsFriendOfLinksIsFriendOfStatedHere(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds_reversed", () => { tc.is_friend_of_holds_reversed = calcIsFriendOfLinksIsFriendOfHoldsReversed(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_stated_and_in", () => { tc.is_friend_of_is_stated_and_in = calcIsFriendOfLinksIsFriendOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds", () => { tc.is_friend_of_holds = calcIsFriendOfLinksIsFriendOfHolds(tc); });
  calcGuard(tc, isFriendOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsFriendOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_concluded", () => { tc.is_friend_of_is_concluded = calcIsFriendOfLinksIsFriendOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isFriendOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsFriendOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsFriendOfLinks rows from a JSON array file. */
export function loadIsFriendOfLinksRows(file: string): IsFriendOfLinksRow[] {
  return loadRows(file, { fields: isFriendOfLinksFieldTypes }) as unknown as IsFriendOfLinksRow[];
}

// =============================================================================
// HASHOMELINKS TABLE
// hasHome: one row per pair it links.
// =============================================================================

/** A row in the HasHomeLinks table. */
export interface HasHomeLinksRow {
  has_home_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether hasHome is part of the ontology. */
  has_home_is_in: boolean | null;
  /** TRUE when this row states hasHome from Subject to Object. */
  has_home_holds: boolean | null;
  /** Whether keepsHouseAt is part of the ontology. */
  keeps_house_at_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty. */
  keeps_house_at_holds: boolean | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty. */
  lives_at_holds: boolean | null;
  /** TRUE when hasHome holds on this row and nobody stated it: a conclusion. */
  has_home_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states hasHome and hasHome is part of the ontology. */
  has_home_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const hasHomeLinksFieldTypes: Record<string, FieldType> = {
  has_home_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  has_home_is_in: "*bool",
  has_home_holds: "*bool",
  keeps_house_at_is_in: "*bool",
  subproperty_is_on: "*bool",
  keeps_house_at_holds: "*bool",
  lives_at_is_in: "*bool",
  lives_at_holds: "*bool",
  has_home_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  has_home_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " has home ", {{ObjectLabel}}) */
export function calcHasHomeLinksName(tc: HasHomeLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" has home "), erbText(vStr(tc.object_label))));
}

/** Computes the HasHomeHolds calculated field.
 *  TRUE when this row states hasHome from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{HasHomeIsIn}}), TRUE()) */
export function calcHasHomeLinksHasHomeHolds(tc: HasHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.has_home_is_in)))), () => vB(true), () => Null));
}

/** Computes the KeepsHouseAtHolds calculated field.
 *  TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{IsStated}}, {{HasHomeIsIn}}, {{KeepsHouseAtIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcHasHomeLinksKeepsHouseAtHolds(tc: HasHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.has_home_is_in)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{IsStated}}, {{HasHomeIsIn}}, {{KeepsHouseAtIsIn}}, {{LivesAtIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcHasHomeLinksLivesAtHolds(tc: HasHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.has_home_is_in)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.lives_at_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the HasHomeIsConcluded calculated field.
 *  TRUE when hasHome holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{HasHomeHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcHasHomeLinksHasHomeIsConcluded(tc: HasHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.has_home_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the HasHomeIsStatedAndIn calculated field.
 *  TRUE when this row states hasHome and hasHome is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{HasHomeIsIn}}) */
export function calcHasHomeLinksHasHomeIsStatedAndIn(tc: HasHomeLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.has_home_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{HasHomeIsConcluded}}, 1, 0) */
export function calcHasHomeLinksConclusionCount(tc: HasHomeLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.has_home_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{HasHomeIsStatedAndIn}}, 1, 0) */
export function calcHasHomeLinksStatedCount(tc: HasHomeLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.has_home_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeHasHomeLinks(tc: HasHomeLinksRow): HasHomeLinksRow {
  // Level 1
  calcGuard(tc, hasHomeLinksFieldTypes, "name", () => { tc.name = calcHasHomeLinksName(tc); });
  calcGuard(tc, hasHomeLinksFieldTypes, "has_home_holds", () => { tc.has_home_holds = calcHasHomeLinksHasHomeHolds(tc); });
  calcGuard(tc, hasHomeLinksFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcHasHomeLinksKeepsHouseAtHolds(tc); });
  calcGuard(tc, hasHomeLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcHasHomeLinksLivesAtHolds(tc); });
  calcGuard(tc, hasHomeLinksFieldTypes, "has_home_is_stated_and_in", () => { tc.has_home_is_stated_and_in = calcHasHomeLinksHasHomeIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, hasHomeLinksFieldTypes, "has_home_is_concluded", () => { tc.has_home_is_concluded = calcHasHomeLinksHasHomeIsConcluded(tc); });
  calcGuard(tc, hasHomeLinksFieldTypes, "stated_count", () => { tc.stated_count = calcHasHomeLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, hasHomeLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcHasHomeLinksConclusionCount(tc); });
  return tc;
}

/** Reads HasHomeLinks rows from a JSON array file. */
export function loadHasHomeLinksRows(file: string): HasHomeLinksRow[] {
  return loadRows(file, { fields: hasHomeLinksFieldTypes }) as unknown as HasHomeLinksRow[];
}

// =============================================================================
// ISSPOUSEOFLINKS TABLE
// isSpouseOf: one row per pair it links.
// =============================================================================

/** A row in the IsSpouseOfLinks table. */
export interface IsSpouseOfLinksRow {
  is_spouse_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isSpouseOf is part of the ontology. */
  is_spouse_of_is_in: boolean | null;
  /** TRUE when this row states isSpouseOf from Subject to Object. */
  is_spouse_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_spouse_of_holds_reversed: boolean | null;
  /** How many rows of IsSpouseOfLinks make isSpouseOf true between this row's two ends. */
  is_spouse_of_from_is_spouse_of_links_reversed_count: number | null;
  /** TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_spouse_of_holds: boolean | null;
  /** TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion. */
  is_spouse_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology. */
  is_spouse_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isSpouseOfLinksFieldTypes: Record<string, FieldType> = {
  is_spouse_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_spouse_of_is_in: "*bool",
  is_spouse_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_spouse_of_holds_reversed: "*bool",
  is_spouse_of_from_is_spouse_of_links_reversed_count: "*int",
  is_spouse_of_holds: "*bool",
  is_spouse_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_spouse_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is spouse of ", {{ObjectLabel}}) */
export function calcIsSpouseOfLinksName(tc: IsSpouseOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is spouse of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsSpouseOfStatedHere calculated field.
 *  TRUE when this row states isSpouseOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsSpouseOfIsIn}}), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfStatedHere(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_spouse_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfHoldsReversed calculated field.
 *  TRUE when this row makes isSpouseOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsSpouseOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfHoldsReversed(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_spouse_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfHolds calculated field.
 *  TRUE when isSpouseOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsSpouseOfStatedHere}}, {{IsSpouseOfFromIsSpouseOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfHolds(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_spouse_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_spouse_of_from_is_spouse_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfIsConcluded calculated field.
 *  TRUE when isSpouseOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsSpouseOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsSpouseOfLinksIsSpouseOfIsConcluded(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_spouse_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsSpouseOfIsStatedAndIn calculated field.
 *  TRUE when this row states isSpouseOf and isSpouseOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsSpouseOfIsIn}}) */
export function calcIsSpouseOfLinksIsSpouseOfIsStatedAndIn(tc: IsSpouseOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_spouse_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsSpouseOfIsConcluded}}, 1, 0) */
export function calcIsSpouseOfLinksConclusionCount(tc: IsSpouseOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_spouse_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsSpouseOfIsStatedAndIn}}, 1, 0) */
export function calcIsSpouseOfLinksStatedCount(tc: IsSpouseOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_spouse_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsSpouseOfLinks(tc: IsSpouseOfLinksRow): IsSpouseOfLinksRow {
  // Level 1
  calcGuard(tc, isSpouseOfLinksFieldTypes, "name", () => { tc.name = calcIsSpouseOfLinksName(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_stated_here", () => { tc.is_spouse_of_stated_here = calcIsSpouseOfLinksIsSpouseOfStatedHere(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds_reversed", () => { tc.is_spouse_of_holds_reversed = calcIsSpouseOfLinksIsSpouseOfHoldsReversed(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_stated_and_in", () => { tc.is_spouse_of_is_stated_and_in = calcIsSpouseOfLinksIsSpouseOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds", () => { tc.is_spouse_of_holds = calcIsSpouseOfLinksIsSpouseOfHolds(tc); });
  calcGuard(tc, isSpouseOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSpouseOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_concluded", () => { tc.is_spouse_of_is_concluded = calcIsSpouseOfLinksIsSpouseOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isSpouseOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSpouseOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsSpouseOfLinks rows from a JSON array file. */
export function loadIsSpouseOfLinksRows(file: string): IsSpouseOfLinksRow[] {
  return loadRows(file, { fields: isSpouseOfLinksFieldTypes }) as unknown as IsSpouseOfLinksRow[];
}

// =============================================================================
// PARENTHOMELINKS TABLE
// parentHome: one row per pair it links.
// =============================================================================

/** A row in the ParentHomeLinks table. */
export interface ParentHomeLinksRow {
  parent_home_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether parentHome is part of the ontology. */
  parent_home_is_in: boolean | null;
  /** TRUE when this row states parentHome from Subject to Object. */
  parent_home_stated_here: boolean | null;
  /** How many rows of ParentHomePaths make parentHome true between this row's two ends. */
  parent_home_from_parent_home_paths_count: number | null;
  /** TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table. */
  parent_home_holds: boolean | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty. */
  lives_at_holds: boolean | null;
  /** TRUE when parentHome holds on this row and nobody stated it: a conclusion. */
  parent_home_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states parentHome and parentHome is part of the ontology. */
  parent_home_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const parentHomeLinksFieldTypes: Record<string, FieldType> = {
  parent_home_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  parent_home_is_in: "*bool",
  parent_home_stated_here: "*bool",
  parent_home_from_parent_home_paths_count: "*int",
  parent_home_holds: "*bool",
  lives_at_is_in: "*bool",
  subproperty_is_on: "*bool",
  lives_at_holds: "*bool",
  parent_home_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  parent_home_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " lives at a parent's home ", {{ObjectLabel}}) */
export function calcParentHomeLinksName(tc: ParentHomeLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" lives at a parent's home "), erbText(vStr(tc.object_label))));
}

/** Computes the ParentHomeStatedHere calculated field.
 *  TRUE when this row states parentHome from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{ParentHomeIsIn}}), TRUE()) */
export function calcParentHomeLinksParentHomeStatedHere(tc: ParentHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.parent_home_is_in)))), () => vB(true), () => Null));
}

/** Computes the ParentHomeHolds calculated field.
 *  TRUE when parentHome holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{ParentHomeStatedHere}}, {{ParentHomeFromParentHomePathsCount}} > 0), TRUE()) */
export function calcParentHomeLinksParentHomeHolds(tc: ParentHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.parent_home_stated_here)), erbBool3(erbCmp(vInt(tc.parent_home_from_parent_home_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{IsStated}}, {{LivesAtIsIn}}, {{ParentHomeIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcParentHomeLinksLivesAtHolds(tc: ParentHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.lives_at_is_in)), erbBool3(vBool(tc.parent_home_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the ParentHomeIsConcluded calculated field.
 *  TRUE when parentHome holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{ParentHomeHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcParentHomeLinksParentHomeIsConcluded(tc: ParentHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.parent_home_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the ParentHomeIsStatedAndIn calculated field.
 *  TRUE when this row states parentHome and parentHome is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{ParentHomeIsIn}}) */
export function calcParentHomeLinksParentHomeIsStatedAndIn(tc: ParentHomeLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.parent_home_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{ParentHomeIsConcluded}}, 1, 0) */
export function calcParentHomeLinksConclusionCount(tc: ParentHomeLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.parent_home_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{ParentHomeIsStatedAndIn}}, 1, 0) */
export function calcParentHomeLinksStatedCount(tc: ParentHomeLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.parent_home_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeParentHomeLinks(tc: ParentHomeLinksRow): ParentHomeLinksRow {
  // Level 1
  calcGuard(tc, parentHomeLinksFieldTypes, "name", () => { tc.name = calcParentHomeLinksName(tc); });
  calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_stated_here", () => { tc.parent_home_stated_here = calcParentHomeLinksParentHomeStatedHere(tc); });
  calcGuard(tc, parentHomeLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcParentHomeLinksLivesAtHolds(tc); });
  calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_is_stated_and_in", () => { tc.parent_home_is_stated_and_in = calcParentHomeLinksParentHomeIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_holds", () => { tc.parent_home_holds = calcParentHomeLinksParentHomeHolds(tc); });
  calcGuard(tc, parentHomeLinksFieldTypes, "stated_count", () => { tc.stated_count = calcParentHomeLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_is_concluded", () => { tc.parent_home_is_concluded = calcParentHomeLinksParentHomeIsConcluded(tc); });
  // Level 4
  calcGuard(tc, parentHomeLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcParentHomeLinksConclusionCount(tc); });
  return tc;
}

/** Reads ParentHomeLinks rows from a JSON array file. */
export function loadParentHomeLinksRows(file: string): ParentHomeLinksRow[] {
  return loadRows(file, { fields: parentHomeLinksFieldTypes }) as unknown as ParentHomeLinksRow[];
}

// =============================================================================
// SPOUSEHOMELINKS TABLE
// spouseHome: one row per pair it links.
// =============================================================================

/** A row in the SpouseHomeLinks table. */
export interface SpouseHomeLinksRow {
  spouse_home_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether spouseHome is part of the ontology. */
  spouse_home_is_in: boolean | null;
  /** TRUE when this row states spouseHome from Subject to Object. */
  spouse_home_stated_here: boolean | null;
  /** How many rows of SpouseHomePaths make spouseHome true between this row's two ends. */
  spouse_home_from_spouse_home_paths_count: number | null;
  /** TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table. */
  spouse_home_holds: boolean | null;
  /** Whether keepsHouseAt is part of the ontology. */
  keeps_house_at_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty. */
  keeps_house_at_holds: boolean | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty. */
  lives_at_holds: boolean | null;
  /** TRUE when spouseHome holds on this row and nobody stated it: a conclusion. */
  spouse_home_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states spouseHome and spouseHome is part of the ontology. */
  spouse_home_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const spouseHomeLinksFieldTypes: Record<string, FieldType> = {
  spouse_home_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  spouse_home_is_in: "*bool",
  spouse_home_stated_here: "*bool",
  spouse_home_from_spouse_home_paths_count: "*int",
  spouse_home_holds: "*bool",
  keeps_house_at_is_in: "*bool",
  subproperty_is_on: "*bool",
  keeps_house_at_holds: "*bool",
  lives_at_is_in: "*bool",
  lives_at_holds: "*bool",
  spouse_home_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  spouse_home_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " lives at their spouse's home ", {{ObjectLabel}}) */
export function calcSpouseHomeLinksName(tc: SpouseHomeLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" lives at their spouse's home "), erbText(vStr(tc.object_label))));
}

/** Computes the SpouseHomeStatedHere calculated field.
 *  TRUE when this row states spouseHome from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{SpouseHomeIsIn}}), TRUE()) */
export function calcSpouseHomeLinksSpouseHomeStatedHere(tc: SpouseHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.spouse_home_is_in)))), () => vB(true), () => Null));
}

/** Computes the SpouseHomeHolds calculated field.
 *  TRUE when spouseHome holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{SpouseHomeStatedHere}}, {{SpouseHomeFromSpouseHomePathsCount}} > 0), TRUE()) */
export function calcSpouseHomeLinksSpouseHomeHolds(tc: SpouseHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.spouse_home_stated_here)), erbBool3(erbCmp(vInt(tc.spouse_home_from_spouse_home_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the KeepsHouseAtHolds calculated field.
 *  TRUE when this row makes keepsHouseAt true from Subject to Object: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{IsStated}}, {{KeepsHouseAtIsIn}}, {{SpouseHomeIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcSpouseHomeLinksKeepsHouseAtHolds(tc: SpouseHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.spouse_home_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{IsStated}}, {{KeepsHouseAtIsIn}}, {{LivesAtIsIn}}, {{SpouseHomeIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcSpouseHomeLinksLivesAtHolds(tc: SpouseHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.lives_at_is_in)), erbBool3(vBool(tc.spouse_home_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the SpouseHomeIsConcluded calculated field.
 *  TRUE when spouseHome holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{SpouseHomeHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcSpouseHomeLinksSpouseHomeIsConcluded(tc: SpouseHomeLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.spouse_home_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the SpouseHomeIsStatedAndIn calculated field.
 *  TRUE when this row states spouseHome and spouseHome is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{SpouseHomeIsIn}}) */
export function calcSpouseHomeLinksSpouseHomeIsStatedAndIn(tc: SpouseHomeLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.spouse_home_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{SpouseHomeIsConcluded}}, 1, 0) */
export function calcSpouseHomeLinksConclusionCount(tc: SpouseHomeLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.spouse_home_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{SpouseHomeIsStatedAndIn}}, 1, 0) */
export function calcSpouseHomeLinksStatedCount(tc: SpouseHomeLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.spouse_home_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeSpouseHomeLinks(tc: SpouseHomeLinksRow): SpouseHomeLinksRow {
  // Level 1
  calcGuard(tc, spouseHomeLinksFieldTypes, "name", () => { tc.name = calcSpouseHomeLinksName(tc); });
  calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_stated_here", () => { tc.spouse_home_stated_here = calcSpouseHomeLinksSpouseHomeStatedHere(tc); });
  calcGuard(tc, spouseHomeLinksFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcSpouseHomeLinksKeepsHouseAtHolds(tc); });
  calcGuard(tc, spouseHomeLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcSpouseHomeLinksLivesAtHolds(tc); });
  calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_is_stated_and_in", () => { tc.spouse_home_is_stated_and_in = calcSpouseHomeLinksSpouseHomeIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_holds", () => { tc.spouse_home_holds = calcSpouseHomeLinksSpouseHomeHolds(tc); });
  calcGuard(tc, spouseHomeLinksFieldTypes, "stated_count", () => { tc.stated_count = calcSpouseHomeLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_is_concluded", () => { tc.spouse_home_is_concluded = calcSpouseHomeLinksSpouseHomeIsConcluded(tc); });
  // Level 4
  calcGuard(tc, spouseHomeLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcSpouseHomeLinksConclusionCount(tc); });
  return tc;
}

/** Reads SpouseHomeLinks rows from a JSON array file. */
export function loadSpouseHomeLinksRows(file: string): SpouseHomeLinksRow[] {
  return loadRows(file, { fields: spouseHomeLinksFieldTypes }) as unknown as SpouseHomeLinksRow[];
}

// =============================================================================
// ATTENDSLINKS TABLE
// attends: one row per pair it links.
// =============================================================================

/** A row in the AttendsLinks table. */
export interface AttendsLinksRow {
  attends_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether attends is part of the ontology. */
  attends_is_in: boolean | null;
  /** TRUE when this row states attends from Subject to Object. */
  attends_holds: boolean | null;
  /** Whether the individual at Subject is a Student. */
  subject_is_student: boolean | null;
  /** Whether the individual at Object is a BigSchool. */
  object_is_big_school: boolean | null;
  /** TRUE when attends holds on this row and nobody stated it: a conclusion. */
  attends_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states attends and attends is part of the ontology. */
  attends_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const attendsLinksFieldTypes: Record<string, FieldType> = {
  attends_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  attends_is_in: "*bool",
  attends_holds: "*bool",
  subject_is_student: "*bool",
  object_is_big_school: "*bool",
  attends_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  attends_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " attends ", {{ObjectLabel}}) */
export function calcAttendsLinksName(tc: AttendsLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" attends "), erbText(vStr(tc.object_label))));
}

/** Computes the AttendsHolds calculated field.
 *  TRUE when this row states attends from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{AttendsIsIn}}), TRUE()) */
export function calcAttendsLinksAttendsHolds(tc: AttendsLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.attends_is_in)))), () => vB(true), () => Null));
}

/** Computes the AttendsIsConcluded calculated field.
 *  TRUE when attends holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{AttendsHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcAttendsLinksAttendsIsConcluded(tc: AttendsLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.attends_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the AttendsIsStatedAndIn calculated field.
 *  TRUE when this row states attends and attends is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{AttendsIsIn}}) */
export function calcAttendsLinksAttendsIsStatedAndIn(tc: AttendsLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.attends_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{AttendsIsConcluded}}, 1, 0) */
export function calcAttendsLinksConclusionCount(tc: AttendsLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.attends_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{AttendsIsStatedAndIn}}, 1, 0) */
export function calcAttendsLinksStatedCount(tc: AttendsLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.attends_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeAttendsLinks(tc: AttendsLinksRow): AttendsLinksRow {
  // Level 1
  calcGuard(tc, attendsLinksFieldTypes, "name", () => { tc.name = calcAttendsLinksName(tc); });
  calcGuard(tc, attendsLinksFieldTypes, "attends_holds", () => { tc.attends_holds = calcAttendsLinksAttendsHolds(tc); });
  calcGuard(tc, attendsLinksFieldTypes, "attends_is_stated_and_in", () => { tc.attends_is_stated_and_in = calcAttendsLinksAttendsIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, attendsLinksFieldTypes, "attends_is_concluded", () => { tc.attends_is_concluded = calcAttendsLinksAttendsIsConcluded(tc); });
  calcGuard(tc, attendsLinksFieldTypes, "stated_count", () => { tc.stated_count = calcAttendsLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, attendsLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcAttendsLinksConclusionCount(tc); });
  return tc;
}

/** Reads AttendsLinks rows from a JSON array file. */
export function loadAttendsLinksRows(file: string): AttendsLinksRow[] {
  return loadRows(file, { fields: attendsLinksFieldTypes }) as unknown as AttendsLinksRow[];
}

// =============================================================================
// ISANCESTOROFLINKS TABLE
// isAncestorOf: one row per pair it links.
// =============================================================================

/** A row in the IsAncestorOfLinks table. */
export interface IsAncestorOfLinksRow {
  is_ancestor_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isAncestorOf is part of the ontology. */
  is_ancestor_of_is_in: boolean | null;
  /** TRUE when this row states isAncestorOf from Subject to Object. */
  is_ancestor_of_stated_here: boolean | null;
  /** How many rows of IsParentOfLinks make isAncestorOf true between this row's two ends. */
  is_ancestor_of_from_is_parent_of_links_count: number | null;
  /** TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over. */
  holds_directly: boolean | null;
  /** The transitive closure of isAncestorOf: every pair joined by one or more direct links. */
  is_ancestor_of_closure: unknown;
  /** 1 when the closure of isAncestorOf joins this row's two ends, by any number of links. */
  is_ancestor_of_reach_count: number | null;
  /** Whether the rule is switched on. Transitive: a transitive property holds over any number of its links. */
  transitive_is_on: boolean | null;
  /** TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on. */
  is_ancestor_of_holds: boolean | null;
  /** TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion. */
  is_ancestor_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology. */
  is_ancestor_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isAncestorOfLinksFieldTypes: Record<string, FieldType> = {
  is_ancestor_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_ancestor_of_is_in: "*bool",
  is_ancestor_of_stated_here: "*bool",
  is_ancestor_of_from_is_parent_of_links_count: "*int",
  holds_directly: "*bool",
  is_ancestor_of_closure: "any",
  is_ancestor_of_reach_count: "*int",
  transitive_is_on: "*bool",
  is_ancestor_of_holds: "*bool",
  is_ancestor_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_ancestor_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is ancestor of ", {{ObjectLabel}}) */
export function calcIsAncestorOfLinksName(tc: IsAncestorOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is ancestor of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsAncestorOfStatedHere calculated field.
 *  TRUE when this row states isAncestorOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsAncestorOfIsIn}}), TRUE()) */
export function calcIsAncestorOfLinksIsAncestorOfStatedHere(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_ancestor_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the HoldsDirectly calculated field.
 *  TRUE when isAncestorOf holds between this row's two ends without the Transitive rule: stated, or concluded by the other rules. These are the links the closure runs over.
 *  Formula: =IF(OR({{IsAncestorOfStatedHere}}, {{IsAncestorOfFromIsParentOfLinksCount}} > 0), TRUE()) */
export function calcIsAncestorOfLinksHoldsDirectly(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_ancestor_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_ancestor_of_from_is_parent_of_links_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfHolds calculated field.
 *  TRUE when isAncestorOf holds between this row's two ends: directly, or over any number of links when the Transitive rule is on.
 *  Formula: =IF(OR({{HoldsDirectly}}, AND({{TransitiveIsOn}}, {{IsAncestorOfReachCount}} > 0)), TRUE()) */
export function calcIsAncestorOfLinksIsAncestorOfHolds(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.holds_directly)), erbBool3(erbAnd(erbBool3(vBool(tc.transitive_is_on)), erbBool3(erbCmp(vInt(tc.is_ancestor_of_reach_count), ">", vI(0))))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfIsConcluded calculated field.
 *  TRUE when isAncestorOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsAncestorOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsAncestorOfLinksIsAncestorOfIsConcluded(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_ancestor_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsAncestorOfIsStatedAndIn calculated field.
 *  TRUE when this row states isAncestorOf and isAncestorOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsAncestorOfIsIn}}) */
export function calcIsAncestorOfLinksIsAncestorOfIsStatedAndIn(tc: IsAncestorOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_ancestor_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsAncestorOfIsConcluded}}, 1, 0) */
export function calcIsAncestorOfLinksConclusionCount(tc: IsAncestorOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_ancestor_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsAncestorOfIsStatedAndIn}}, 1, 0) */
export function calcIsAncestorOfLinksStatedCount(tc: IsAncestorOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_ancestor_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsAncestorOfLinks(tc: IsAncestorOfLinksRow): IsAncestorOfLinksRow {
  // Level 1
  calcGuard(tc, isAncestorOfLinksFieldTypes, "name", () => { tc.name = calcIsAncestorOfLinksName(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_stated_here", () => { tc.is_ancestor_of_stated_here = calcIsAncestorOfLinksIsAncestorOfStatedHere(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_stated_and_in", () => { tc.is_ancestor_of_is_stated_and_in = calcIsAncestorOfLinksIsAncestorOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isAncestorOfLinksFieldTypes, "holds_directly", () => { tc.holds_directly = calcIsAncestorOfLinksHoldsDirectly(tc); });
  calcGuard(tc, isAncestorOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsAncestorOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsAncestorOfLinksIsAncestorOfHolds(tc); });
  // Level 4
  calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_concluded", () => { tc.is_ancestor_of_is_concluded = calcIsAncestorOfLinksIsAncestorOfIsConcluded(tc); });
  // Level 5
  calcGuard(tc, isAncestorOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsAncestorOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsAncestorOfLinks rows from a JSON array file. */
export function loadIsAncestorOfLinksRows(file: string): IsAncestorOfLinksRow[] {
  return loadRows(file, { fields: isAncestorOfLinksFieldTypes }) as unknown as IsAncestorOfLinksRow[];
}

// =============================================================================
// KEEPSHOUSEATLINKS TABLE
// keepsHouseAt: one row per pair it links.
// =============================================================================

/** A row in the KeepsHouseAtLinks table. */
export interface KeepsHouseAtLinksRow {
  keeps_house_at_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether keepsHouseAt is part of the ontology. */
  keeps_house_at_is_in: boolean | null;
  /** TRUE when this row states keepsHouseAt from Subject to Object. */
  keeps_house_at_stated_here: boolean | null;
  /** How many rows of HasHomeLinks make keepsHouseAt true between this row's two ends. */
  keeps_house_at_from_has_home_links_count: number | null;
  /** How many rows of SpouseHomeLinks make keepsHouseAt true between this row's two ends. */
  keeps_house_at_from_spouse_home_links_count: number | null;
  /** How many rows of SpouseHomePaths make keepsHouseAt true between this row's two ends. */
  keeps_house_at_from_spouse_home_paths_count: number | null;
  /** TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table. */
  keeps_house_at_holds: boolean | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty. */
  lives_at_holds: boolean | null;
  /** TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion. */
  keeps_house_at_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology. */
  keeps_house_at_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const keepsHouseAtLinksFieldTypes: Record<string, FieldType> = {
  keeps_house_at_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  keeps_house_at_is_in: "*bool",
  keeps_house_at_stated_here: "*bool",
  keeps_house_at_from_has_home_links_count: "*int",
  keeps_house_at_from_spouse_home_links_count: "*int",
  keeps_house_at_from_spouse_home_paths_count: "*int",
  keeps_house_at_holds: "*bool",
  lives_at_is_in: "*bool",
  subproperty_is_on: "*bool",
  lives_at_holds: "*bool",
  keeps_house_at_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  keeps_house_at_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " keeps house at ", {{ObjectLabel}}) */
export function calcKeepsHouseAtLinksName(tc: KeepsHouseAtLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" keeps house at "), erbText(vStr(tc.object_label))));
}

/** Computes the KeepsHouseAtStatedHere calculated field.
 *  TRUE when this row states keepsHouseAt from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{KeepsHouseAtIsIn}}), TRUE()) */
export function calcKeepsHouseAtLinksKeepsHouseAtStatedHere(tc: KeepsHouseAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.keeps_house_at_is_in)))), () => vB(true), () => Null));
}

/** Computes the KeepsHouseAtHolds calculated field.
 *  TRUE when keepsHouseAt holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{KeepsHouseAtStatedHere}}, {{KeepsHouseAtFromHasHomeLinksCount}} > 0, {{KeepsHouseAtFromSpouseHomeLinksCount}} > 0, {{KeepsHouseAtFromSpouseHomePathsCount}} > 0), TRUE()) */
export function calcKeepsHouseAtLinksKeepsHouseAtHolds(tc: KeepsHouseAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.keeps_house_at_stated_here)), erbBool3(erbCmp(vInt(tc.keeps_house_at_from_has_home_links_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.keeps_house_at_from_spouse_home_links_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.keeps_house_at_from_spouse_home_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when this row makes livesAt true from Subject to Object: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{IsStated}}, {{KeepsHouseAtIsIn}}, {{LivesAtIsIn}}, {{SubpropertyIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcKeepsHouseAtLinksLivesAtHolds(tc: KeepsHouseAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.lives_at_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the KeepsHouseAtIsConcluded calculated field.
 *  TRUE when keepsHouseAt holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{KeepsHouseAtHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcKeepsHouseAtLinksKeepsHouseAtIsConcluded(tc: KeepsHouseAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.keeps_house_at_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the KeepsHouseAtIsStatedAndIn calculated field.
 *  TRUE when this row states keepsHouseAt and keepsHouseAt is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{KeepsHouseAtIsIn}}) */
export function calcKeepsHouseAtLinksKeepsHouseAtIsStatedAndIn(tc: KeepsHouseAtLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.keeps_house_at_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{KeepsHouseAtIsConcluded}}, 1, 0) */
export function calcKeepsHouseAtLinksConclusionCount(tc: KeepsHouseAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.keeps_house_at_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{KeepsHouseAtIsStatedAndIn}}, 1, 0) */
export function calcKeepsHouseAtLinksStatedCount(tc: KeepsHouseAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.keeps_house_at_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeKeepsHouseAtLinks(tc: KeepsHouseAtLinksRow): KeepsHouseAtLinksRow {
  // Level 1
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "name", () => { tc.name = calcKeepsHouseAtLinksName(tc); });
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_stated_here", () => { tc.keeps_house_at_stated_here = calcKeepsHouseAtLinksKeepsHouseAtStatedHere(tc); });
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcKeepsHouseAtLinksLivesAtHolds(tc); });
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_is_stated_and_in", () => { tc.keeps_house_at_is_stated_and_in = calcKeepsHouseAtLinksKeepsHouseAtIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcKeepsHouseAtLinksKeepsHouseAtHolds(tc); });
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcKeepsHouseAtLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_is_concluded", () => { tc.keeps_house_at_is_concluded = calcKeepsHouseAtLinksKeepsHouseAtIsConcluded(tc); });
  // Level 4
  calcGuard(tc, keepsHouseAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcKeepsHouseAtLinksConclusionCount(tc); });
  return tc;
}

/** Reads KeepsHouseAtLinks rows from a JSON array file. */
export function loadKeepsHouseAtLinksRows(file: string): KeepsHouseAtLinksRow[] {
  return loadRows(file, { fields: keepsHouseAtLinksFieldTypes }) as unknown as KeepsHouseAtLinksRow[];
}

// =============================================================================
// ISGRANDPARENTOFLINKS TABLE
// isGrandparentOf: one row per pair it links.
// =============================================================================

/** A row in the IsGrandparentOfLinks table. */
export interface IsGrandparentOfLinksRow {
  is_grandparent_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isGrandparentOf is part of the ontology. */
  is_grandparent_of_is_in: boolean | null;
  /** TRUE when this row states isGrandparentOf from Subject to Object. */
  is_grandparent_of_stated_here: boolean | null;
  /** How many rows of IsGrandparentOfPaths make isGrandparentOf true between this row's two ends. */
  is_grandparent_of_from_is_grandparent_of_paths_count: number | null;
  /** TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_grandparent_of_holds: boolean | null;
  /** TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion. */
  is_grandparent_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology. */
  is_grandparent_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isGrandparentOfLinksFieldTypes: Record<string, FieldType> = {
  is_grandparent_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_grandparent_of_is_in: "*bool",
  is_grandparent_of_stated_here: "*bool",
  is_grandparent_of_from_is_grandparent_of_paths_count: "*int",
  is_grandparent_of_holds: "*bool",
  is_grandparent_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_grandparent_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is grandparent of ", {{ObjectLabel}}) */
export function calcIsGrandparentOfLinksName(tc: IsGrandparentOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is grandparent of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsGrandparentOfStatedHere calculated field.
 *  TRUE when this row states isGrandparentOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsGrandparentOfIsIn}}), TRUE()) */
export function calcIsGrandparentOfLinksIsGrandparentOfStatedHere(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_grandparent_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfHolds calculated field.
 *  TRUE when isGrandparentOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsGrandparentOfStatedHere}}, {{IsGrandparentOfFromIsGrandparentOfPathsCount}} > 0), TRUE()) */
export function calcIsGrandparentOfLinksIsGrandparentOfHolds(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_grandparent_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_grandparent_of_from_is_grandparent_of_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfIsConcluded calculated field.
 *  TRUE when isGrandparentOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsGrandparentOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsGrandparentOfLinksIsGrandparentOfIsConcluded(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_grandparent_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfIsStatedAndIn calculated field.
 *  TRUE when this row states isGrandparentOf and isGrandparentOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsGrandparentOfIsIn}}) */
export function calcIsGrandparentOfLinksIsGrandparentOfIsStatedAndIn(tc: IsGrandparentOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_grandparent_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsGrandparentOfIsConcluded}}, 1, 0) */
export function calcIsGrandparentOfLinksConclusionCount(tc: IsGrandparentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_grandparent_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsGrandparentOfIsStatedAndIn}}, 1, 0) */
export function calcIsGrandparentOfLinksStatedCount(tc: IsGrandparentOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_grandparent_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsGrandparentOfLinks(tc: IsGrandparentOfLinksRow): IsGrandparentOfLinksRow {
  // Level 1
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "name", () => { tc.name = calcIsGrandparentOfLinksName(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_stated_here", () => { tc.is_grandparent_of_stated_here = calcIsGrandparentOfLinksIsGrandparentOfStatedHere(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_stated_and_in", () => { tc.is_grandparent_of_is_stated_and_in = calcIsGrandparentOfLinksIsGrandparentOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfLinksIsGrandparentOfHolds(tc); });
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsGrandparentOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_concluded", () => { tc.is_grandparent_of_is_concluded = calcIsGrandparentOfLinksIsGrandparentOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isGrandparentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsGrandparentOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsGrandparentOfLinks rows from a JSON array file. */
export function loadIsGrandparentOfLinksRows(file: string): IsGrandparentOfLinksRow[] {
  return loadRows(file, { fields: isGrandparentOfLinksFieldTypes }) as unknown as IsGrandparentOfLinksRow[];
}

// =============================================================================
// ISSIBLINGOFLINKS TABLE
// isSiblingOf: one row per pair it links.
// =============================================================================

/** A row in the IsSiblingOfLinks table. */
export interface IsSiblingOfLinksRow {
  is_sibling_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isSiblingOf is part of the ontology. */
  is_sibling_of_is_in: boolean | null;
  /** TRUE when this row states isSiblingOf from Subject to Object. */
  is_sibling_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_sibling_of_holds_reversed: boolean | null;
  /** How many rows of IsSiblingOfLinks make isSiblingOf true between this row's two ends. */
  is_sibling_of_from_is_sibling_of_links_reversed_count: number | null;
  /** TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_sibling_of_holds: boolean | null;
  /** TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion. */
  is_sibling_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology. */
  is_sibling_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isSiblingOfLinksFieldTypes: Record<string, FieldType> = {
  is_sibling_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_sibling_of_is_in: "*bool",
  is_sibling_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_sibling_of_holds_reversed: "*bool",
  is_sibling_of_from_is_sibling_of_links_reversed_count: "*int",
  is_sibling_of_holds: "*bool",
  is_sibling_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_sibling_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is sibling of ", {{ObjectLabel}}) */
export function calcIsSiblingOfLinksName(tc: IsSiblingOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is sibling of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsSiblingOfStatedHere calculated field.
 *  TRUE when this row states isSiblingOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsSiblingOfIsIn}}), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfStatedHere(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_sibling_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfHoldsReversed calculated field.
 *  TRUE when this row makes isSiblingOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsSiblingOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfHoldsReversed(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_sibling_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfHolds calculated field.
 *  TRUE when isSiblingOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsSiblingOfStatedHere}}, {{IsSiblingOfFromIsSiblingOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfHolds(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_sibling_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_sibling_of_from_is_sibling_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfIsConcluded calculated field.
 *  TRUE when isSiblingOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsSiblingOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsSiblingOfLinksIsSiblingOfIsConcluded(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_sibling_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsSiblingOfIsStatedAndIn calculated field.
 *  TRUE when this row states isSiblingOf and isSiblingOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsSiblingOfIsIn}}) */
export function calcIsSiblingOfLinksIsSiblingOfIsStatedAndIn(tc: IsSiblingOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_sibling_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsSiblingOfIsConcluded}}, 1, 0) */
export function calcIsSiblingOfLinksConclusionCount(tc: IsSiblingOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_sibling_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsSiblingOfIsStatedAndIn}}, 1, 0) */
export function calcIsSiblingOfLinksStatedCount(tc: IsSiblingOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_sibling_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsSiblingOfLinks(tc: IsSiblingOfLinksRow): IsSiblingOfLinksRow {
  // Level 1
  calcGuard(tc, isSiblingOfLinksFieldTypes, "name", () => { tc.name = calcIsSiblingOfLinksName(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_stated_here", () => { tc.is_sibling_of_stated_here = calcIsSiblingOfLinksIsSiblingOfStatedHere(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds_reversed", () => { tc.is_sibling_of_holds_reversed = calcIsSiblingOfLinksIsSiblingOfHoldsReversed(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_stated_and_in", () => { tc.is_sibling_of_is_stated_and_in = calcIsSiblingOfLinksIsSiblingOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds", () => { tc.is_sibling_of_holds = calcIsSiblingOfLinksIsSiblingOfHolds(tc); });
  calcGuard(tc, isSiblingOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSiblingOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_concluded", () => { tc.is_sibling_of_is_concluded = calcIsSiblingOfLinksIsSiblingOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isSiblingOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSiblingOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsSiblingOfLinks rows from a JSON array file. */
export function loadIsSiblingOfLinksRows(file: string): IsSiblingOfLinksRow[] {
  return loadRows(file, { fields: isSiblingOfLinksFieldTypes }) as unknown as IsSiblingOfLinksRow[];
}

// =============================================================================
// LIVESATLINKS TABLE
// livesAt: one row per pair it links.
// =============================================================================

/** A row in the LivesAtLinks table. */
export interface LivesAtLinksRow {
  lives_at_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** TRUE when this row states livesAt from Subject to Object. */
  lives_at_stated_here: boolean | null;
  /** How many rows of HasHomeLinks make livesAt true between this row's two ends. */
  lives_at_from_has_home_links_count: number | null;
  /** How many rows of KeepsHouseAtLinks make livesAt true between this row's two ends. */
  lives_at_from_keeps_house_at_links_count: number | null;
  /** How many rows of ParentHomeLinks make livesAt true between this row's two ends. */
  lives_at_from_parent_home_links_count: number | null;
  /** How many rows of ParentHomePaths make livesAt true between this row's two ends. */
  lives_at_from_parent_home_paths_count: number | null;
  /** How many rows of SpouseHomeLinks make livesAt true between this row's two ends. */
  lives_at_from_spouse_home_links_count: number | null;
  /** How many rows of SpouseHomePaths make livesAt true between this row's two ends. */
  lives_at_from_spouse_home_paths_count: number | null;
  /** TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table. */
  lives_at_holds: boolean | null;
  /** TRUE when livesAt holds on this row and nobody stated it: a conclusion. */
  lives_at_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states livesAt and livesAt is part of the ontology. */
  lives_at_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const livesAtLinksFieldTypes: Record<string, FieldType> = {
  lives_at_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  lives_at_is_in: "*bool",
  lives_at_stated_here: "*bool",
  lives_at_from_has_home_links_count: "*int",
  lives_at_from_keeps_house_at_links_count: "*int",
  lives_at_from_parent_home_links_count: "*int",
  lives_at_from_parent_home_paths_count: "*int",
  lives_at_from_spouse_home_links_count: "*int",
  lives_at_from_spouse_home_paths_count: "*int",
  lives_at_holds: "*bool",
  lives_at_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  lives_at_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " lives at ", {{ObjectLabel}}) */
export function calcLivesAtLinksName(tc: LivesAtLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" lives at "), erbText(vStr(tc.object_label))));
}

/** Computes the LivesAtStatedHere calculated field.
 *  TRUE when this row states livesAt from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{LivesAtIsIn}}), TRUE()) */
export function calcLivesAtLinksLivesAtStatedHere(tc: LivesAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.lives_at_is_in)))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when livesAt holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{LivesAtStatedHere}}, {{LivesAtFromHasHomeLinksCount}} > 0, {{LivesAtFromKeepsHouseAtLinksCount}} > 0, {{LivesAtFromParentHomeLinksCount}} > 0, {{LivesAtFromParentHomePathsCount}} > 0, {{LivesAtFromSpouseHomeLinksCount}} > 0, {{LivesAtFromSpouseHomePathsCount}} > 0), TRUE()) */
export function calcLivesAtLinksLivesAtHolds(tc: LivesAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.lives_at_stated_here)), erbBool3(erbCmp(vInt(tc.lives_at_from_has_home_links_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.lives_at_from_keeps_house_at_links_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.lives_at_from_parent_home_links_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.lives_at_from_parent_home_paths_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.lives_at_from_spouse_home_links_count), ">", vI(0))), erbBool3(erbCmp(vInt(tc.lives_at_from_spouse_home_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the LivesAtIsConcluded calculated field.
 *  TRUE when livesAt holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{LivesAtHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcLivesAtLinksLivesAtIsConcluded(tc: LivesAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.lives_at_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the LivesAtIsStatedAndIn calculated field.
 *  TRUE when this row states livesAt and livesAt is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{LivesAtIsIn}}) */
export function calcLivesAtLinksLivesAtIsStatedAndIn(tc: LivesAtLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.lives_at_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{LivesAtIsConcluded}}, 1, 0) */
export function calcLivesAtLinksConclusionCount(tc: LivesAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.lives_at_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{LivesAtIsStatedAndIn}}, 1, 0) */
export function calcLivesAtLinksStatedCount(tc: LivesAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.lives_at_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeLivesAtLinks(tc: LivesAtLinksRow): LivesAtLinksRow {
  // Level 1
  calcGuard(tc, livesAtLinksFieldTypes, "name", () => { tc.name = calcLivesAtLinksName(tc); });
  calcGuard(tc, livesAtLinksFieldTypes, "lives_at_stated_here", () => { tc.lives_at_stated_here = calcLivesAtLinksLivesAtStatedHere(tc); });
  calcGuard(tc, livesAtLinksFieldTypes, "lives_at_is_stated_and_in", () => { tc.lives_at_is_stated_and_in = calcLivesAtLinksLivesAtIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, livesAtLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcLivesAtLinksLivesAtHolds(tc); });
  calcGuard(tc, livesAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcLivesAtLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, livesAtLinksFieldTypes, "lives_at_is_concluded", () => { tc.lives_at_is_concluded = calcLivesAtLinksLivesAtIsConcluded(tc); });
  // Level 4
  calcGuard(tc, livesAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcLivesAtLinksConclusionCount(tc); });
  return tc;
}

/** Reads LivesAtLinks rows from a JSON array file. */
export function loadLivesAtLinksRows(file: string): LivesAtLinksRow[] {
  return loadRows(file, { fields: livesAtLinksFieldTypes }) as unknown as LivesAtLinksRow[];
}

// =============================================================================
// TEACHESATLINKS TABLE
// teachesAt: one row per pair it links.
// =============================================================================

/** A row in the TeachesAtLinks table. */
export interface TeachesAtLinksRow {
  teaches_at_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether teachesAt is part of the ontology. */
  teaches_at_is_in: boolean | null;
  /** TRUE when this row states teachesAt from Subject to Object. */
  teaches_at_stated_here: boolean | null;
  /** How many rows of TeachesAtPaths make teachesAt true between this row's two ends. */
  teaches_at_from_teaches_at_paths_count: number | null;
  /** TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table. */
  teaches_at_holds: boolean | null;
  /** TRUE when teachesAt holds on this row and nobody stated it: a conclusion. */
  teaches_at_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states teachesAt and teachesAt is part of the ontology. */
  teaches_at_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const teachesAtLinksFieldTypes: Record<string, FieldType> = {
  teaches_at_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  teaches_at_is_in: "*bool",
  teaches_at_stated_here: "*bool",
  teaches_at_from_teaches_at_paths_count: "*int",
  teaches_at_holds: "*bool",
  teaches_at_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  teaches_at_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " teaches at ", {{ObjectLabel}}) */
export function calcTeachesAtLinksName(tc: TeachesAtLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" teaches at "), erbText(vStr(tc.object_label))));
}

/** Computes the TeachesAtStatedHere calculated field.
 *  TRUE when this row states teachesAt from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{TeachesAtIsIn}}), TRUE()) */
export function calcTeachesAtLinksTeachesAtStatedHere(tc: TeachesAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.teaches_at_is_in)))), () => vB(true), () => Null));
}

/** Computes the TeachesAtHolds calculated field.
 *  TRUE when teachesAt holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{TeachesAtStatedHere}}, {{TeachesAtFromTeachesAtPathsCount}} > 0), TRUE()) */
export function calcTeachesAtLinksTeachesAtHolds(tc: TeachesAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.teaches_at_stated_here)), erbBool3(erbCmp(vInt(tc.teaches_at_from_teaches_at_paths_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the TeachesAtIsConcluded calculated field.
 *  TRUE when teachesAt holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{TeachesAtHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcTeachesAtLinksTeachesAtIsConcluded(tc: TeachesAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.teaches_at_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the TeachesAtIsStatedAndIn calculated field.
 *  TRUE when this row states teachesAt and teachesAt is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{TeachesAtIsIn}}) */
export function calcTeachesAtLinksTeachesAtIsStatedAndIn(tc: TeachesAtLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.teaches_at_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{TeachesAtIsConcluded}}, 1, 0) */
export function calcTeachesAtLinksConclusionCount(tc: TeachesAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.teaches_at_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{TeachesAtIsStatedAndIn}}, 1, 0) */
export function calcTeachesAtLinksStatedCount(tc: TeachesAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.teaches_at_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeTeachesAtLinks(tc: TeachesAtLinksRow): TeachesAtLinksRow {
  // Level 1
  calcGuard(tc, teachesAtLinksFieldTypes, "name", () => { tc.name = calcTeachesAtLinksName(tc); });
  calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_stated_here", () => { tc.teaches_at_stated_here = calcTeachesAtLinksTeachesAtStatedHere(tc); });
  calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_is_stated_and_in", () => { tc.teaches_at_is_stated_and_in = calcTeachesAtLinksTeachesAtIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_holds", () => { tc.teaches_at_holds = calcTeachesAtLinksTeachesAtHolds(tc); });
  calcGuard(tc, teachesAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcTeachesAtLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_is_concluded", () => { tc.teaches_at_is_concluded = calcTeachesAtLinksTeachesAtIsConcluded(tc); });
  // Level 4
  calcGuard(tc, teachesAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcTeachesAtLinksConclusionCount(tc); });
  return tc;
}

/** Reads TeachesAtLinks rows from a JSON array file. */
export function loadTeachesAtLinksRows(file: string): TeachesAtLinksRow[] {
  return loadRows(file, { fields: teachesAtLinksFieldTypes }) as unknown as TeachesAtLinksRow[];
}

// =============================================================================
// ISCLASSMATEOFLINKS TABLE
// isClassmateOf: one row per pair it links.
// =============================================================================

/** A row in the IsClassmateOfLinks table. */
export interface IsClassmateOfLinksRow {
  is_classmate_of_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether isClassmateOf is part of the ontology. */
  is_classmate_of_is_in: boolean | null;
  /** TRUE when this row states isClassmateOf from Subject to Object. */
  is_classmate_of_stated_here: boolean | null;
  /** Whether the rule is switched on. Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric. */
  is_classmate_of_holds_reversed: boolean | null;
  /** How many rows of IsClassmateOfLinks make isClassmateOf true between this row's two ends. */
  is_classmate_of_from_is_classmate_of_links_reversed_count: number | null;
  /** TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table. */
  is_classmate_of_holds: boolean | null;
  /** TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion. */
  is_classmate_of_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology. */
  is_classmate_of_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const isClassmateOfLinksFieldTypes: Record<string, FieldType> = {
  is_classmate_of_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  is_classmate_of_is_in: "*bool",
  is_classmate_of_stated_here: "*bool",
  symmetric_is_on: "*bool",
  is_classmate_of_holds_reversed: "*bool",
  is_classmate_of_from_is_classmate_of_links_reversed_count: "*int",
  is_classmate_of_holds: "*bool",
  is_classmate_of_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  is_classmate_of_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " is classmate of ", {{ObjectLabel}}) */
export function calcIsClassmateOfLinksName(tc: IsClassmateOfLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" is classmate of "), erbText(vStr(tc.object_label))));
}

/** Computes the IsClassmateOfStatedHere calculated field.
 *  TRUE when this row states isClassmateOf from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{IsClassmateOfIsIn}}), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfStatedHere(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_classmate_of_is_in)))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfHoldsReversed calculated field.
 *  TRUE when this row makes isClassmateOf true from Object to Subject: stated, or concluded by the rules symmetric.
 *  Formula: =IF(AND({{IsStated}}, {{IsClassmateOfIsIn}}, {{SymmetricIsOn}}, {{Subject}} <> {{Object}}), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfHoldsReversed(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_classmate_of_is_in)), erbBool3(vBool(tc.symmetric_is_on)), erbBool3(erbNe(erbNullif(vStr(tc.subject)), erbNullif(vStr(tc.object)))))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfHolds calculated field.
 *  TRUE when isClassmateOf holds from Subject to Object: stated here, or made true by a row of another table.
 *  Formula: =IF(OR({{IsClassmateOfStatedHere}}, {{IsClassmateOfFromIsClassmateOfLinksReversedCount}} > 0), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfHolds(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbOr(erbBool3(vBool(tc.is_classmate_of_stated_here)), erbBool3(erbCmp(vInt(tc.is_classmate_of_from_is_classmate_of_links_reversed_count), ">", vI(0))))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfIsConcluded calculated field.
 *  TRUE when isClassmateOf holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{IsClassmateOfHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcIsClassmateOfLinksIsClassmateOfIsConcluded(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.is_classmate_of_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the IsClassmateOfIsStatedAndIn calculated field.
 *  TRUE when this row states isClassmateOf and isClassmateOf is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{IsClassmateOfIsIn}}) */
export function calcIsClassmateOfLinksIsClassmateOfIsStatedAndIn(tc: IsClassmateOfLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.is_classmate_of_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{IsClassmateOfIsConcluded}}, 1, 0) */
export function calcIsClassmateOfLinksConclusionCount(tc: IsClassmateOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_classmate_of_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{IsClassmateOfIsStatedAndIn}}, 1, 0) */
export function calcIsClassmateOfLinksStatedCount(tc: IsClassmateOfLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.is_classmate_of_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsClassmateOfLinks(tc: IsClassmateOfLinksRow): IsClassmateOfLinksRow {
  // Level 1
  calcGuard(tc, isClassmateOfLinksFieldTypes, "name", () => { tc.name = calcIsClassmateOfLinksName(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_stated_here", () => { tc.is_classmate_of_stated_here = calcIsClassmateOfLinksIsClassmateOfStatedHere(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds_reversed", () => { tc.is_classmate_of_holds_reversed = calcIsClassmateOfLinksIsClassmateOfHoldsReversed(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_stated_and_in", () => { tc.is_classmate_of_is_stated_and_in = calcIsClassmateOfLinksIsClassmateOfIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds", () => { tc.is_classmate_of_holds = calcIsClassmateOfLinksIsClassmateOfHolds(tc); });
  calcGuard(tc, isClassmateOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsClassmateOfLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_concluded", () => { tc.is_classmate_of_is_concluded = calcIsClassmateOfLinksIsClassmateOfIsConcluded(tc); });
  // Level 4
  calcGuard(tc, isClassmateOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsClassmateOfLinksConclusionCount(tc); });
  return tc;
}

/** Reads IsClassmateOfLinks rows from a JSON array file. */
export function loadIsClassmateOfLinksRows(file: string): IsClassmateOfLinksRow[] {
  return loadRows(file, { fields: isClassmateOfLinksFieldTypes }) as unknown as IsClassmateOfLinksRow[];
}

// =============================================================================
// PLAYSATLINKS TABLE
// playsAt: one row per pair it links.
// =============================================================================

/** A row in the PlaysAtLinks table. */
export interface PlaysAtLinksRow {
  plays_at_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether playsAt is part of the ontology. */
  plays_at_is_in: boolean | null;
  /** TRUE when this row states playsAt from Subject to Object. */
  plays_at_holds: boolean | null;
  /** TRUE when playsAt holds on this row and nobody stated it: a conclusion. */
  plays_at_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states playsAt and playsAt is part of the ontology. */
  plays_at_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const playsAtLinksFieldTypes: Record<string, FieldType> = {
  plays_at_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  plays_at_is_in: "*bool",
  plays_at_holds: "*bool",
  plays_at_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  plays_at_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " plays at ", {{ObjectLabel}}) */
export function calcPlaysAtLinksName(tc: PlaysAtLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" plays at "), erbText(vStr(tc.object_label))));
}

/** Computes the PlaysAtHolds calculated field.
 *  TRUE when this row states playsAt from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{PlaysAtIsIn}}), TRUE()) */
export function calcPlaysAtLinksPlaysAtHolds(tc: PlaysAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.plays_at_is_in)))), () => vB(true), () => Null));
}

/** Computes the PlaysAtIsConcluded calculated field.
 *  TRUE when playsAt holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{PlaysAtHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcPlaysAtLinksPlaysAtIsConcluded(tc: PlaysAtLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.plays_at_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the PlaysAtIsStatedAndIn calculated field.
 *  TRUE when this row states playsAt and playsAt is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{PlaysAtIsIn}}) */
export function calcPlaysAtLinksPlaysAtIsStatedAndIn(tc: PlaysAtLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.plays_at_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{PlaysAtIsConcluded}}, 1, 0) */
export function calcPlaysAtLinksConclusionCount(tc: PlaysAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.plays_at_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{PlaysAtIsStatedAndIn}}, 1, 0) */
export function calcPlaysAtLinksStatedCount(tc: PlaysAtLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.plays_at_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computePlaysAtLinks(tc: PlaysAtLinksRow): PlaysAtLinksRow {
  // Level 1
  calcGuard(tc, playsAtLinksFieldTypes, "name", () => { tc.name = calcPlaysAtLinksName(tc); });
  calcGuard(tc, playsAtLinksFieldTypes, "plays_at_holds", () => { tc.plays_at_holds = calcPlaysAtLinksPlaysAtHolds(tc); });
  calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_stated_and_in", () => { tc.plays_at_is_stated_and_in = calcPlaysAtLinksPlaysAtIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_concluded", () => { tc.plays_at_is_concluded = calcPlaysAtLinksPlaysAtIsConcluded(tc); });
  calcGuard(tc, playsAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcPlaysAtLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, playsAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcPlaysAtLinksConclusionCount(tc); });
  return tc;
}

/** Reads PlaysAtLinks rows from a JSON array file. */
export function loadPlaysAtLinksRows(file: string): PlaysAtLinksRow[] {
  return loadRows(file, { fields: playsAtLinksFieldTypes }) as unknown as PlaysAtLinksRow[];
}

// =============================================================================
// TEACHESLINKS TABLE
// teaches: one row per pair it links.
// =============================================================================

/** A row in the TeachesLinks table. */
export interface TeachesLinksRow {
  teaches_links_id: string | null;
  /** The row in words. */
  name: string | null;
  subject: string | null;
  object: string | null;
  is_stated: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether teaches is part of the ontology. */
  teaches_is_in: boolean | null;
  /** TRUE when this row states teaches from Subject to Object. */
  teaches_holds: boolean | null;
  /** TRUE when teaches holds on this row and nobody stated it: a conclusion. */
  teaches_is_concluded: boolean | null;
  /** The name of the individual the row begins at. */
  subject_label: string | null;
  /** The name of the individual the row ends at. */
  object_label: string | null;
  /** TRUE when this row states teaches and teaches is part of the ontology. */
  teaches_is_stated_and_in: boolean | null;
  /** How many conclusions are counted on this row. */
  conclusion_count: number | null;
  /** How many facts this row states. */
  stated_count: number | null;
  _erb_errors?: Record<string, string>;
}

const teachesLinksFieldTypes: Record<string, FieldType> = {
  teaches_links_id: "*string",
  name: "*string",
  subject: "*string",
  object: "*string",
  is_stated: "*bool",
  reasoning: "*string",
  teaches_is_in: "*bool",
  teaches_holds: "*bool",
  teaches_is_concluded: "*bool",
  subject_label: "*string",
  object_label: "*string",
  teaches_is_stated_and_in: "*bool",
  conclusion_count: "*int",
  stated_count: "*int",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{SubjectLabel}}, " teaches ", {{ObjectLabel}}) */
export function calcTeachesLinksName(tc: TeachesLinksRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.subject_label)), vS(" teaches "), erbText(vStr(tc.object_label))));
}

/** Computes the TeachesHolds calculated field.
 *  TRUE when this row states teaches from Subject to Object.
 *  Formula: =IF(AND({{IsStated}}, {{TeachesIsIn}}), TRUE()) */
export function calcTeachesLinksTeachesHolds(tc: TeachesLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.teaches_is_in)))), () => vB(true), () => Null));
}

/** Computes the TeachesIsConcluded calculated field.
 *  TRUE when teaches holds on this row and nobody stated it: a conclusion.
 *  Formula: =IF(AND({{TeachesHolds}}, NOT({{IsStated}})), TRUE()) */
export function calcTeachesLinksTeachesIsConcluded(tc: TeachesLinksRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.teaches_holds)), erbBool3(erbNot(erbIsTrue(vBool(tc.is_stated)))))), () => vB(true), () => Null));
}

/** Computes the TeachesIsStatedAndIn calculated field.
 *  TRUE when this row states teaches and teaches is part of the ontology.
 *  Formula: =AND({{IsStated}}, {{TeachesIsIn}}) */
export function calcTeachesLinksTeachesIsStatedAndIn(tc: TeachesLinksRow): boolean | null {
  return toBoolPtr(erbAnd(erbIsTrue(vBool(tc.is_stated)), erbBool3(vBool(tc.teaches_is_in))));
}

/** Computes the ConclusionCount calculated field.
 *  How many conclusions are counted on this row.
 *  Formula: =IF({{TeachesIsConcluded}}, 1, 0) */
export function calcTeachesLinksConclusionCount(tc: TeachesLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.teaches_is_concluded)), () => vI(1), () => vI(0))));
}

/** Computes the StatedCount calculated field.
 *  How many facts this row states.
 *  Formula: =IF({{TeachesIsStatedAndIn}}, 1, 0) */
export function calcTeachesLinksStatedCount(tc: TeachesLinksRow): number | null {
  return toIntPtr(erbInteger(erbIf(erbBool3(vBool(tc.teaches_is_stated_and_in)), () => vI(1), () => vI(0))));
}

/** Computes every calculated field of the row in dependency order. */
export function computeTeachesLinks(tc: TeachesLinksRow): TeachesLinksRow {
  // Level 1
  calcGuard(tc, teachesLinksFieldTypes, "name", () => { tc.name = calcTeachesLinksName(tc); });
  calcGuard(tc, teachesLinksFieldTypes, "teaches_holds", () => { tc.teaches_holds = calcTeachesLinksTeachesHolds(tc); });
  calcGuard(tc, teachesLinksFieldTypes, "teaches_is_stated_and_in", () => { tc.teaches_is_stated_and_in = calcTeachesLinksTeachesIsStatedAndIn(tc); });
  // Level 2
  calcGuard(tc, teachesLinksFieldTypes, "teaches_is_concluded", () => { tc.teaches_is_concluded = calcTeachesLinksTeachesIsConcluded(tc); });
  calcGuard(tc, teachesLinksFieldTypes, "stated_count", () => { tc.stated_count = calcTeachesLinksStatedCount(tc); });
  // Level 3
  calcGuard(tc, teachesLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcTeachesLinksConclusionCount(tc); });
  return tc;
}

/** Reads TeachesLinks rows from a JSON array file. */
export function loadTeachesLinksRows(file: string): TeachesLinksRow[] {
  return loadRows(file, { fields: teachesLinksFieldTypes }) as unknown as TeachesLinksRow[];
}

// =============================================================================
// ERBTABLES TABLE
// =============================================================================

/** A row in the ERBTables table. */
export interface ERBTablesRow {
  erb_table_id: string | null;
  table_name: string | null;
  ontology_role: string | null;
  ontology_label: string | null;
  rdfs_label: string | null;
  subject_field: string | null;
  object_field: string | null;
  value_field: string | null;
  stated_field: string | null;
  inverse_label: string | null;
  inverse_rdfs_label: string | null;
  inverse_stated_field: string | null;
  is_symmetric: boolean | null;
  is_transitive: boolean | null;
  is_functional: boolean | null;
  is_irreflexive: boolean | null;
  is_asymmetric: boolean | null;
  sub_property_of: string | null;
  disjoint_with: string | null;
  chain_of: string | null;
  chain_from: string | null;
  domain_class: string | null;
  range_class: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBTablesFieldTypes: Record<string, FieldType> = {
  erb_table_id: "*string",
  table_name: "*string",
  ontology_role: "*string",
  ontology_label: "*string",
  rdfs_label: "*string",
  subject_field: "*string",
  object_field: "*string",
  value_field: "*string",
  stated_field: "*string",
  inverse_label: "*string",
  inverse_rdfs_label: "*string",
  inverse_stated_field: "*string",
  is_symmetric: "*bool",
  is_transitive: "*bool",
  is_functional: "*bool",
  is_irreflexive: "*bool",
  is_asymmetric: "*bool",
  sub_property_of: "*string",
  disjoint_with: "*string",
  chain_of: "*string",
  chain_from: "*string",
  domain_class: "*string",
  range_class: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBTables(tc: ERBTablesRow): ERBTablesRow {
  return tc;
}

/** Reads ERBTables rows from a JSON array file. */
export function loadERBTablesRows(file: string): ERBTablesRow[] {
  return loadRows(file, { fields: eRBTablesFieldTypes }) as unknown as ERBTablesRow[];
}

// =============================================================================
// ERBFIELDS TABLE
// =============================================================================

/** A row in the ERBFields table. */
export interface ERBFieldsRow {
  erb_field_id: string | null;
  erb_table: string | null;
  field_name: string | null;
  ontology_role: string | null;
  ontology_label: string | null;
  type_of: string | null;
  rdfs_label: string | null;
  disjoint_classes: string | null;
  rows_are_distinct: boolean | null;
  is_functional: boolean | null;
  is_symmetric: boolean | null;
  is_transitive: boolean | null;
  is_irreflexive: boolean | null;
  is_asymmetric: boolean | null;
  sub_property_of: string | null;
  disjoint_with: string | null;
  domain_class: string | null;
  range_class: string | null;
  intersection_of: string | null;
  on_property: string | null;
  on_inverse: boolean | null;
  has_value: string | null;
  some_values_from: string | null;
  min_count: number | null;
  on_class: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBFieldsFieldTypes: Record<string, FieldType> = {
  erb_field_id: "*string",
  erb_table: "*string",
  field_name: "*string",
  ontology_role: "*string",
  ontology_label: "*string",
  type_of: "*string",
  rdfs_label: "*string",
  disjoint_classes: "*string",
  rows_are_distinct: "*bool",
  is_functional: "*bool",
  is_symmetric: "*bool",
  is_transitive: "*bool",
  is_irreflexive: "*bool",
  is_asymmetric: "*bool",
  sub_property_of: "*string",
  disjoint_with: "*string",
  domain_class: "*string",
  range_class: "*string",
  intersection_of: "*string",
  on_property: "*string",
  on_inverse: "*bool",
  has_value: "*string",
  some_values_from: "*string",
  min_count: "*int",
  on_class: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBFields(tc: ERBFieldsRow): ERBFieldsRow {
  return tc;
}

/** Reads ERBFields rows from a JSON array file. */
export function loadERBFieldsRows(file: string): ERBFieldsRow[] {
  return loadRows(file, { fields: eRBFieldsFieldTypes }) as unknown as ERBFieldsRow[];
}

// =============================================================================
// ERBONTOLOGYAXIOMS TABLE
// What the ontology says that the tables above do not hold, kept as it is.
// =============================================================================

/** A row in the ERBOntologyAxioms table. */
export interface ERBOntologyAxiomsRow {
  erb_ontology_axiom_id: string | null;
  subject: string | null;
  predicate: string | null;
  object: string | null;
  object_is_literal: boolean | null;
  datatype: string | null;
  turtle: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBOntologyAxiomsFieldTypes: Record<string, FieldType> = {
  erb_ontology_axiom_id: "*string",
  subject: "*string",
  predicate: "*string",
  object: "*string",
  object_is_literal: "*bool",
  datatype: "*string",
  turtle: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBOntologyAxioms(tc: ERBOntologyAxiomsRow): ERBOntologyAxiomsRow {
  return tc;
}

/** Reads ERBOntologyAxioms rows from a JSON array file. */
export function loadERBOntologyAxiomsRows(file: string): ERBOntologyAxiomsRow[] {
  return loadRows(file, { fields: eRBOntologyAxiomsFieldTypes }) as unknown as ERBOntologyAxiomsRow[];
}

// =============================================================================
// VOCABULARIES TABLE
// =============================================================================

/** A row in the Vocabularies table. */
export interface VocabulariesRow {
  vocabulary_id: string | null;
  label: string | null;
  namespace: string | null;
  _erb_errors?: Record<string, string>;
}

const vocabulariesFieldTypes: Record<string, FieldType> = {
  vocabulary_id: "*string",
  label: "*string",
  namespace: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularies(tc: VocabulariesRow): VocabulariesRow {
  return tc;
}

/** Reads Vocabularies rows from a JSON array file. */
export function loadVocabulariesRows(file: string): VocabulariesRow[] {
  return loadRows(file, { fields: vocabulariesFieldTypes }) as unknown as VocabulariesRow[];
}

// =============================================================================
// VOCABULARYLINKS TABLE
// =============================================================================

/** A row in the VocabularyLinks table. */
export interface VocabularyLinksRow {
  vocabulary_link_id: string | null;
  thing: string | null;
  property: string | null;
  relation: string | null;
  vocabulary: string | null;
  local_name: string | null;
  outside_label: string | null;
  _erb_errors?: Record<string, string>;
}

const vocabularyLinksFieldTypes: Record<string, FieldType> = {
  vocabulary_link_id: "*string",
  thing: "*string",
  property: "*string",
  relation: "*string",
  vocabulary: "*string",
  local_name: "*string",
  outside_label: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeVocabularyLinks(tc: VocabularyLinksRow): VocabularyLinksRow {
  return tc;
}

/** Reads VocabularyLinks rows from a JSON array file. */
export function loadVocabularyLinksRows(file: string): VocabularyLinksRow[] {
  return loadRows(file, { fields: vocabularyLinksFieldTypes }) as unknown as VocabularyLinksRow[];
}

// =============================================================================
// REASONING TABLE
// Which rules are switched on. One row; every table reads its switches from it.
// =============================================================================

/** A row in the Reasoning table. */
export interface ReasoningRow {
  /** The one row: the rules that are switched on. */
  reasoning_id: string | null;
  /** Inverse: a fact of a property is the fact of its inverse read the other way. */
  inverse_is_on: boolean | null;
  /** Symmetric: a fact of a symmetric property holds both ways. */
  symmetric_is_on: boolean | null;
  /** Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** Transitive: a transitive property holds over any number of its links. */
  transitive_is_on: boolean | null;
  /** Domain and range: what a property is said of, and what it links to, is of the property's classes. */
  domain_range_is_on: boolean | null;
  /** Subclass: a member of a class is a member of each class it is a kind of. */
  subclass_is_on: boolean | null;
  /** Disjoint: two properties, or two classes, that are disjoint and both hold are a contradiction. */
  disjoint_is_on: boolean | null;
  /** Whether attends is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  attends_is_in: boolean | null;
  /** Whether hasHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  has_home_is_in: boolean | null;
  /** Whether isAncestorOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_ancestor_of_is_in: boolean | null;
  /** Whether isChildOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_child_of_is_in: boolean | null;
  /** Whether isClassmateOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_classmate_of_is_in: boolean | null;
  /** Whether isFriendOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_friend_of_is_in: boolean | null;
  /** Whether isGrandparentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_grandparent_of_is_in: boolean | null;
  /** Whether isParentOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_parent_of_is_in: boolean | null;
  /** Whether isSiblingOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_sibling_of_is_in: boolean | null;
  /** Whether isSpouseOf is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  is_spouse_of_is_in: boolean | null;
  /** Whether keepsHouseAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  keeps_house_at_is_in: boolean | null;
  /** Whether livesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  lives_at_is_in: boolean | null;
  /** Whether parentHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  parent_home_is_in: boolean | null;
  /** Whether playsAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  plays_at_is_in: boolean | null;
  /** Whether spouseHome is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  spouse_home_is_in: boolean | null;
  /** Whether teaches is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  teaches_is_in: boolean | null;
  /** Whether teachesAt is part of the ontology. Switched off, its facts are not in effect and nothing concludes it. */
  teaches_at_is_in: boolean | null;
  /** Whether the class Bandstand is part of the ontology. Switched off, nobody is a Bandstand, stated or concluded. */
  bandstand_class_is_in: boolean | null;
  /** Whether the class BigSchool is part of the ontology. Switched off, nobody is a BigSchool, stated or concluded. */
  big_school_class_is_in: boolean | null;
  /** Whether the class BigSchoolStudent is part of the ontology. Switched off, nobody is a BigSchoolStudent, stated or concluded. */
  big_school_student_class_is_in: boolean | null;
  /** Whether the class Building is part of the ontology. Switched off, nobody is a Building, stated or concluded. */
  building_class_is_in: boolean | null;
  /** Whether the class ChildAtHome is part of the ontology. Switched off, nobody is a ChildAtHome, stated or concluded. */
  child_at_home_class_is_in: boolean | null;
  /** Whether the class EmptyBuilding is part of the ontology. Switched off, nobody is a EmptyBuilding, stated or concluded. */
  empty_building_class_is_in: boolean | null;
  /** Whether the class HasNoHomeStated is part of the ontology. Switched off, nobody is a HasNoHomeStated, stated or concluded. */
  has_no_home_stated_class_is_in: boolean | null;
  /** Whether the class House is part of the ontology. Switched off, nobody is a House, stated or concluded. */
  house_class_is_in: boolean | null;
  /** Whether the class Juggles is part of the ontology. Switched off, nobody is a Juggles, stated or concluded. */
  juggles_class_is_in: boolean | null;
  /** Whether the class NotAParent is part of the ontology. Switched off, nobody is a NotAParent, stated or concluded. */
  not_a_parent_class_is_in: boolean | null;
  /** Whether the class Person is part of the ontology. Switched off, nobody is a Person, stated or concluded. */
  person_class_is_in: boolean | null;
  /** Whether the class School is part of the ontology. Switched off, nobody is a School, stated or concluded. */
  school_class_is_in: boolean | null;
  /** Whether the class Student is part of the ontology. Switched off, nobody is a Student, stated or concluded. */
  student_class_is_in: boolean | null;
  /** Whether the class Teacher is part of the ontology. Switched off, nobody is a Teacher, stated or concluded. */
  teacher_class_is_in: boolean | null;
  /** The world's clock: the time it showed when it was last set (paused, run, sped up or wound back). */
  clock_instant: string | null;
  /** The time outside the world (the engine's NOW()) when the clock was last set. */
  clock_set_at: string | null;
  /** Whether the world's clock runs. Stopped, the world's now stays at ClockInstant. */
  clock_is_running: boolean | null;
  /** How many of the world's seconds pass in each second outside it while the clock runs (1: as fast; 10: ten times). */
  clock_speed: number | null;
  /** The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it. */
  world_now: string | null;
  /** A setting: the least number that makes a BigSchool. */
  big_school_min_size: number | null;
  /** How many conclusions are counted on this row, over every row of AttendsLinks. */
  attends_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of AttendsLinks. */
  attends_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of HasHomeLinks. */
  has_home_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of HasHomeLinks. */
  has_home_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of Individuals. */
  individuals_conclusion_count: number | null;
  /** How many contradictions this row shows, over every row of Individuals. */
  individuals_contradiction_count: number | null;
  /** How many facts this row states, over every row of Individuals. */
  individuals_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsAncestorOfLinks. */
  is_ancestor_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsAncestorOfLinks. */
  is_ancestor_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsClassmateOfLinks. */
  is_classmate_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsClassmateOfLinks. */
  is_classmate_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsFriendOfLinks. */
  is_friend_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsFriendOfLinks. */
  is_friend_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsGrandparentOfLinks. */
  is_grandparent_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsGrandparentOfLinks. */
  is_grandparent_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsParentOfLinks. */
  is_parent_of_links_conclusion_count: number | null;
  /** How many contradictions this row shows, over every row of IsParentOfLinks. */
  is_parent_of_links_contradiction_count: number | null;
  /** How many facts this row states, over every row of IsParentOfLinks. */
  is_parent_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsSiblingOfLinks. */
  is_sibling_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsSiblingOfLinks. */
  is_sibling_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of IsSpouseOfLinks. */
  is_spouse_of_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of IsSpouseOfLinks. */
  is_spouse_of_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of KeepsHouseAtLinks. */
  keeps_house_at_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of KeepsHouseAtLinks. */
  keeps_house_at_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of LivesAtLinks. */
  lives_at_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of LivesAtLinks. */
  lives_at_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of ParentHomeLinks. */
  parent_home_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of ParentHomeLinks. */
  parent_home_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of PlaysAtLinks. */
  plays_at_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of PlaysAtLinks. */
  plays_at_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of SpouseHomeLinks. */
  spouse_home_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of SpouseHomeLinks. */
  spouse_home_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of TeachesAtLinks. */
  teaches_at_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of TeachesAtLinks. */
  teaches_at_links_stated_count: number | null;
  /** How many conclusions are counted on this row, over every row of TeachesLinks. */
  teaches_links_conclusion_count: number | null;
  /** How many facts this row states, over every row of TeachesLinks. */
  teaches_links_stated_count: number | null;
  /** How many individuals are a Bandstand: stated, concluded or by its definition. */
  bandstand_member_count: number | null;
  /** How many individuals are a BigSchool: stated, concluded or by its definition. */
  big_school_member_count: number | null;
  /** How many individuals are a BigSchoolStudent: stated, concluded or by its definition. */
  big_school_student_member_count: number | null;
  /** How many individuals are a Building: stated, concluded or by its definition. */
  building_member_count: number | null;
  /** How many individuals are a ChildAtHome: stated, concluded or by its definition. */
  child_at_home_member_count: number | null;
  /** How many individuals are a EmptyBuilding: stated, concluded or by its definition. */
  empty_building_member_count: number | null;
  /** How many individuals are a HasNoHomeStated: stated, concluded or by its definition. */
  has_no_home_stated_member_count: number | null;
  /** How many individuals are a House: stated, concluded or by its definition. */
  house_member_count: number | null;
  /** How many individuals are a Juggles: stated, concluded or by its definition. */
  juggles_member_count: number | null;
  /** How many individuals are a NotAParent: stated, concluded or by its definition. */
  not_a_parent_member_count: number | null;
  /** How many individuals are a Person: stated, concluded or by its definition. */
  person_member_count: number | null;
  /** How many individuals are a School: stated, concluded or by its definition. */
  school_member_count: number | null;
  /** How many individuals are a Student: stated, concluded or by its definition. */
  student_member_count: number | null;
  /** How many individuals are a Teacher: stated, concluded or by its definition. */
  teacher_member_count: number | null;
  /** How many facts are stated. */
  count_of_stated_facts: number | null;
  /** How many facts hold that nobody stated, each counted once. */
  count_of_conclusions: number | null;
  /** How many times two disjoint properties, or two disjoint classes, both hold. */
  count_of_contradictions: number | null;
  /** How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways. */
  count_of_violations: number | null;
  /** TRUE when nothing that must not hold does. */
  is_consistent: boolean | null;
  /** How many classes can have no member (each a kind of two disjoint classes). */
  count_of_unsatisfiable_classes: number | null;
  _erb_errors?: Record<string, string>;
}

const reasoningFieldTypes: Record<string, FieldType> = {
  reasoning_id: "*string",
  inverse_is_on: "*bool",
  symmetric_is_on: "*bool",
  subproperty_is_on: "*bool",
  chain_is_on: "*bool",
  transitive_is_on: "*bool",
  domain_range_is_on: "*bool",
  subclass_is_on: "*bool",
  disjoint_is_on: "*bool",
  attends_is_in: "*bool",
  has_home_is_in: "*bool",
  is_ancestor_of_is_in: "*bool",
  is_child_of_is_in: "*bool",
  is_classmate_of_is_in: "*bool",
  is_friend_of_is_in: "*bool",
  is_grandparent_of_is_in: "*bool",
  is_parent_of_is_in: "*bool",
  is_sibling_of_is_in: "*bool",
  is_spouse_of_is_in: "*bool",
  keeps_house_at_is_in: "*bool",
  lives_at_is_in: "*bool",
  parent_home_is_in: "*bool",
  plays_at_is_in: "*bool",
  spouse_home_is_in: "*bool",
  teaches_is_in: "*bool",
  teaches_at_is_in: "*bool",
  bandstand_class_is_in: "*bool",
  big_school_class_is_in: "*bool",
  big_school_student_class_is_in: "*bool",
  building_class_is_in: "*bool",
  child_at_home_class_is_in: "*bool",
  empty_building_class_is_in: "*bool",
  has_no_home_stated_class_is_in: "*bool",
  house_class_is_in: "*bool",
  juggles_class_is_in: "*bool",
  not_a_parent_class_is_in: "*bool",
  person_class_is_in: "*bool",
  school_class_is_in: "*bool",
  student_class_is_in: "*bool",
  teacher_class_is_in: "*bool",
  clock_instant: "*string",
  clock_set_at: "*string",
  clock_is_running: "*bool",
  clock_speed: "*float64",
  world_now: "*string",
  big_school_min_size: "*int",
  attends_links_conclusion_count: "*int",
  attends_links_stated_count: "*int",
  has_home_links_conclusion_count: "*int",
  has_home_links_stated_count: "*int",
  individuals_conclusion_count: "*int",
  individuals_contradiction_count: "*int",
  individuals_stated_count: "*int",
  is_ancestor_of_links_conclusion_count: "*int",
  is_ancestor_of_links_stated_count: "*int",
  is_classmate_of_links_conclusion_count: "*int",
  is_classmate_of_links_stated_count: "*int",
  is_friend_of_links_conclusion_count: "*int",
  is_friend_of_links_stated_count: "*int",
  is_grandparent_of_links_conclusion_count: "*int",
  is_grandparent_of_links_stated_count: "*int",
  is_parent_of_links_conclusion_count: "*int",
  is_parent_of_links_contradiction_count: "*int",
  is_parent_of_links_stated_count: "*int",
  is_sibling_of_links_conclusion_count: "*int",
  is_sibling_of_links_stated_count: "*int",
  is_spouse_of_links_conclusion_count: "*int",
  is_spouse_of_links_stated_count: "*int",
  keeps_house_at_links_conclusion_count: "*int",
  keeps_house_at_links_stated_count: "*int",
  lives_at_links_conclusion_count: "*int",
  lives_at_links_stated_count: "*int",
  parent_home_links_conclusion_count: "*int",
  parent_home_links_stated_count: "*int",
  plays_at_links_conclusion_count: "*int",
  plays_at_links_stated_count: "*int",
  spouse_home_links_conclusion_count: "*int",
  spouse_home_links_stated_count: "*int",
  teaches_at_links_conclusion_count: "*int",
  teaches_at_links_stated_count: "*int",
  teaches_links_conclusion_count: "*int",
  teaches_links_stated_count: "*int",
  bandstand_member_count: "*int",
  big_school_member_count: "*int",
  big_school_student_member_count: "*int",
  building_member_count: "*int",
  child_at_home_member_count: "*int",
  empty_building_member_count: "*int",
  has_no_home_stated_member_count: "*int",
  house_member_count: "*int",
  juggles_member_count: "*int",
  not_a_parent_member_count: "*int",
  person_member_count: "*int",
  school_member_count: "*int",
  student_member_count: "*int",
  teacher_member_count: "*int",
  count_of_stated_facts: "*int",
  count_of_conclusions: "*int",
  count_of_contradictions: "*int",
  count_of_violations: "*int",
  is_consistent: "*bool",
  count_of_unsatisfiable_classes: "*int",
};

/** Computes the WorldNow calculated field.
 *  The world's now: the clock's time, and while it runs, as many of the world's seconds more as have passed outside it since it was set, times its speed. Every NOW() of a derived value reads it.
 *  Formula: =IF({{ClockInstant}} <> "", IF(AND({{ClockIsRunning}}, {{ClockSetAt}} <> ""), DATEADD({{ClockInstant}}, ROUND(DATETIME_DIFF(NOW(), {{ClockSetAt}}, "seconds") * {{ClockSpeed}}, 0), "seconds"), {{ClockInstant}})) */
export function calcReasoningWorldNow(tc: ReasoningRow): string | null {
  return toStringPtr(erbIf(erbBool3(erbIsNotBlank(vStr(tc.clock_instant))), () => erbIf(erbBool3(erbAnd(erbIsTrue(vBool(tc.clock_is_running)), erbBool3(erbIsNotBlank(vStr(tc.clock_set_at))))), () => erbDateadd(vStr(tc.clock_instant), erbRound(erbMul(erbDatetimeDiff(erbNow(), vStr(tc.clock_set_at), vS("seconds")), vNum(tc.clock_speed)), vI(0)), vS("seconds")), () => vStr(tc.clock_instant)), () => Null));
}

/** Computes the CountOfStatedFacts calculated field.
 *  How many facts are stated.
 *  Formula: ={{AttendsLinksStatedCount}} + {{HasHomeLinksStatedCount}} + {{IndividualsStatedCount}} + {{IsAncestorOfLinksStatedCount}} + {{IsClassmateOfLinksStatedCount}} + {{IsFriendOfLinksStatedCount}} + {{IsGrandparentOfLinksStatedCount}} + {{IsParentOfLinksStatedCount}} + {{IsSiblingOfLinksStatedCount}} + {{IsSpouseOfLinksStatedCount}} + {{KeepsHouseAtLinksStatedCount}} + {{LivesAtLinksStatedCount}} + {{ParentHomeLinksStatedCount}} + {{PlaysAtLinksStatedCount}} + {{SpouseHomeLinksStatedCount}} + {{TeachesAtLinksStatedCount}} + {{TeachesLinksStatedCount}} */
export function calcReasoningCountOfStatedFacts(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.attends_links_stated_count), vInt(tc.has_home_links_stated_count)), vInt(tc.individuals_stated_count)), vInt(tc.is_ancestor_of_links_stated_count)), vInt(tc.is_classmate_of_links_stated_count)), vInt(tc.is_friend_of_links_stated_count)), vInt(tc.is_grandparent_of_links_stated_count)), vInt(tc.is_parent_of_links_stated_count)), vInt(tc.is_sibling_of_links_stated_count)), vInt(tc.is_spouse_of_links_stated_count)), vInt(tc.keeps_house_at_links_stated_count)), vInt(tc.lives_at_links_stated_count)), vInt(tc.parent_home_links_stated_count)), vInt(tc.plays_at_links_stated_count)), vInt(tc.spouse_home_links_stated_count)), vInt(tc.teaches_at_links_stated_count)), vInt(tc.teaches_links_stated_count))));
}

/** Computes the CountOfConclusions calculated field.
 *  How many facts hold that nobody stated, each counted once.
 *  Formula: ={{AttendsLinksConclusionCount}} + {{HasHomeLinksConclusionCount}} + {{IndividualsConclusionCount}} + {{IsAncestorOfLinksConclusionCount}} + {{IsClassmateOfLinksConclusionCount}} + {{IsFriendOfLinksConclusionCount}} + {{IsGrandparentOfLinksConclusionCount}} + {{IsParentOfLinksConclusionCount}} + {{IsSiblingOfLinksConclusionCount}} + {{IsSpouseOfLinksConclusionCount}} + {{KeepsHouseAtLinksConclusionCount}} + {{LivesAtLinksConclusionCount}} + {{ParentHomeLinksConclusionCount}} + {{PlaysAtLinksConclusionCount}} + {{SpouseHomeLinksConclusionCount}} + {{TeachesAtLinksConclusionCount}} + {{TeachesLinksConclusionCount}} */
export function calcReasoningCountOfConclusions(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(erbAdd(vInt(tc.attends_links_conclusion_count), vInt(tc.has_home_links_conclusion_count)), vInt(tc.individuals_conclusion_count)), vInt(tc.is_ancestor_of_links_conclusion_count)), vInt(tc.is_classmate_of_links_conclusion_count)), vInt(tc.is_friend_of_links_conclusion_count)), vInt(tc.is_grandparent_of_links_conclusion_count)), vInt(tc.is_parent_of_links_conclusion_count)), vInt(tc.is_sibling_of_links_conclusion_count)), vInt(tc.is_spouse_of_links_conclusion_count)), vInt(tc.keeps_house_at_links_conclusion_count)), vInt(tc.lives_at_links_conclusion_count)), vInt(tc.parent_home_links_conclusion_count)), vInt(tc.plays_at_links_conclusion_count)), vInt(tc.spouse_home_links_conclusion_count)), vInt(tc.teaches_at_links_conclusion_count)), vInt(tc.teaches_links_conclusion_count))));
}

/** Computes the CountOfContradictions calculated field.
 *  How many times two disjoint properties, or two disjoint classes, both hold.
 *  Formula: ={{IndividualsContradictionCount}} + {{IsParentOfLinksContradictionCount}} */
export function calcReasoningCountOfContradictions(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(erbAdd(vInt(tc.individuals_contradiction_count), vInt(tc.is_parent_of_links_contradiction_count))));
}

/** Computes the CountOfViolations calculated field.
 *  How many times an irreflexive property holds of a thing and itself, or an asymmetric one both ways.
 *  Formula: =0 */
export function calcReasoningCountOfViolations(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(vI(0)));
}

/** Computes the IsConsistent calculated field.
 *  TRUE when nothing that must not hold does.
 *  Formula: =AND({{CountOfContradictions}} = 0, {{CountOfViolations}} = 0) */
export function calcReasoningIsConsistent(tc: ReasoningRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vInt(tc.count_of_contradictions), vI(0))), erbBool3(erbEq(vInt(tc.count_of_violations), vI(0)))));
}

/** Computes the CountOfUnsatisfiableClasses calculated field.
 *  How many classes can have no member (each a kind of two disjoint classes).
 *  Formula: =0 */
export function calcReasoningCountOfUnsatisfiableClasses(tc: ReasoningRow): number | null {
  return toIntPtr(erbInteger(vI(0)));
}

/** Computes every calculated field of the row in dependency order. */
export function computeReasoning(tc: ReasoningRow): ReasoningRow {
  // Level 1
  calcGuard(tc, reasoningFieldTypes, "world_now", () => { tc.world_now = calcReasoningWorldNow(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_stated_facts", () => { tc.count_of_stated_facts = calcReasoningCountOfStatedFacts(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_conclusions", () => { tc.count_of_conclusions = calcReasoningCountOfConclusions(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_contradictions", () => { tc.count_of_contradictions = calcReasoningCountOfContradictions(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_violations", () => { tc.count_of_violations = calcReasoningCountOfViolations(tc); });
  calcGuard(tc, reasoningFieldTypes, "count_of_unsatisfiable_classes", () => { tc.count_of_unsatisfiable_classes = calcReasoningCountOfUnsatisfiableClasses(tc); });
  // Level 2
  calcGuard(tc, reasoningFieldTypes, "is_consistent", () => { tc.is_consistent = calcReasoningIsConsistent(tc); });
  return tc;
}

/** Reads Reasoning rows from a JSON array file. */
export function loadReasoningRows(file: string): ReasoningRow[] {
  return loadRows(file, { fields: reasoningFieldTypes }) as unknown as ReasoningRow[];
}

// =============================================================================
// ISGRANDPARENTOFPATHS TABLE
// isGrandparentOf: every pair of rows that meet, a isParentOf fact then a isParentOf fact. A path holds when both do.
// =============================================================================

/** A row in the IsGrandparentOfPaths table. */
export interface IsGrandparentOfPathsRow {
  /** One way isGrandparentOf could follow: a row that makes isParentOf true, then a row that makes isParentOf true. */
  is_grandparent_of_paths_id: string | null;
  /** The row in words. */
  name: string | null;
  /** The row that makes isParentOf true. */
  upper: string | null;
  /** The row that makes isParentOf true. */
  lower: string | null;
  /** Where the path begins: who the isParentOf fact is said of. */
  path_start: string | null;
  /** Where the isParentOf fact ends. */
  middle: string | null;
  /** Where the isParentOf fact begins. */
  lower_start: string | null;
  /** Where the path ends: what the isParentOf fact links to. */
  path_end: string | null;
  /** Whether the isParentOf fact holds. */
  upper_holds: boolean | null;
  /** Whether the isParentOf fact holds. */
  lower_holds: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether the first fact ends where the second begins, and the path does not come back to where it began. */
  meets: boolean | null;
  /** Whether the rule is switched on. Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on. */
  holds: boolean | null;
  /** Whether isGrandparentOf is part of the ontology. */
  is_grandparent_of_is_in: boolean | null;
  /** TRUE when this row states isGrandparentOf from PathStart to PathEnd. */
  is_grandparent_of_holds: boolean | null;
  /** The name of the individual the path begins at. */
  path_start_label: string | null;
  /** The name of the individual the path passes through. */
  middle_label: string | null;
  /** The name of the individual the path ends at. */
  path_end_label: string | null;
  _erb_errors?: Record<string, string>;
}

const isGrandparentOfPathsFieldTypes: Record<string, FieldType> = {
  is_grandparent_of_paths_id: "*string",
  name: "*string",
  upper: "*string",
  lower: "*string",
  path_start: "*string",
  middle: "*string",
  lower_start: "*string",
  path_end: "*string",
  upper_holds: "*bool",
  lower_holds: "*bool",
  reasoning: "*string",
  meets: "*bool",
  chain_is_on: "*bool",
  holds: "*bool",
  is_grandparent_of_is_in: "*bool",
  is_grandparent_of_holds: "*bool",
  path_start_label: "*string",
  middle_label: "*string",
  path_end_label: "*string",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{PathStartLabel}}, " is grandparent of ", {{PathEndLabel}}, " through ", {{MiddleLabel}}) */
export function calcIsGrandparentOfPathsName(tc: IsGrandparentOfPathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_start_label)), vS(" is grandparent of "), erbText(vStr(tc.path_end_label)), vS(" through "), erbText(vStr(tc.middle_label))));
}

/** Computes the Meets calculated field.
 *  Whether the first fact ends where the second begins, and the path does not come back to where it began.
 *  Formula: =AND({{Middle}} = {{LowerStart}}, {{PathStart}} <> {{PathEnd}}) */
export function calcIsGrandparentOfPathsMeets(tc: IsGrandparentOfPathsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vStr(tc.middle), vStr(tc.lower_start))), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end)))));
}

/** Computes the Holds calculated field.
 *  TRUE when this path makes isGrandparentOf true from PathStart to PathEnd: both facts hold and the Property chain rule is on.
 *  Formula: =IF(AND({{Meets}}, {{ChainIsOn}}, {{UpperHolds}}, {{LowerHolds}}), TRUE()) */
export function calcIsGrandparentOfPathsHolds(tc: IsGrandparentOfPathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.meets)), erbBool3(vBool(tc.chain_is_on)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)))), () => vB(true), () => Null));
}

/** Computes the IsGrandparentOfHolds calculated field.
 *  TRUE when this row states isGrandparentOf from PathStart to PathEnd.
 *  Formula: =IF(AND({{Holds}}, {{IsGrandparentOfIsIn}}), TRUE()) */
export function calcIsGrandparentOfPathsIsGrandparentOfHolds(tc: IsGrandparentOfPathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.is_grandparent_of_is_in)))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeIsGrandparentOfPaths(tc: IsGrandparentOfPathsRow): IsGrandparentOfPathsRow {
  // Level 1
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "name", () => { tc.name = calcIsGrandparentOfPathsName(tc); });
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "meets", () => { tc.meets = calcIsGrandparentOfPathsMeets(tc); });
  // Level 2
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "holds", () => { tc.holds = calcIsGrandparentOfPathsHolds(tc); });
  // Level 3
  calcGuard(tc, isGrandparentOfPathsFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfPathsIsGrandparentOfHolds(tc); });
  return tc;
}

/** Reads IsGrandparentOfPaths rows from a JSON array file. */
export function loadIsGrandparentOfPathsRows(file: string): IsGrandparentOfPathsRow[] {
  return loadRows(file, { fields: isGrandparentOfPathsFieldTypes }) as unknown as IsGrandparentOfPathsRow[];
}

// =============================================================================
// SPOUSEHOMEPATHS TABLE
// spouseHome: every pair of rows that meet, a isSpouseOf fact then a hasHome fact. A path holds when both do.
// =============================================================================

/** A row in the SpouseHomePaths table. */
export interface SpouseHomePathsRow {
  /** One way spouseHome could follow: a row that makes isSpouseOf true, then a row that makes hasHome true. */
  spouse_home_paths_id: string | null;
  /** The row in words. */
  name: string | null;
  /** The row that makes isSpouseOf true. */
  upper: string | null;
  /** The row that makes hasHome true. */
  lower: string | null;
  /** Where the path begins: who the isSpouseOf fact is said of. */
  path_start: string | null;
  /** Where the isSpouseOf fact ends. */
  middle: string | null;
  /** Where the hasHome fact begins. */
  lower_start: string | null;
  /** Where the path ends: what the hasHome fact links to. */
  path_end: string | null;
  /** Whether the isSpouseOf fact holds. */
  upper_holds: boolean | null;
  /** Whether the hasHome fact holds. */
  lower_holds: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether the first fact ends where the second begins, and the path does not come back to where it began. */
  meets: boolean | null;
  /** Whether the rule is switched on. Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** Whether the individual the path begins at (PathStart) is a HasNoHomeStated: the chain is from it. */
  start_is_has_no_home_stated: boolean | null;
  /** TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on. */
  holds: boolean | null;
  /** Whether spouseHome is part of the ontology. */
  spouse_home_is_in: boolean | null;
  /** TRUE when this row states spouseHome from PathStart to PathEnd. */
  spouse_home_holds: boolean | null;
  /** Whether keepsHouseAt is part of the ontology. */
  keeps_house_at_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty. */
  keeps_house_at_holds: boolean | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty. */
  lives_at_holds: boolean | null;
  /** The name of the individual the path begins at. */
  path_start_label: string | null;
  /** The name of the individual the path passes through. */
  middle_label: string | null;
  /** The name of the individual the path ends at. */
  path_end_label: string | null;
  _erb_errors?: Record<string, string>;
}

const spouseHomePathsFieldTypes: Record<string, FieldType> = {
  spouse_home_paths_id: "*string",
  name: "*string",
  upper: "*string",
  lower: "*string",
  path_start: "*string",
  middle: "*string",
  lower_start: "*string",
  path_end: "*string",
  upper_holds: "*bool",
  lower_holds: "*bool",
  reasoning: "*string",
  meets: "*bool",
  chain_is_on: "*bool",
  start_is_has_no_home_stated: "*bool",
  holds: "*bool",
  spouse_home_is_in: "*bool",
  spouse_home_holds: "*bool",
  keeps_house_at_is_in: "*bool",
  subproperty_is_on: "*bool",
  keeps_house_at_holds: "*bool",
  lives_at_is_in: "*bool",
  lives_at_holds: "*bool",
  path_start_label: "*string",
  middle_label: "*string",
  path_end_label: "*string",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{PathStartLabel}}, " lives at their spouse's home ", {{PathEndLabel}}, " through ", {{MiddleLabel}}) */
export function calcSpouseHomePathsName(tc: SpouseHomePathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_start_label)), vS(" lives at their spouse's home "), erbText(vStr(tc.path_end_label)), vS(" through "), erbText(vStr(tc.middle_label))));
}

/** Computes the Meets calculated field.
 *  Whether the first fact ends where the second begins, and the path does not come back to where it began.
 *  Formula: =AND({{Middle}} = {{LowerStart}}, {{PathStart}} <> {{PathEnd}}) */
export function calcSpouseHomePathsMeets(tc: SpouseHomePathsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vStr(tc.middle), vStr(tc.lower_start))), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end)))));
}

/** Computes the Holds calculated field.
 *  TRUE when this path makes spouseHome true from PathStart to PathEnd: both facts hold, it begins at a HasNoHomeStated, and the Property chain rule is on.
 *  Formula: =IF(AND({{Meets}}, {{ChainIsOn}}, {{UpperHolds}}, {{LowerHolds}}, {{StartIsHasNoHomeStated}}), TRUE()) */
export function calcSpouseHomePathsHolds(tc: SpouseHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.meets)), erbBool3(vBool(tc.chain_is_on)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)), erbBool3(vBool(tc.start_is_has_no_home_stated)))), () => vB(true), () => Null));
}

/** Computes the SpouseHomeHolds calculated field.
 *  TRUE when this row states spouseHome from PathStart to PathEnd.
 *  Formula: =IF(AND({{Holds}}, {{SpouseHomeIsIn}}), TRUE()) */
export function calcSpouseHomePathsSpouseHomeHolds(tc: SpouseHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.spouse_home_is_in)))), () => vB(true), () => Null));
}

/** Computes the KeepsHouseAtHolds calculated field.
 *  TRUE when this row makes keepsHouseAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{Holds}}, {{KeepsHouseAtIsIn}}, {{SpouseHomeIsIn}}, {{SubpropertyIsOn}}, {{PathStart}} <> {{PathEnd}}), TRUE()) */
export function calcSpouseHomePathsKeepsHouseAtHolds(tc: SpouseHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.spouse_home_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end))))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{Holds}}, {{KeepsHouseAtIsIn}}, {{LivesAtIsIn}}, {{SpouseHomeIsIn}}, {{SubpropertyIsOn}}, {{PathStart}} <> {{PathEnd}}), TRUE()) */
export function calcSpouseHomePathsLivesAtHolds(tc: SpouseHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.keeps_house_at_is_in)), erbBool3(vBool(tc.lives_at_is_in)), erbBool3(vBool(tc.spouse_home_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end))))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeSpouseHomePaths(tc: SpouseHomePathsRow): SpouseHomePathsRow {
  // Level 1
  calcGuard(tc, spouseHomePathsFieldTypes, "name", () => { tc.name = calcSpouseHomePathsName(tc); });
  calcGuard(tc, spouseHomePathsFieldTypes, "meets", () => { tc.meets = calcSpouseHomePathsMeets(tc); });
  // Level 2
  calcGuard(tc, spouseHomePathsFieldTypes, "holds", () => { tc.holds = calcSpouseHomePathsHolds(tc); });
  // Level 3
  calcGuard(tc, spouseHomePathsFieldTypes, "spouse_home_holds", () => { tc.spouse_home_holds = calcSpouseHomePathsSpouseHomeHolds(tc); });
  calcGuard(tc, spouseHomePathsFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcSpouseHomePathsKeepsHouseAtHolds(tc); });
  calcGuard(tc, spouseHomePathsFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcSpouseHomePathsLivesAtHolds(tc); });
  return tc;
}

/** Reads SpouseHomePaths rows from a JSON array file. */
export function loadSpouseHomePathsRows(file: string): SpouseHomePathsRow[] {
  return loadRows(file, { fields: spouseHomePathsFieldTypes }) as unknown as SpouseHomePathsRow[];
}

// =============================================================================
// PARENTHOMEPATHS TABLE
// parentHome: every pair of rows that meet, a isChildOf fact then a keepsHouseAt fact. A path holds when both do.
// =============================================================================

/** A row in the ParentHomePaths table. */
export interface ParentHomePathsRow {
  /** One way parentHome could follow: a row that makes isChildOf true, then a row that makes keepsHouseAt true. */
  parent_home_paths_id: string | null;
  /** The row in words. */
  name: string | null;
  /** The row that makes isChildOf true. */
  upper: string | null;
  /** The row that makes keepsHouseAt true. */
  lower: string | null;
  /** Where the path begins: who the isChildOf fact is said of. */
  path_start: string | null;
  /** Where the isChildOf fact ends. */
  middle: string | null;
  /** Where the keepsHouseAt fact begins. */
  lower_start: string | null;
  /** Where the path ends: what the keepsHouseAt fact links to. */
  path_end: string | null;
  /** Whether the isChildOf fact holds. */
  upper_holds: boolean | null;
  /** Whether the keepsHouseAt fact holds. */
  lower_holds: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether the first fact ends where the second begins, and the path does not come back to where it began. */
  meets: boolean | null;
  /** Whether the rule is switched on. Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** Whether the individual the path begins at (PathStart) is a ChildAtHome: the chain is from it. */
  start_is_child_at_home: boolean | null;
  /** TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on. */
  holds: boolean | null;
  /** Whether parentHome is part of the ontology. */
  parent_home_is_in: boolean | null;
  /** TRUE when this row states parentHome from PathStart to PathEnd. */
  parent_home_holds: boolean | null;
  /** Whether livesAt is part of the ontology. */
  lives_at_is_in: boolean | null;
  /** Whether the rule is switched on. Subproperty: a fact of a property is a fact of each property it is a subproperty of. */
  subproperty_is_on: boolean | null;
  /** TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty. */
  lives_at_holds: boolean | null;
  /** The name of the individual the path begins at. */
  path_start_label: string | null;
  /** The name of the individual the path passes through. */
  middle_label: string | null;
  /** The name of the individual the path ends at. */
  path_end_label: string | null;
  _erb_errors?: Record<string, string>;
}

const parentHomePathsFieldTypes: Record<string, FieldType> = {
  parent_home_paths_id: "*string",
  name: "*string",
  upper: "*string",
  lower: "*string",
  path_start: "*string",
  middle: "*string",
  lower_start: "*string",
  path_end: "*string",
  upper_holds: "*bool",
  lower_holds: "*bool",
  reasoning: "*string",
  meets: "*bool",
  chain_is_on: "*bool",
  start_is_child_at_home: "*bool",
  holds: "*bool",
  parent_home_is_in: "*bool",
  parent_home_holds: "*bool",
  lives_at_is_in: "*bool",
  subproperty_is_on: "*bool",
  lives_at_holds: "*bool",
  path_start_label: "*string",
  middle_label: "*string",
  path_end_label: "*string",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{PathStartLabel}}, " lives at a parent's home ", {{PathEndLabel}}, " through ", {{MiddleLabel}}) */
export function calcParentHomePathsName(tc: ParentHomePathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_start_label)), vS(" lives at a parent's home "), erbText(vStr(tc.path_end_label)), vS(" through "), erbText(vStr(tc.middle_label))));
}

/** Computes the Meets calculated field.
 *  Whether the first fact ends where the second begins, and the path does not come back to where it began.
 *  Formula: =AND({{Middle}} = {{LowerStart}}, {{PathStart}} <> {{PathEnd}}) */
export function calcParentHomePathsMeets(tc: ParentHomePathsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vStr(tc.middle), vStr(tc.lower_start))), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end)))));
}

/** Computes the Holds calculated field.
 *  TRUE when this path makes parentHome true from PathStart to PathEnd: both facts hold, it begins at a ChildAtHome, and the Property chain rule is on.
 *  Formula: =IF(AND({{Meets}}, {{ChainIsOn}}, {{UpperHolds}}, {{LowerHolds}}, {{StartIsChildAtHome}}), TRUE()) */
export function calcParentHomePathsHolds(tc: ParentHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.meets)), erbBool3(vBool(tc.chain_is_on)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)), erbBool3(vBool(tc.start_is_child_at_home)))), () => vB(true), () => Null));
}

/** Computes the ParentHomeHolds calculated field.
 *  TRUE when this row states parentHome from PathStart to PathEnd.
 *  Formula: =IF(AND({{Holds}}, {{ParentHomeIsIn}}), TRUE()) */
export function calcParentHomePathsParentHomeHolds(tc: ParentHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.parent_home_is_in)))), () => vB(true), () => Null));
}

/** Computes the LivesAtHolds calculated field.
 *  TRUE when this row makes livesAt true from PathStart to PathEnd: stated, or concluded by the rules subproperty.
 *  Formula: =IF(AND({{Holds}}, {{LivesAtIsIn}}, {{ParentHomeIsIn}}, {{SubpropertyIsOn}}, {{PathStart}} <> {{PathEnd}}), TRUE()) */
export function calcParentHomePathsLivesAtHolds(tc: ParentHomePathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.lives_at_is_in)), erbBool3(vBool(tc.parent_home_is_in)), erbBool3(vBool(tc.subproperty_is_on)), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end))))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeParentHomePaths(tc: ParentHomePathsRow): ParentHomePathsRow {
  // Level 1
  calcGuard(tc, parentHomePathsFieldTypes, "name", () => { tc.name = calcParentHomePathsName(tc); });
  calcGuard(tc, parentHomePathsFieldTypes, "meets", () => { tc.meets = calcParentHomePathsMeets(tc); });
  // Level 2
  calcGuard(tc, parentHomePathsFieldTypes, "holds", () => { tc.holds = calcParentHomePathsHolds(tc); });
  // Level 3
  calcGuard(tc, parentHomePathsFieldTypes, "parent_home_holds", () => { tc.parent_home_holds = calcParentHomePathsParentHomeHolds(tc); });
  calcGuard(tc, parentHomePathsFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcParentHomePathsLivesAtHolds(tc); });
  return tc;
}

/** Reads ParentHomePaths rows from a JSON array file. */
export function loadParentHomePathsRows(file: string): ParentHomePathsRow[] {
  return loadRows(file, { fields: parentHomePathsFieldTypes }) as unknown as ParentHomePathsRow[];
}

// =============================================================================
// TEACHESATPATHS TABLE
// teachesAt: every pair of rows that meet, a teaches fact then a attends fact. A path holds when both do.
// =============================================================================

/** A row in the TeachesAtPaths table. */
export interface TeachesAtPathsRow {
  /** One way teachesAt could follow: a row that makes teaches true, then a row that makes attends true. */
  teaches_at_paths_id: string | null;
  /** The row in words. */
  name: string | null;
  /** The row that makes teaches true. */
  upper: string | null;
  /** The row that makes attends true. */
  lower: string | null;
  /** Where the path begins: who the teaches fact is said of. */
  path_start: string | null;
  /** Where the teaches fact ends. */
  middle: string | null;
  /** Where the attends fact begins. */
  lower_start: string | null;
  /** Where the path ends: what the attends fact links to. */
  path_end: string | null;
  /** Whether the teaches fact holds. */
  upper_holds: boolean | null;
  /** Whether the attends fact holds. */
  lower_holds: boolean | null;
  /** The row of Reasoning this row reads its switches from. */
  reasoning: string | null;
  /** Whether the first fact ends where the second begins, and the path does not come back to where it began. */
  meets: boolean | null;
  /** Whether the rule is switched on. Property chain: a property follows from one link then another. */
  chain_is_on: boolean | null;
  /** TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on. */
  holds: boolean | null;
  /** Whether teachesAt is part of the ontology. */
  teaches_at_is_in: boolean | null;
  /** TRUE when this row states teachesAt from PathStart to PathEnd. */
  teaches_at_holds: boolean | null;
  /** The name of the individual the path begins at. */
  path_start_label: string | null;
  /** The name of the individual the path passes through. */
  middle_label: string | null;
  /** The name of the individual the path ends at. */
  path_end_label: string | null;
  _erb_errors?: Record<string, string>;
}

const teachesAtPathsFieldTypes: Record<string, FieldType> = {
  teaches_at_paths_id: "*string",
  name: "*string",
  upper: "*string",
  lower: "*string",
  path_start: "*string",
  middle: "*string",
  lower_start: "*string",
  path_end: "*string",
  upper_holds: "*bool",
  lower_holds: "*bool",
  reasoning: "*string",
  meets: "*bool",
  chain_is_on: "*bool",
  holds: "*bool",
  teaches_at_is_in: "*bool",
  teaches_at_holds: "*bool",
  path_start_label: "*string",
  middle_label: "*string",
  path_end_label: "*string",
};

/** Computes the Name calculated field.
 *  The row in words.
 *  Formula: =CONCAT({{PathStartLabel}}, " teaches at ", {{PathEndLabel}}, " through ", {{MiddleLabel}}) */
export function calcTeachesAtPathsName(tc: TeachesAtPathsRow): string | null {
  return toStringPtr(erbConcat(erbText(vStr(tc.path_start_label)), vS(" teaches at "), erbText(vStr(tc.path_end_label)), vS(" through "), erbText(vStr(tc.middle_label))));
}

/** Computes the Meets calculated field.
 *  Whether the first fact ends where the second begins, and the path does not come back to where it began.
 *  Formula: =AND({{Middle}} = {{LowerStart}}, {{PathStart}} <> {{PathEnd}}) */
export function calcTeachesAtPathsMeets(tc: TeachesAtPathsRow): boolean | null {
  return toBoolPtr(erbAnd(erbBool3(erbEq(vStr(tc.middle), vStr(tc.lower_start))), erbBool3(erbNe(vStr(tc.path_start), vStr(tc.path_end)))));
}

/** Computes the Holds calculated field.
 *  TRUE when this path makes teachesAt true from PathStart to PathEnd: both facts hold and the Property chain rule is on.
 *  Formula: =IF(AND({{Meets}}, {{ChainIsOn}}, {{UpperHolds}}, {{LowerHolds}}), TRUE()) */
export function calcTeachesAtPathsHolds(tc: TeachesAtPathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.meets)), erbBool3(vBool(tc.chain_is_on)), erbBool3(vBool(tc.upper_holds)), erbBool3(vBool(tc.lower_holds)))), () => vB(true), () => Null));
}

/** Computes the TeachesAtHolds calculated field.
 *  TRUE when this row states teachesAt from PathStart to PathEnd.
 *  Formula: =IF(AND({{Holds}}, {{TeachesAtIsIn}}), TRUE()) */
export function calcTeachesAtPathsTeachesAtHolds(tc: TeachesAtPathsRow): boolean | null {
  return toBoolPtr(erbIf(erbBool3(erbAnd(erbBool3(vBool(tc.holds)), erbBool3(vBool(tc.teaches_at_is_in)))), () => vB(true), () => Null));
}

/** Computes every calculated field of the row in dependency order. */
export function computeTeachesAtPaths(tc: TeachesAtPathsRow): TeachesAtPathsRow {
  // Level 1
  calcGuard(tc, teachesAtPathsFieldTypes, "name", () => { tc.name = calcTeachesAtPathsName(tc); });
  calcGuard(tc, teachesAtPathsFieldTypes, "meets", () => { tc.meets = calcTeachesAtPathsMeets(tc); });
  // Level 2
  calcGuard(tc, teachesAtPathsFieldTypes, "holds", () => { tc.holds = calcTeachesAtPathsHolds(tc); });
  // Level 3
  calcGuard(tc, teachesAtPathsFieldTypes, "teaches_at_holds", () => { tc.teaches_at_holds = calcTeachesAtPathsTeachesAtHolds(tc); });
  return tc;
}

/** Reads TeachesAtPaths rows from a JSON array file. */
export function loadTeachesAtPathsRows(file: string): TeachesAtPathsRow[] {
  return loadRows(file, { fields: teachesAtPathsFieldTypes }) as unknown as TeachesAtPathsRow[];
}

// =============================================================================
// ERBFACTSOURCES TABLE
// Where each kind of fact holds, one row for each property and class: the contract for whoever lists the facts.
// =============================================================================

/** A row in the ERBFactSources table. */
export interface ERBFactSourcesRow {
  /** Where one kind of fact holds. */
  erb_fact_source_id: string | null;
  /** link (a property's fact) or class (a membership). */
  kind: string | null;
  /** The property or the class. */
  term: string | null;
  /** The term in words: its label where the ontology gives one. */
  words: string | null;
  /** The table whose rows are its facts: one row for each. */
  table_name: string | null;
  /** The field holding who the fact is said of. */
  subject_field: string | null;
  /** The field holding what it links to; none for a class. */
  object_field: string | null;
  /** The yes/no field that is TRUE on a row that makes the fact true. */
  holds_field: string | null;
  /** The stored yes/no field that is TRUE when the row states the fact itself; none when the row can only conclude it. */
  stated_field: string | null;
  /** The yes/no field that is TRUE when the row makes the fact true and nobody stated it. */
  concluded_field: string | null;
  /** The kinds of rule that can make the fact true here; none when the row can only state it. */
  rules: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBFactSourcesFieldTypes: Record<string, FieldType> = {
  erb_fact_source_id: "*string",
  kind: "*string",
  term: "*string",
  words: "*string",
  table_name: "*string",
  subject_field: "*string",
  object_field: "*string",
  holds_field: "*string",
  stated_field: "*string",
  concluded_field: "*string",
  rules: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBFactSources(tc: ERBFactSourcesRow): ERBFactSourcesRow {
  return tc;
}

/** Reads ERBFactSources rows from a JSON array file. */
export function loadERBFactSourcesRows(file: string): ERBFactSourcesRow[] {
  return loadRows(file, { fields: eRBFactSourcesFieldTypes }) as unknown as ERBFactSourcesRow[];
}

// =============================================================================
// ERBCHECKSOURCES TABLE
// Where each thing that must not hold is reported: the contract for whoever lists them.
// =============================================================================

/** A row in the ERBCheckSources table. */
export interface ERBCheckSourcesRow {
  /** One place a check can fail. */
  erb_check_source_id: string | null;
  /** disjoint, disjoint-classes, closure, irreflexive or asymmetric. */
  kind: string | null;
  /** The property, the two properties or the two classes the check is about. */
  terms: string | null;
  /** The table whose rows can fail it. */
  table_name: string | null;
  /** The field holding the first individual. */
  subject_field: string | null;
  /** The field holding the second; none for classes. */
  object_field: string | null;
  /** The yes/no field that is TRUE on a row where the check fails. */
  flag_field: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBCheckSourcesFieldTypes: Record<string, FieldType> = {
  erb_check_source_id: "*string",
  kind: "*string",
  terms: "*string",
  table_name: "*string",
  subject_field: "*string",
  object_field: "*string",
  flag_field: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBCheckSources(tc: ERBCheckSourcesRow): ERBCheckSourcesRow {
  return tc;
}

/** Reads ERBCheckSources rows from a JSON array file. */
export function loadERBCheckSourcesRows(file: string): ERBCheckSourcesRow[] {
  return loadRows(file, { fields: eRBCheckSourcesFieldTypes }) as unknown as ERBCheckSourcesRow[];
}

// =============================================================================
// ERBCLASSCHECKS TABLE
// What the tables say of a class beyond its members: that it can have no member, and who is proven not to be one (an open world keeps that apart from not being known to be one). The contract for whoever lists either.
// =============================================================================

/** A row in the ERBClassChecks table. */
export interface ERBClassChecksRow {
  /** One thing said of a class beyond who is a member. */
  erb_class_check_id: string | null;
  /** unsatisfiable: the class can have no member (a field of the one row of Reasoning). proven-not: who is PROVEN not to be a member (a field of Individuals; blank where it is merely not known). */
  kind: string | null;
  /** The class. */
  class: string | null;
  /** unsatisfiable: the disjoint classes it is a kind of, two by two. */
  terms: string | null;
  /** The table whose rows say it. */
  table_name: string | null;
  /** The yes/no field that is TRUE on a row that says it. */
  flag_field: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBClassChecksFieldTypes: Record<string, FieldType> = {
  erb_class_check_id: "*string",
  kind: "*string",
  class: "*string",
  terms: "*string",
  table_name: "*string",
  flag_field: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBClassChecks(tc: ERBClassChecksRow): ERBClassChecksRow {
  return tc;
}

/** Reads ERBClassChecks rows from a JSON array file. */
export function loadERBClassChecksRows(file: string): ERBClassChecksRow[] {
  return loadRows(file, { fields: eRBClassChecksFieldTypes }) as unknown as ERBClassChecksRow[];
}

// =============================================================================
// ERBREASONINGGAPS TABLE
// What the ontology says that no formula here reads: listed, never dropped, never claimed.
// =============================================================================

/** A row in the ERBReasoningGaps table. */
export interface ERBReasoningGapsRow {
  /** One thing the ontology says. */
  erb_reasoning_gap_id: string | null;
  /** What it says. */
  axiom: string | null;
  /** Why no formula reads it. */
  why: string | null;
  _erb_errors?: Record<string, string>;
}

const eRBReasoningGapsFieldTypes: Record<string, FieldType> = {
  erb_reasoning_gap_id: "*string",
  axiom: "*string",
  why: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeERBReasoningGaps(tc: ERBReasoningGapsRow): ERBReasoningGapsRow {
  return tc;
}

/** Reads ERBReasoningGaps rows from a JSON array file. */
export function loadERBReasoningGapsRows(file: string): ERBReasoningGapsRow[] {
  return loadRows(file, { fields: eRBReasoningGapsFieldTypes }) as unknown as ERBReasoningGapsRow[];
}

// =============================================================================
// CLASSDEFINITIONS TABLE
// The classes this rulebook defines, each as the row that says it: what a member is exactly. The fields that compute them are written from these rows, and the ontology is written back from them.
// =============================================================================

/** A row in the ClassDefinitions table. */
export interface ClassDefinitionsRow {
  /** The class that is defined. */
  class_definition_id: string | null;
  /** The class in words. */
  label: string | null;
  /** The classes a member is of, all of them (comma-separated). */
  intersection_of: string | null;
  /** The property the definition asks about. */
  on_property: string | null;
  /** TRUE when the property is read backwards. */
  on_inverse: boolean | null;
  /** The value, or the individual, the property must have. */
  has_value: string | null;
  /** The class at least one of the property's values must be of. */
  some_values_from: string | null;
  /** The least number of the property's values. */
  min_count: number | null;
  /** Table.Field: the field of a one-row table that holds the least number (a setting of Reasoning). */
  min_count_from: string | null;
  /** The class the counted values must be of. */
  on_class: string | null;
  /** The greatest number of the property's values (closed world only). */
  max_count: number | null;
  /** TRUE when the count is over the facts in hand: absence concludes nothing in OWL, which never says it. */
  is_closed_world: boolean | null;
  /** A value property of the member (heightCm), compared with CompareToValue of the individual at the property's other end. */
  compare_value: string | null;
  /** How the member's value must compare with the other end's: <, <=, > or >=. Never OWL, which cannot compare two values. */
  compare_op: string | null;
  /** A value property of the individual at the property's other end (minHeight). */
  compare_to_value: string | null;
  /** The classes a member is NOT of (comma-separated). With IsClosedWorld: not concluded to be one, over the facts in hand. Without: PROVEN not to be one (OWL's complement). */
  not_in: string | null;
  /** The classes a member is of at least one of (comma-separated). */
  union_of: string | null;
  /** The class EVERY value of the property must be of; concluded only of an individual whose values of the property are closed. */
  all_values_from: string | null;
  _erb_errors?: Record<string, string>;
}

const classDefinitionsFieldTypes: Record<string, FieldType> = {
  class_definition_id: "*string",
  label: "*string",
  intersection_of: "*string",
  on_property: "*string",
  on_inverse: "*bool",
  has_value: "*string",
  some_values_from: "*string",
  min_count: "*int",
  min_count_from: "*string",
  on_class: "*string",
  max_count: "*int",
  is_closed_world: "*bool",
  compare_value: "*string",
  compare_op: "*string",
  compare_to_value: "*string",
  not_in: "*string",
  union_of: "*string",
  all_values_from: "*string",
};

/** Computes every calculated field of the row in dependency order. */
export function computeClassDefinitions(tc: ClassDefinitionsRow): ClassDefinitionsRow {
  return tc;
}

/** Reads ClassDefinitions rows from a JSON array file. */
export function loadClassDefinitionsRows(file: string): ClassDefinitionsRow[] {
  return loadRows(file, { fields: classDefinitionsFieldTypes }) as unknown as ClassDefinitionsRow[];
}

/** Bounds the runner's passes over the dataset. */
export const calculatedFieldCount = 201;

/** Every table, in rulebook order. */
export const erbTables: TableSpec[] = [
  { name: "__meta__", file: "__meta__", rulebookRows: 7, fields: __meta__FieldTypes,
    columns: { meta_key: "MetaKey", value_type: "ValueType", string_value: "StringValue" },
    stored: ["meta_key", "value_type", "string_value"],
    compute: (row: any) => compute__meta__(row as __meta__Row),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Individuals", file: "individuals", rulebookRows: 14, fields: individualsFieldTypes,
    columns: { individual_id: "IndividualId", name: "Name", label: "Label", is_stated_bandstand: "IsStatedBandstand", is_stated_building: "IsStatedBuilding", is_stated_child_at_home: "IsStatedChildAtHome", is_stated_has_no_home_stated: "IsStatedHasNoHomeStated", is_stated_house: "IsStatedHouse", is_stated_person: "IsStatedPerson", is_stated_school: "IsStatedSchool", is_stated_student: "IsStatedStudent", is_stated_teacher: "IsStatedTeacher", see_also: "SeeAlso", has_favorite_color: "HasFavoriteColor", has_grade_level: "HasGradeLevel", has_role: "HasRole", house_number: "HouseNumber", is_juggler: "IsJuggler", on_street: "OnStreet", reasoning: "Reasoning", bandstand_class_is_in: "BandstandClassIsIn", is_bandstand: "IsBandstand", attends_as_object_count: "AttendsAsObjectCount", domain_range_is_on: "DomainRangeIsOn", is_school_by_domain: "IsSchoolByDomain", school_class_is_in: "SchoolClassIsIn", is_school: "IsSchool", attends_as_subject_count: "AttendsAsSubjectCount", is_student_by_domain: "IsStudentByDomain", student_class_is_in: "StudentClassIsIn", is_student: "IsStudent", big_school_min_size: "BigSchoolMinSize", big_school_count: "BigSchoolCount", big_school_class_is_in: "BigSchoolClassIsIn", is_big_school: "IsBigSchool", big_school_student_count: "BigSchoolStudentCount", big_school_student_class_is_in: "BigSchoolStudentClassIsIn", is_big_school_student: "IsBigSchoolStudent", subclass_is_on: "SubclassIsOn", is_building_by_subclass: "IsBuildingBySubclass", building_class_is_in: "BuildingClassIsIn", is_building: "IsBuilding", child_at_home_class_is_in: "ChildAtHomeClassIsIn", is_child_at_home_itself: "IsChildAtHomeItself", is_has_no_home_stated_by_subclass: "IsHasNoHomeStatedBySubclass", has_no_home_stated_class_is_in: "HasNoHomeStatedClassIsIn", is_has_no_home_stated_itself: "IsHasNoHomeStatedItself", has_home_as_subject_count: "HasHomeAsSubjectCount", is_ancestor_of_as_subject_count: "IsAncestorOfAsSubjectCount", is_friend_of_as_subject_count: "IsFriendOfAsSubjectCount", is_parent_of_as_subject_count: "IsParentOfAsSubjectCount", is_sibling_of_as_subject_count: "IsSiblingOfAsSubjectCount", is_spouse_of_as_subject_count: "IsSpouseOfAsSubjectCount", is_ancestor_of_as_object_count: "IsAncestorOfAsObjectCount", is_friend_of_as_object_count: "IsFriendOfAsObjectCount", is_parent_of_as_object_count: "IsParentOfAsObjectCount", is_person_by_domain: "IsPersonByDomain", is_not_a_parent_by_subclass: "IsNotAParentBySubclass", not_a_parent_class_is_in: "NotAParentClassIsIn", is_not_a_parent_itself: "IsNotAParentItself", is_person_by_subclass: "IsPersonBySubclass", person_class_is_in: "PersonClassIsIn", is_person: "IsPerson", has_no_home_stated_count: "HasNoHomeStatedCount", is_has_no_home_stated_by_definition: "IsHasNoHomeStatedByDefinition", is_has_no_home_stated: "IsHasNoHomeStated", not_a_parent_count: "NotAParentCount", is_not_a_parent_by_definition: "IsNotAParentByDefinition", is_not_a_parent: "IsNotAParent", is_child_at_home_by_definition: "IsChildAtHomeByDefinition", is_child_at_home: "IsChildAtHome", empty_building_count: "EmptyBuildingCount", empty_building_class_is_in: "EmptyBuildingClassIsIn", is_empty_building: "IsEmptyBuilding", has_home_as_object_count: "HasHomeAsObjectCount", keeps_house_at_as_object_count: "KeepsHouseAtAsObjectCount", lives_at_as_object_count: "LivesAtAsObjectCount", parent_home_as_object_count: "ParentHomeAsObjectCount", spouse_home_as_object_count: "SpouseHomeAsObjectCount", is_house_by_domain: "IsHouseByDomain", house_class_is_in: "HouseClassIsIn", is_house: "IsHouse", juggles_class_is_in: "JugglesClassIsIn", is_juggles: "IsJuggles", teacher_class_is_in: "TeacherClassIsIn", is_teacher: "IsTeacher", is_bandstand_concluded: "IsBandstandConcluded", is_building_concluded: "IsBuildingConcluded", is_child_at_home_concluded: "IsChildAtHomeConcluded", is_has_no_home_stated_concluded: "IsHasNoHomeStatedConcluded", is_house_concluded: "IsHouseConcluded", is_person_concluded: "IsPersonConcluded", is_school_concluded: "IsSchoolConcluded", is_student_concluded: "IsStudentConcluded", is_teacher_concluded: "IsTeacherConcluded", disjoint_is_on: "DisjointIsOn", is_house_and_person: "IsHouseAndPerson", is_stated_bandstand_and_in: "IsStatedBandstandAndIn", is_stated_building_and_in: "IsStatedBuildingAndIn", is_stated_child_at_home_and_in: "IsStatedChildAtHomeAndIn", is_stated_has_no_home_stated_and_in: "IsStatedHasNoHomeStatedAndIn", is_stated_house_and_in: "IsStatedHouseAndIn", is_stated_person_and_in: "IsStatedPersonAndIn", is_stated_school_and_in: "IsStatedSchoolAndIn", is_stated_student_and_in: "IsStatedStudentAndIn", is_stated_teacher_and_in: "IsStatedTeacherAndIn", conclusion_count: "ConclusionCount", contradiction_count: "ContradictionCount", stated_count: "StatedCount" },
    stored: ["individual_id", "label", "is_stated_bandstand", "is_stated_building", "is_stated_child_at_home", "is_stated_has_no_home_stated", "is_stated_house", "is_stated_person", "is_stated_school", "is_stated_student", "is_stated_teacher", "see_also", "has_favorite_color", "has_grade_level", "has_role", "house_number", "is_juggler", "on_street", "reasoning"],
    compute: (row: any) => computeIndividuals(row as IndividualsRow),
    calcs: [
      { field: "name", deps: ["label", "individual_id"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "name", () => { tc.name = calcIndividualsName(tc as IndividualsRow); }) },
      { field: "is_bandstand", deps: ["bandstand_class_is_in", "is_stated_bandstand"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_bandstand", () => { tc.is_bandstand = calcIndividualsIsBandstand(tc as IndividualsRow); }) },
      { field: "is_school_by_domain", deps: ["domain_range_is_on", "attends_as_object_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school_by_domain", () => { tc.is_school_by_domain = calcIndividualsIsSchoolByDomain(tc as IndividualsRow); }) },
      { field: "is_student_by_domain", deps: ["domain_range_is_on", "attends_as_subject_count", "has_grade_level", "has_role"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student_by_domain", () => { tc.is_student_by_domain = calcIndividualsIsStudentByDomain(tc as IndividualsRow); }) },
      { field: "is_big_school_student", deps: ["big_school_student_class_is_in", "big_school_student_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_big_school_student", () => { tc.is_big_school_student = calcIndividualsIsBigSchoolStudent(tc as IndividualsRow); }) },
      { field: "is_child_at_home_itself", deps: ["child_at_home_class_is_in", "is_stated_child_at_home"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_child_at_home_itself", () => { tc.is_child_at_home_itself = calcIndividualsIsChildAtHomeItself(tc as IndividualsRow); }) },
      { field: "is_person_by_domain", deps: ["domain_range_is_on", "has_home_as_subject_count", "is_ancestor_of_as_subject_count", "is_friend_of_as_subject_count", "is_parent_of_as_subject_count", "is_sibling_of_as_subject_count", "is_spouse_of_as_subject_count", "is_ancestor_of_as_object_count", "is_friend_of_as_object_count", "is_parent_of_as_object_count", "has_favorite_color", "is_juggler"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_by_domain", () => { tc.is_person_by_domain = calcIndividualsIsPersonByDomain(tc as IndividualsRow); }) },
      { field: "is_house_by_domain", deps: ["domain_range_is_on", "has_home_as_object_count", "keeps_house_at_as_object_count", "lives_at_as_object_count", "parent_home_as_object_count", "spouse_home_as_object_count", "house_number", "on_street"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_house_by_domain", () => { tc.is_house_by_domain = calcIndividualsIsHouseByDomain(tc as IndividualsRow); }) },
      { field: "is_juggles", deps: ["juggles_class_is_in", "is_juggler"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_juggles", () => { tc.is_juggles = calcIndividualsIsJuggles(tc as IndividualsRow); }) },
      { field: "is_teacher", deps: ["teacher_class_is_in", "is_stated_teacher"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_teacher", () => { tc.is_teacher = calcIndividualsIsTeacher(tc as IndividualsRow); }) },
      { field: "is_stated_bandstand_and_in", deps: ["is_stated_bandstand", "bandstand_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_bandstand_and_in", () => { tc.is_stated_bandstand_and_in = calcIndividualsIsStatedBandstandAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_building_and_in", deps: ["is_stated_building", "building_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_building_and_in", () => { tc.is_stated_building_and_in = calcIndividualsIsStatedBuildingAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_child_at_home_and_in", deps: ["is_stated_child_at_home", "child_at_home_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_child_at_home_and_in", () => { tc.is_stated_child_at_home_and_in = calcIndividualsIsStatedChildAtHomeAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_has_no_home_stated_and_in", deps: ["is_stated_has_no_home_stated", "has_no_home_stated_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_has_no_home_stated_and_in", () => { tc.is_stated_has_no_home_stated_and_in = calcIndividualsIsStatedHasNoHomeStatedAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_house_and_in", deps: ["is_stated_house", "house_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_house_and_in", () => { tc.is_stated_house_and_in = calcIndividualsIsStatedHouseAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_person_and_in", deps: ["is_stated_person", "person_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_person_and_in", () => { tc.is_stated_person_and_in = calcIndividualsIsStatedPersonAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_school_and_in", deps: ["is_stated_school", "school_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_school_and_in", () => { tc.is_stated_school_and_in = calcIndividualsIsStatedSchoolAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_student_and_in", deps: ["is_stated_student", "student_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_student_and_in", () => { tc.is_stated_student_and_in = calcIndividualsIsStatedStudentAndIn(tc as IndividualsRow); }) },
      { field: "is_stated_teacher_and_in", deps: ["is_stated_teacher", "teacher_class_is_in"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_stated_teacher_and_in", () => { tc.is_stated_teacher_and_in = calcIndividualsIsStatedTeacherAndIn(tc as IndividualsRow); }) },
      { field: "is_school", deps: ["school_class_is_in", "is_stated_school", "is_school_by_domain"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school", () => { tc.is_school = calcIndividualsIsSchool(tc as IndividualsRow); }) },
      { field: "is_student", deps: ["student_class_is_in", "is_stated_student", "is_student_by_domain"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student", () => { tc.is_student = calcIndividualsIsStudent(tc as IndividualsRow); }) },
      { field: "is_has_no_home_stated_by_subclass", deps: ["subclass_is_on", "is_child_at_home_itself"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_by_subclass", () => { tc.is_has_no_home_stated_by_subclass = calcIndividualsIsHasNoHomeStatedBySubclass(tc as IndividualsRow); }) },
      { field: "is_not_a_parent_by_subclass", deps: ["subclass_is_on", "is_child_at_home_itself"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_not_a_parent_by_subclass", () => { tc.is_not_a_parent_by_subclass = calcIndividualsIsNotAParentBySubclass(tc as IndividualsRow); }) },
      { field: "is_house", deps: ["house_class_is_in", "is_stated_house", "is_house_by_domain"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_house", () => { tc.is_house = calcIndividualsIsHouse(tc as IndividualsRow); }) },
      { field: "is_bandstand_concluded", deps: ["is_bandstand", "is_stated_bandstand"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_bandstand_concluded", () => { tc.is_bandstand_concluded = calcIndividualsIsBandstandConcluded(tc as IndividualsRow); }) },
      { field: "is_teacher_concluded", deps: ["is_teacher", "is_stated_teacher"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_teacher_concluded", () => { tc.is_teacher_concluded = calcIndividualsIsTeacherConcluded(tc as IndividualsRow); }) },
      { field: "stated_count", deps: ["is_stated_bandstand_and_in", "is_stated_building_and_in", "is_stated_child_at_home_and_in", "is_stated_has_no_home_stated_and_in", "is_stated_house_and_in", "is_stated_person_and_in", "is_stated_school_and_in", "is_stated_student_and_in", "is_stated_teacher_and_in", "has_favorite_color", "has_grade_level", "has_role", "house_number", "is_juggler", "on_street"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "stated_count", () => { tc.stated_count = calcIndividualsStatedCount(tc as IndividualsRow); }) },
      { field: "is_big_school", deps: ["big_school_class_is_in", "is_school", "big_school_count", "big_school_min_size"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_big_school", () => { tc.is_big_school = calcIndividualsIsBigSchool(tc as IndividualsRow); }) },
      { field: "is_building_by_subclass", deps: ["subclass_is_on", "is_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_building_by_subclass", () => { tc.is_building_by_subclass = calcIndividualsIsBuildingBySubclass(tc as IndividualsRow); }) },
      { field: "is_has_no_home_stated_itself", deps: ["has_no_home_stated_class_is_in", "is_stated_has_no_home_stated", "is_has_no_home_stated_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_itself", () => { tc.is_has_no_home_stated_itself = calcIndividualsIsHasNoHomeStatedItself(tc as IndividualsRow); }) },
      { field: "is_not_a_parent_itself", deps: ["not_a_parent_class_is_in", "is_not_a_parent_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_not_a_parent_itself", () => { tc.is_not_a_parent_itself = calcIndividualsIsNotAParentItself(tc as IndividualsRow); }) },
      { field: "is_house_concluded", deps: ["is_house", "is_stated_house"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_house_concluded", () => { tc.is_house_concluded = calcIndividualsIsHouseConcluded(tc as IndividualsRow); }) },
      { field: "is_school_concluded", deps: ["is_school", "is_stated_school"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_school_concluded", () => { tc.is_school_concluded = calcIndividualsIsSchoolConcluded(tc as IndividualsRow); }) },
      { field: "is_student_concluded", deps: ["is_student", "is_stated_student"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_student_concluded", () => { tc.is_student_concluded = calcIndividualsIsStudentConcluded(tc as IndividualsRow); }) },
      { field: "is_building", deps: ["building_class_is_in", "is_stated_building", "is_building_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_building", () => { tc.is_building = calcIndividualsIsBuilding(tc as IndividualsRow); }) },
      { field: "is_person_by_subclass", deps: ["subclass_is_on", "is_has_no_home_stated_itself", "is_not_a_parent_itself", "is_student"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_by_subclass", () => { tc.is_person_by_subclass = calcIndividualsIsPersonBySubclass(tc as IndividualsRow); }) },
      { field: "is_person", deps: ["person_class_is_in", "is_stated_person", "is_person_by_domain", "is_person_by_subclass"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person", () => { tc.is_person = calcIndividualsIsPerson(tc as IndividualsRow); }) },
      { field: "is_empty_building", deps: ["empty_building_class_is_in", "is_building", "empty_building_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_empty_building", () => { tc.is_empty_building = calcIndividualsIsEmptyBuilding(tc as IndividualsRow); }) },
      { field: "is_building_concluded", deps: ["is_building", "is_stated_building"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_building_concluded", () => { tc.is_building_concluded = calcIndividualsIsBuildingConcluded(tc as IndividualsRow); }) },
      { field: "is_has_no_home_stated_by_definition", deps: ["is_person", "has_no_home_stated_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_by_definition", () => { tc.is_has_no_home_stated_by_definition = calcIndividualsIsHasNoHomeStatedByDefinition(tc as IndividualsRow); }) },
      { field: "is_not_a_parent_by_definition", deps: ["is_person", "not_a_parent_count"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_not_a_parent_by_definition", () => { tc.is_not_a_parent_by_definition = calcIndividualsIsNotAParentByDefinition(tc as IndividualsRow); }) },
      { field: "is_person_concluded", deps: ["is_person", "is_stated_person"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_person_concluded", () => { tc.is_person_concluded = calcIndividualsIsPersonConcluded(tc as IndividualsRow); }) },
      { field: "is_house_and_person", deps: ["disjoint_is_on", "is_house", "is_person"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_house_and_person", () => { tc.is_house_and_person = calcIndividualsIsHouseAndPerson(tc as IndividualsRow); }) },
      { field: "is_has_no_home_stated", deps: ["has_no_home_stated_class_is_in", "is_has_no_home_stated_itself", "is_has_no_home_stated_by_definition"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated", () => { tc.is_has_no_home_stated = calcIndividualsIsHasNoHomeStated(tc as IndividualsRow); }) },
      { field: "is_not_a_parent", deps: ["not_a_parent_class_is_in", "is_not_a_parent_itself", "is_not_a_parent_by_definition"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_not_a_parent", () => { tc.is_not_a_parent = calcIndividualsIsNotAParent(tc as IndividualsRow); }) },
      { field: "contradiction_count", deps: ["is_house_and_person"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "contradiction_count", () => { tc.contradiction_count = calcIndividualsContradictionCount(tc as IndividualsRow); }) },
      { field: "is_child_at_home_by_definition", deps: ["is_has_no_home_stated", "is_not_a_parent"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_child_at_home_by_definition", () => { tc.is_child_at_home_by_definition = calcIndividualsIsChildAtHomeByDefinition(tc as IndividualsRow); }) },
      { field: "is_has_no_home_stated_concluded", deps: ["is_has_no_home_stated", "is_stated_has_no_home_stated"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_has_no_home_stated_concluded", () => { tc.is_has_no_home_stated_concluded = calcIndividualsIsHasNoHomeStatedConcluded(tc as IndividualsRow); }) },
      { field: "is_child_at_home", deps: ["child_at_home_class_is_in", "is_child_at_home_itself", "is_child_at_home_by_definition"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_child_at_home", () => { tc.is_child_at_home = calcIndividualsIsChildAtHome(tc as IndividualsRow); }) },
      { field: "is_child_at_home_concluded", deps: ["is_child_at_home", "is_stated_child_at_home"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "is_child_at_home_concluded", () => { tc.is_child_at_home_concluded = calcIndividualsIsChildAtHomeConcluded(tc as IndividualsRow); }) },
      { field: "conclusion_count", deps: ["is_bandstand_concluded", "is_big_school", "is_big_school_student", "is_building_concluded", "is_child_at_home_concluded", "is_empty_building", "is_has_no_home_stated_concluded", "is_house_concluded", "is_juggles", "is_not_a_parent", "is_person_concluded", "is_school_concluded", "is_student_concluded", "is_teacher_concluded"], run: (tc: any) => calcGuard(tc, individualsFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIndividualsConclusionCount(tc as IndividualsRow); }) },],
    lookups: [
      { field: "bandstand_class_is_in", target: "reasoning", ret: "bandstand_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "domain_range_is_on", target: "reasoning", ret: "domain_range_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "school_class_is_in", target: "reasoning", ret: "school_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "student_class_is_in", target: "reasoning", ret: "student_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "big_school_min_size", target: "reasoning", ret: "big_school_min_size", key: "reasoning", match: "reasoning_id" },
      { field: "big_school_class_is_in", target: "reasoning", ret: "big_school_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "big_school_student_class_is_in", target: "reasoning", ret: "big_school_student_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subclass_is_on", target: "reasoning", ret: "subclass_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "building_class_is_in", target: "reasoning", ret: "building_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "child_at_home_class_is_in", target: "reasoning", ret: "child_at_home_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "has_no_home_stated_class_is_in", target: "reasoning", ret: "has_no_home_stated_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "not_a_parent_class_is_in", target: "reasoning", ret: "not_a_parent_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "person_class_is_in", target: "reasoning", ret: "person_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "empty_building_class_is_in", target: "reasoning", ret: "empty_building_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "house_class_is_in", target: "reasoning", ret: "house_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "juggles_class_is_in", target: "reasoning", ret: "juggles_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "teacher_class_is_in", target: "reasoning", ret: "teacher_class_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "disjoint_is_on", target: "reasoning", ret: "disjoint_is_on", key: "reasoning", match: "reasoning_id" },],
    aggregations: [
      { field: "attends_as_object_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }] },
      { field: "attends_as_subject_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }] },
      { field: "big_school_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }, { range: "subject_is_student", kind: "literal", literal: vB(true) }] },
      { field: "big_school_student_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }, { range: "object_is_big_school", kind: "literal", literal: vB(true) }] },
      { field: "has_home_as_subject_count", op: "COUNTIFS", table: "has_home_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "has_home_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_ancestor_of_as_subject_count", op: "COUNTIFS", table: "is_ancestor_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_ancestor_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_friend_of_as_subject_count", op: "COUNTIFS", table: "is_friend_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_friend_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_parent_of_as_subject_count", op: "COUNTIFS", table: "is_parent_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_parent_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_sibling_of_as_subject_count", op: "COUNTIFS", table: "is_sibling_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_sibling_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_spouse_of_as_subject_count", op: "COUNTIFS", table: "is_spouse_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_spouse_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_ancestor_of_as_object_count", op: "COUNTIFS", table: "is_ancestor_of_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "is_ancestor_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_friend_of_as_object_count", op: "COUNTIFS", table: "is_friend_of_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "is_friend_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_parent_of_as_object_count", op: "COUNTIFS", table: "is_parent_of_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "is_parent_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "has_no_home_stated_count", op: "COUNTIFS", table: "has_home_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "has_home_holds", kind: "literal", literal: vB(true) }] },
      { field: "not_a_parent_count", op: "COUNTIFS", table: "is_parent_of_links", criteria: [{ range: "subject", kind: "field", field: "individual_id" }, { range: "is_parent_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "empty_building_count", op: "COUNTIFS", table: "attends_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "attends_holds", kind: "literal", literal: vB(true) }] },
      { field: "has_home_as_object_count", op: "COUNTIFS", table: "has_home_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "has_home_holds", kind: "literal", literal: vB(true) }] },
      { field: "keeps_house_at_as_object_count", op: "COUNTIFS", table: "keeps_house_at_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "keeps_house_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "lives_at_as_object_count", op: "COUNTIFS", table: "lives_at_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "parent_home_as_object_count", op: "COUNTIFS", table: "parent_home_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "parent_home_holds", kind: "literal", literal: vB(true) }] },
      { field: "spouse_home_as_object_count", op: "COUNTIFS", table: "spouse_home_links", criteria: [{ range: "object", kind: "field", field: "individual_id" }, { range: "spouse_home_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsParentOfLinks", file: "is_parent_of_links", rulebookRows: 4, fields: isParentOfLinksFieldTypes,
    columns: { is_parent_of_links_id: "IsParentOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", is_stated_as_inverse: "IsStatedAsInverse", reasoning: "Reasoning", is_child_of_is_in: "IsChildOfIsIn", is_parent_of_is_in: "IsParentOfIsIn", inverse_is_on: "InverseIsOn", is_child_of_holds_reversed: "IsChildOfHoldsReversed", is_parent_of_holds: "IsParentOfHolds", is_ancestor_of_is_in: "IsAncestorOfIsIn", subproperty_is_on: "SubpropertyIsOn", is_ancestor_of_holds: "IsAncestorOfHolds", is_child_of_is_concluded_reversed: "IsChildOfIsConcludedReversed", is_parent_of_is_concluded: "IsParentOfIsConcluded", is_parent_of_meets_is_spouse_of_count: "IsParentOfMeetsIsSpouseOfCount", disjoint_is_on: "DisjointIsOn", is_parent_of_clashes_is_spouse_of: "IsParentOfClashesIsSpouseOf", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_child_of_is_stated_and_in: "IsChildOfIsStatedAndIn", is_parent_of_is_stated_and_in: "IsParentOfIsStatedAndIn", conclusion_count: "ConclusionCount", contradiction_count: "ContradictionCount", stated_count: "StatedCount" },
    stored: ["is_parent_of_links_id", "subject", "object", "is_stated", "is_stated_as_inverse", "reasoning"],
    compute: (row: any) => computeIsParentOfLinks(row as IsParentOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "name", () => { tc.name = calcIsParentOfLinksName(tc as IsParentOfLinksRow); }) },
      { field: "is_child_of_holds_reversed", deps: ["is_stated", "is_child_of_is_in", "is_parent_of_is_in", "inverse_is_on", "subject", "object", "is_stated_as_inverse"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_holds_reversed", () => { tc.is_child_of_holds_reversed = calcIsParentOfLinksIsChildOfHoldsReversed(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_holds", deps: ["is_stated", "is_parent_of_is_in", "is_stated_as_inverse", "is_child_of_is_in", "inverse_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_holds", () => { tc.is_parent_of_holds = calcIsParentOfLinksIsParentOfHolds(tc as IsParentOfLinksRow); }) },
      { field: "is_ancestor_of_holds", deps: ["is_stated", "is_ancestor_of_is_in", "is_parent_of_is_in", "subproperty_is_on", "subject", "object", "is_stated_as_inverse", "is_child_of_is_in", "inverse_is_on"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsParentOfLinksIsAncestorOfHolds(tc as IsParentOfLinksRow); }) },
      { field: "is_child_of_is_stated_and_in", deps: ["is_stated_as_inverse", "is_child_of_is_in"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_stated_and_in", () => { tc.is_child_of_is_stated_and_in = calcIsParentOfLinksIsChildOfIsStatedAndIn(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_is_stated_and_in", deps: ["is_stated", "is_parent_of_is_in"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_stated_and_in", () => { tc.is_parent_of_is_stated_and_in = calcIsParentOfLinksIsParentOfIsStatedAndIn(tc as IsParentOfLinksRow); }) },
      { field: "is_child_of_is_concluded_reversed", deps: ["is_child_of_holds_reversed", "is_stated_as_inverse"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_child_of_is_concluded_reversed", () => { tc.is_child_of_is_concluded_reversed = calcIsParentOfLinksIsChildOfIsConcludedReversed(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_is_concluded", deps: ["is_parent_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_is_concluded", () => { tc.is_parent_of_is_concluded = calcIsParentOfLinksIsParentOfIsConcluded(tc as IsParentOfLinksRow); }) },
      { field: "is_parent_of_clashes_is_spouse_of", deps: ["disjoint_is_on", "is_parent_of_holds", "is_parent_of_meets_is_spouse_of_count"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "is_parent_of_clashes_is_spouse_of", () => { tc.is_parent_of_clashes_is_spouse_of = calcIsParentOfLinksIsParentOfClashesIsSpouseOf(tc as IsParentOfLinksRow); }) },
      { field: "stated_count", deps: ["is_child_of_is_stated_and_in", "is_parent_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsParentOfLinksStatedCount(tc as IsParentOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_child_of_is_concluded_reversed", "is_parent_of_is_concluded"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsParentOfLinksConclusionCount(tc as IsParentOfLinksRow); }) },
      { field: "contradiction_count", deps: ["is_parent_of_clashes_is_spouse_of"], run: (tc: any) => calcGuard(tc, isParentOfLinksFieldTypes, "contradiction_count", () => { tc.contradiction_count = calcIsParentOfLinksContradictionCount(tc as IsParentOfLinksRow); }) },],
    lookups: [
      { field: "is_child_of_is_in", target: "reasoning", ret: "is_child_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "is_parent_of_is_in", target: "reasoning", ret: "is_parent_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "inverse_is_on", target: "reasoning", ret: "inverse_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "is_ancestor_of_is_in", target: "reasoning", ret: "is_ancestor_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "disjoint_is_on", target: "reasoning", ret: "disjoint_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_parent_of_meets_is_spouse_of_count", op: "COUNTIFS", table: "is_spouse_of_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "is_spouse_of_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsFriendOfLinks", file: "is_friend_of_links", rulebookRows: 6, fields: isFriendOfLinksFieldTypes,
    columns: { is_friend_of_links_id: "IsFriendOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_friend_of_is_in: "IsFriendOfIsIn", is_friend_of_stated_here: "IsFriendOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_friend_of_holds_reversed: "IsFriendOfHoldsReversed", is_friend_of_from_is_friend_of_links_reversed_count: "IsFriendOfFromIsFriendOfLinksReversedCount", is_friend_of_holds: "IsFriendOfHolds", is_friend_of_is_concluded: "IsFriendOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_friend_of_is_stated_and_in: "IsFriendOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_friend_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsFriendOfLinks(row as IsFriendOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "name", () => { tc.name = calcIsFriendOfLinksName(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_stated_here", deps: ["is_stated", "is_friend_of_is_in"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_stated_here", () => { tc.is_friend_of_stated_here = calcIsFriendOfLinksIsFriendOfStatedHere(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_holds_reversed", deps: ["is_stated", "is_friend_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds_reversed", () => { tc.is_friend_of_holds_reversed = calcIsFriendOfLinksIsFriendOfHoldsReversed(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_is_stated_and_in", deps: ["is_stated", "is_friend_of_is_in"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_stated_and_in", () => { tc.is_friend_of_is_stated_and_in = calcIsFriendOfLinksIsFriendOfIsStatedAndIn(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_holds", deps: ["is_friend_of_stated_here", "is_friend_of_from_is_friend_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_holds", () => { tc.is_friend_of_holds = calcIsFriendOfLinksIsFriendOfHolds(tc as IsFriendOfLinksRow); }) },
      { field: "stated_count", deps: ["is_friend_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsFriendOfLinksStatedCount(tc as IsFriendOfLinksRow); }) },
      { field: "is_friend_of_is_concluded", deps: ["is_friend_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "is_friend_of_is_concluded", () => { tc.is_friend_of_is_concluded = calcIsFriendOfLinksIsFriendOfIsConcluded(tc as IsFriendOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_friend_of_is_concluded"], run: (tc: any) => calcGuard(tc, isFriendOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsFriendOfLinksConclusionCount(tc as IsFriendOfLinksRow); }) },],
    lookups: [
      { field: "is_friend_of_is_in", target: "reasoning", ret: "is_friend_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_friend_of_from_is_friend_of_links_reversed_count", op: "COUNTIFS", table: "is_friend_of_links", criteria: [{ range: "object", kind: "field", field: "subject" }, { range: "subject", kind: "field", field: "object" }, { range: "is_friend_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "HasHomeLinks", file: "has_home_links", rulebookRows: 8, fields: hasHomeLinksFieldTypes,
    columns: { has_home_links_id: "HasHomeLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", has_home_is_in: "HasHomeIsIn", has_home_holds: "HasHomeHolds", keeps_house_at_is_in: "KeepsHouseAtIsIn", subproperty_is_on: "SubpropertyIsOn", keeps_house_at_holds: "KeepsHouseAtHolds", lives_at_is_in: "LivesAtIsIn", lives_at_holds: "LivesAtHolds", has_home_is_concluded: "HasHomeIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", has_home_is_stated_and_in: "HasHomeIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["has_home_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeHasHomeLinks(row as HasHomeLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "name", () => { tc.name = calcHasHomeLinksName(tc as HasHomeLinksRow); }) },
      { field: "has_home_holds", deps: ["is_stated", "has_home_is_in"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "has_home_holds", () => { tc.has_home_holds = calcHasHomeLinksHasHomeHolds(tc as HasHomeLinksRow); }) },
      { field: "keeps_house_at_holds", deps: ["is_stated", "has_home_is_in", "keeps_house_at_is_in", "subproperty_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcHasHomeLinksKeepsHouseAtHolds(tc as HasHomeLinksRow); }) },
      { field: "lives_at_holds", deps: ["is_stated", "has_home_is_in", "keeps_house_at_is_in", "lives_at_is_in", "subproperty_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcHasHomeLinksLivesAtHolds(tc as HasHomeLinksRow); }) },
      { field: "has_home_is_stated_and_in", deps: ["is_stated", "has_home_is_in"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "has_home_is_stated_and_in", () => { tc.has_home_is_stated_and_in = calcHasHomeLinksHasHomeIsStatedAndIn(tc as HasHomeLinksRow); }) },
      { field: "has_home_is_concluded", deps: ["has_home_holds", "is_stated"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "has_home_is_concluded", () => { tc.has_home_is_concluded = calcHasHomeLinksHasHomeIsConcluded(tc as HasHomeLinksRow); }) },
      { field: "stated_count", deps: ["has_home_is_stated_and_in"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "stated_count", () => { tc.stated_count = calcHasHomeLinksStatedCount(tc as HasHomeLinksRow); }) },
      { field: "conclusion_count", deps: ["has_home_is_concluded"], run: (tc: any) => calcGuard(tc, hasHomeLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcHasHomeLinksConclusionCount(tc as HasHomeLinksRow); }) },],
    lookups: [
      { field: "has_home_is_in", target: "reasoning", ret: "has_home_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "keeps_house_at_is_in", target: "reasoning", ret: "keeps_house_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "IsSpouseOfLinks", file: "is_spouse_of_links", rulebookRows: 2, fields: isSpouseOfLinksFieldTypes,
    columns: { is_spouse_of_links_id: "IsSpouseOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_spouse_of_is_in: "IsSpouseOfIsIn", is_spouse_of_stated_here: "IsSpouseOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_spouse_of_holds_reversed: "IsSpouseOfHoldsReversed", is_spouse_of_from_is_spouse_of_links_reversed_count: "IsSpouseOfFromIsSpouseOfLinksReversedCount", is_spouse_of_holds: "IsSpouseOfHolds", is_spouse_of_is_concluded: "IsSpouseOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_spouse_of_is_stated_and_in: "IsSpouseOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_spouse_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsSpouseOfLinks(row as IsSpouseOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "name", () => { tc.name = calcIsSpouseOfLinksName(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_stated_here", deps: ["is_stated", "is_spouse_of_is_in"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_stated_here", () => { tc.is_spouse_of_stated_here = calcIsSpouseOfLinksIsSpouseOfStatedHere(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_holds_reversed", deps: ["is_stated", "is_spouse_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds_reversed", () => { tc.is_spouse_of_holds_reversed = calcIsSpouseOfLinksIsSpouseOfHoldsReversed(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_is_stated_and_in", deps: ["is_stated", "is_spouse_of_is_in"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_stated_and_in", () => { tc.is_spouse_of_is_stated_and_in = calcIsSpouseOfLinksIsSpouseOfIsStatedAndIn(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_holds", deps: ["is_spouse_of_stated_here", "is_spouse_of_from_is_spouse_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_holds", () => { tc.is_spouse_of_holds = calcIsSpouseOfLinksIsSpouseOfHolds(tc as IsSpouseOfLinksRow); }) },
      { field: "stated_count", deps: ["is_spouse_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSpouseOfLinksStatedCount(tc as IsSpouseOfLinksRow); }) },
      { field: "is_spouse_of_is_concluded", deps: ["is_spouse_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "is_spouse_of_is_concluded", () => { tc.is_spouse_of_is_concluded = calcIsSpouseOfLinksIsSpouseOfIsConcluded(tc as IsSpouseOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_spouse_of_is_concluded"], run: (tc: any) => calcGuard(tc, isSpouseOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSpouseOfLinksConclusionCount(tc as IsSpouseOfLinksRow); }) },],
    lookups: [
      { field: "is_spouse_of_is_in", target: "reasoning", ret: "is_spouse_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_spouse_of_from_is_spouse_of_links_reversed_count", op: "COUNTIFS", table: "is_spouse_of_links", criteria: [{ range: "object", kind: "field", field: "subject" }, { range: "subject", kind: "field", field: "object" }, { range: "is_spouse_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "ParentHomeLinks", file: "parent_home_links", rulebookRows: 4, fields: parentHomeLinksFieldTypes,
    columns: { parent_home_links_id: "ParentHomeLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", parent_home_is_in: "ParentHomeIsIn", parent_home_stated_here: "ParentHomeStatedHere", parent_home_from_parent_home_paths_count: "ParentHomeFromParentHomePathsCount", parent_home_holds: "ParentHomeHolds", lives_at_is_in: "LivesAtIsIn", subproperty_is_on: "SubpropertyIsOn", lives_at_holds: "LivesAtHolds", parent_home_is_concluded: "ParentHomeIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", parent_home_is_stated_and_in: "ParentHomeIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["parent_home_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeParentHomeLinks(row as ParentHomeLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "name", () => { tc.name = calcParentHomeLinksName(tc as ParentHomeLinksRow); }) },
      { field: "parent_home_stated_here", deps: ["is_stated", "parent_home_is_in"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_stated_here", () => { tc.parent_home_stated_here = calcParentHomeLinksParentHomeStatedHere(tc as ParentHomeLinksRow); }) },
      { field: "lives_at_holds", deps: ["is_stated", "lives_at_is_in", "parent_home_is_in", "subproperty_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcParentHomeLinksLivesAtHolds(tc as ParentHomeLinksRow); }) },
      { field: "parent_home_is_stated_and_in", deps: ["is_stated", "parent_home_is_in"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_is_stated_and_in", () => { tc.parent_home_is_stated_and_in = calcParentHomeLinksParentHomeIsStatedAndIn(tc as ParentHomeLinksRow); }) },
      { field: "parent_home_holds", deps: ["parent_home_stated_here", "parent_home_from_parent_home_paths_count"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_holds", () => { tc.parent_home_holds = calcParentHomeLinksParentHomeHolds(tc as ParentHomeLinksRow); }) },
      { field: "stated_count", deps: ["parent_home_is_stated_and_in"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "stated_count", () => { tc.stated_count = calcParentHomeLinksStatedCount(tc as ParentHomeLinksRow); }) },
      { field: "parent_home_is_concluded", deps: ["parent_home_holds", "is_stated"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "parent_home_is_concluded", () => { tc.parent_home_is_concluded = calcParentHomeLinksParentHomeIsConcluded(tc as ParentHomeLinksRow); }) },
      { field: "conclusion_count", deps: ["parent_home_is_concluded"], run: (tc: any) => calcGuard(tc, parentHomeLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcParentHomeLinksConclusionCount(tc as ParentHomeLinksRow); }) },],
    lookups: [
      { field: "parent_home_is_in", target: "reasoning", ret: "parent_home_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "parent_home_from_parent_home_paths_count", op: "COUNTIFS", table: "parent_home_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "parent_home_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "SpouseHomeLinks", file: "spouse_home_links", rulebookRows: 2, fields: spouseHomeLinksFieldTypes,
    columns: { spouse_home_links_id: "SpouseHomeLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", spouse_home_is_in: "SpouseHomeIsIn", spouse_home_stated_here: "SpouseHomeStatedHere", spouse_home_from_spouse_home_paths_count: "SpouseHomeFromSpouseHomePathsCount", spouse_home_holds: "SpouseHomeHolds", keeps_house_at_is_in: "KeepsHouseAtIsIn", subproperty_is_on: "SubpropertyIsOn", keeps_house_at_holds: "KeepsHouseAtHolds", lives_at_is_in: "LivesAtIsIn", lives_at_holds: "LivesAtHolds", spouse_home_is_concluded: "SpouseHomeIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", spouse_home_is_stated_and_in: "SpouseHomeIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["spouse_home_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeSpouseHomeLinks(row as SpouseHomeLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "name", () => { tc.name = calcSpouseHomeLinksName(tc as SpouseHomeLinksRow); }) },
      { field: "spouse_home_stated_here", deps: ["is_stated", "spouse_home_is_in"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_stated_here", () => { tc.spouse_home_stated_here = calcSpouseHomeLinksSpouseHomeStatedHere(tc as SpouseHomeLinksRow); }) },
      { field: "keeps_house_at_holds", deps: ["is_stated", "keeps_house_at_is_in", "spouse_home_is_in", "subproperty_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcSpouseHomeLinksKeepsHouseAtHolds(tc as SpouseHomeLinksRow); }) },
      { field: "lives_at_holds", deps: ["is_stated", "keeps_house_at_is_in", "lives_at_is_in", "spouse_home_is_in", "subproperty_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcSpouseHomeLinksLivesAtHolds(tc as SpouseHomeLinksRow); }) },
      { field: "spouse_home_is_stated_and_in", deps: ["is_stated", "spouse_home_is_in"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_is_stated_and_in", () => { tc.spouse_home_is_stated_and_in = calcSpouseHomeLinksSpouseHomeIsStatedAndIn(tc as SpouseHomeLinksRow); }) },
      { field: "spouse_home_holds", deps: ["spouse_home_stated_here", "spouse_home_from_spouse_home_paths_count"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_holds", () => { tc.spouse_home_holds = calcSpouseHomeLinksSpouseHomeHolds(tc as SpouseHomeLinksRow); }) },
      { field: "stated_count", deps: ["spouse_home_is_stated_and_in"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "stated_count", () => { tc.stated_count = calcSpouseHomeLinksStatedCount(tc as SpouseHomeLinksRow); }) },
      { field: "spouse_home_is_concluded", deps: ["spouse_home_holds", "is_stated"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "spouse_home_is_concluded", () => { tc.spouse_home_is_concluded = calcSpouseHomeLinksSpouseHomeIsConcluded(tc as SpouseHomeLinksRow); }) },
      { field: "conclusion_count", deps: ["spouse_home_is_concluded"], run: (tc: any) => calcGuard(tc, spouseHomeLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcSpouseHomeLinksConclusionCount(tc as SpouseHomeLinksRow); }) },],
    lookups: [
      { field: "spouse_home_is_in", target: "reasoning", ret: "spouse_home_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "keeps_house_at_is_in", target: "reasoning", ret: "keeps_house_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "spouse_home_from_spouse_home_paths_count", op: "COUNTIFS", table: "spouse_home_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "spouse_home_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "AttendsLinks", file: "attends_links", rulebookRows: 4, fields: attendsLinksFieldTypes,
    columns: { attends_links_id: "AttendsLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", attends_is_in: "AttendsIsIn", attends_holds: "AttendsHolds", subject_is_student: "SubjectIsStudent", object_is_big_school: "ObjectIsBigSchool", attends_is_concluded: "AttendsIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", attends_is_stated_and_in: "AttendsIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["attends_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeAttendsLinks(row as AttendsLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "name", () => { tc.name = calcAttendsLinksName(tc as AttendsLinksRow); }) },
      { field: "attends_holds", deps: ["is_stated", "attends_is_in"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "attends_holds", () => { tc.attends_holds = calcAttendsLinksAttendsHolds(tc as AttendsLinksRow); }) },
      { field: "attends_is_stated_and_in", deps: ["is_stated", "attends_is_in"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "attends_is_stated_and_in", () => { tc.attends_is_stated_and_in = calcAttendsLinksAttendsIsStatedAndIn(tc as AttendsLinksRow); }) },
      { field: "attends_is_concluded", deps: ["attends_holds", "is_stated"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "attends_is_concluded", () => { tc.attends_is_concluded = calcAttendsLinksAttendsIsConcluded(tc as AttendsLinksRow); }) },
      { field: "stated_count", deps: ["attends_is_stated_and_in"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "stated_count", () => { tc.stated_count = calcAttendsLinksStatedCount(tc as AttendsLinksRow); }) },
      { field: "conclusion_count", deps: ["attends_is_concluded"], run: (tc: any) => calcGuard(tc, attendsLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcAttendsLinksConclusionCount(tc as AttendsLinksRow); }) },],
    lookups: [
      { field: "attends_is_in", target: "reasoning", ret: "attends_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_is_student", target: "individuals", ret: "is_student", key: "subject", match: "individual_id" },
      { field: "object_is_big_school", target: "individuals", ret: "is_big_school", key: "object", match: "individual_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "IsAncestorOfLinks", file: "is_ancestor_of_links", rulebookRows: 5, fields: isAncestorOfLinksFieldTypes,
    columns: { is_ancestor_of_links_id: "IsAncestorOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_ancestor_of_is_in: "IsAncestorOfIsIn", is_ancestor_of_stated_here: "IsAncestorOfStatedHere", is_ancestor_of_from_is_parent_of_links_count: "IsAncestorOfFromIsParentOfLinksCount", holds_directly: "HoldsDirectly", is_ancestor_of_closure: "IsAncestorOfClosure", is_ancestor_of_reach_count: "IsAncestorOfReachCount", transitive_is_on: "TransitiveIsOn", is_ancestor_of_holds: "IsAncestorOfHolds", is_ancestor_of_is_concluded: "IsAncestorOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_ancestor_of_is_stated_and_in: "IsAncestorOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_ancestor_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsAncestorOfLinks(row as IsAncestorOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "name", () => { tc.name = calcIsAncestorOfLinksName(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_stated_here", deps: ["is_stated", "is_ancestor_of_is_in"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_stated_here", () => { tc.is_ancestor_of_stated_here = calcIsAncestorOfLinksIsAncestorOfStatedHere(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_is_stated_and_in", deps: ["is_stated", "is_ancestor_of_is_in"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_stated_and_in", () => { tc.is_ancestor_of_is_stated_and_in = calcIsAncestorOfLinksIsAncestorOfIsStatedAndIn(tc as IsAncestorOfLinksRow); }) },
      { field: "holds_directly", deps: ["is_ancestor_of_stated_here", "is_ancestor_of_from_is_parent_of_links_count"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "holds_directly", () => { tc.holds_directly = calcIsAncestorOfLinksHoldsDirectly(tc as IsAncestorOfLinksRow); }) },
      { field: "stated_count", deps: ["is_ancestor_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsAncestorOfLinksStatedCount(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_holds", deps: ["holds_directly", "transitive_is_on", "is_ancestor_of_reach_count"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_holds", () => { tc.is_ancestor_of_holds = calcIsAncestorOfLinksIsAncestorOfHolds(tc as IsAncestorOfLinksRow); }) },
      { field: "is_ancestor_of_is_concluded", deps: ["is_ancestor_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "is_ancestor_of_is_concluded", () => { tc.is_ancestor_of_is_concluded = calcIsAncestorOfLinksIsAncestorOfIsConcluded(tc as IsAncestorOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_ancestor_of_is_concluded"], run: (tc: any) => calcGuard(tc, isAncestorOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsAncestorOfLinksConclusionCount(tc as IsAncestorOfLinksRow); }) },],
    lookups: [
      { field: "is_ancestor_of_is_in", target: "reasoning", ret: "is_ancestor_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "transitive_is_on", target: "reasoning", ret: "transitive_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_ancestor_of_from_is_parent_of_links_count", op: "COUNTIFS", table: "is_parent_of_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "is_ancestor_of_holds", kind: "literal", literal: vB(true) }] },
      { field: "is_ancestor_of_reach_count", op: "COUNTIFS", table: "vw_is_ancestor_of_links_closure_where_holds_directly", criteria: [{ range: "from_id", kind: "field", field: "subject" }, { range: "to_id", kind: "field", field: "object" }] },] },
  { name: "KeepsHouseAtLinks", file: "keeps_house_at_links", rulebookRows: 8, fields: keepsHouseAtLinksFieldTypes,
    columns: { keeps_house_at_links_id: "KeepsHouseAtLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", keeps_house_at_is_in: "KeepsHouseAtIsIn", keeps_house_at_stated_here: "KeepsHouseAtStatedHere", keeps_house_at_from_has_home_links_count: "KeepsHouseAtFromHasHomeLinksCount", keeps_house_at_from_spouse_home_links_count: "KeepsHouseAtFromSpouseHomeLinksCount", keeps_house_at_from_spouse_home_paths_count: "KeepsHouseAtFromSpouseHomePathsCount", keeps_house_at_holds: "KeepsHouseAtHolds", lives_at_is_in: "LivesAtIsIn", subproperty_is_on: "SubpropertyIsOn", lives_at_holds: "LivesAtHolds", keeps_house_at_is_concluded: "KeepsHouseAtIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", keeps_house_at_is_stated_and_in: "KeepsHouseAtIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["keeps_house_at_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeKeepsHouseAtLinks(row as KeepsHouseAtLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "name", () => { tc.name = calcKeepsHouseAtLinksName(tc as KeepsHouseAtLinksRow); }) },
      { field: "keeps_house_at_stated_here", deps: ["is_stated", "keeps_house_at_is_in"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_stated_here", () => { tc.keeps_house_at_stated_here = calcKeepsHouseAtLinksKeepsHouseAtStatedHere(tc as KeepsHouseAtLinksRow); }) },
      { field: "lives_at_holds", deps: ["is_stated", "keeps_house_at_is_in", "lives_at_is_in", "subproperty_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcKeepsHouseAtLinksLivesAtHolds(tc as KeepsHouseAtLinksRow); }) },
      { field: "keeps_house_at_is_stated_and_in", deps: ["is_stated", "keeps_house_at_is_in"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_is_stated_and_in", () => { tc.keeps_house_at_is_stated_and_in = calcKeepsHouseAtLinksKeepsHouseAtIsStatedAndIn(tc as KeepsHouseAtLinksRow); }) },
      { field: "keeps_house_at_holds", deps: ["keeps_house_at_stated_here", "keeps_house_at_from_has_home_links_count", "keeps_house_at_from_spouse_home_links_count", "keeps_house_at_from_spouse_home_paths_count"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcKeepsHouseAtLinksKeepsHouseAtHolds(tc as KeepsHouseAtLinksRow); }) },
      { field: "stated_count", deps: ["keeps_house_at_is_stated_and_in"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcKeepsHouseAtLinksStatedCount(tc as KeepsHouseAtLinksRow); }) },
      { field: "keeps_house_at_is_concluded", deps: ["keeps_house_at_holds", "is_stated"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "keeps_house_at_is_concluded", () => { tc.keeps_house_at_is_concluded = calcKeepsHouseAtLinksKeepsHouseAtIsConcluded(tc as KeepsHouseAtLinksRow); }) },
      { field: "conclusion_count", deps: ["keeps_house_at_is_concluded"], run: (tc: any) => calcGuard(tc, keepsHouseAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcKeepsHouseAtLinksConclusionCount(tc as KeepsHouseAtLinksRow); }) },],
    lookups: [
      { field: "keeps_house_at_is_in", target: "reasoning", ret: "keeps_house_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "keeps_house_at_from_has_home_links_count", op: "COUNTIFS", table: "has_home_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "keeps_house_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "keeps_house_at_from_spouse_home_links_count", op: "COUNTIFS", table: "spouse_home_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "keeps_house_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "keeps_house_at_from_spouse_home_paths_count", op: "COUNTIFS", table: "spouse_home_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "keeps_house_at_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsGrandparentOfLinks", file: "is_grandparent_of_links", rulebookRows: 1, fields: isGrandparentOfLinksFieldTypes,
    columns: { is_grandparent_of_links_id: "IsGrandparentOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_grandparent_of_is_in: "IsGrandparentOfIsIn", is_grandparent_of_stated_here: "IsGrandparentOfStatedHere", is_grandparent_of_from_is_grandparent_of_paths_count: "IsGrandparentOfFromIsGrandparentOfPathsCount", is_grandparent_of_holds: "IsGrandparentOfHolds", is_grandparent_of_is_concluded: "IsGrandparentOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_grandparent_of_is_stated_and_in: "IsGrandparentOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_grandparent_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsGrandparentOfLinks(row as IsGrandparentOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "name", () => { tc.name = calcIsGrandparentOfLinksName(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_stated_here", deps: ["is_stated", "is_grandparent_of_is_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_stated_here", () => { tc.is_grandparent_of_stated_here = calcIsGrandparentOfLinksIsGrandparentOfStatedHere(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_is_stated_and_in", deps: ["is_stated", "is_grandparent_of_is_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_stated_and_in", () => { tc.is_grandparent_of_is_stated_and_in = calcIsGrandparentOfLinksIsGrandparentOfIsStatedAndIn(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_holds", deps: ["is_grandparent_of_stated_here", "is_grandparent_of_from_is_grandparent_of_paths_count"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfLinksIsGrandparentOfHolds(tc as IsGrandparentOfLinksRow); }) },
      { field: "stated_count", deps: ["is_grandparent_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsGrandparentOfLinksStatedCount(tc as IsGrandparentOfLinksRow); }) },
      { field: "is_grandparent_of_is_concluded", deps: ["is_grandparent_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "is_grandparent_of_is_concluded", () => { tc.is_grandparent_of_is_concluded = calcIsGrandparentOfLinksIsGrandparentOfIsConcluded(tc as IsGrandparentOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_grandparent_of_is_concluded"], run: (tc: any) => calcGuard(tc, isGrandparentOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsGrandparentOfLinksConclusionCount(tc as IsGrandparentOfLinksRow); }) },],
    lookups: [
      { field: "is_grandparent_of_is_in", target: "reasoning", ret: "is_grandparent_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_grandparent_of_from_is_grandparent_of_paths_count", op: "COUNTIFS", table: "is_grandparent_of_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "is_grandparent_of_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsSiblingOfLinks", file: "is_sibling_of_links", rulebookRows: 2, fields: isSiblingOfLinksFieldTypes,
    columns: { is_sibling_of_links_id: "IsSiblingOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_sibling_of_is_in: "IsSiblingOfIsIn", is_sibling_of_stated_here: "IsSiblingOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_sibling_of_holds_reversed: "IsSiblingOfHoldsReversed", is_sibling_of_from_is_sibling_of_links_reversed_count: "IsSiblingOfFromIsSiblingOfLinksReversedCount", is_sibling_of_holds: "IsSiblingOfHolds", is_sibling_of_is_concluded: "IsSiblingOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_sibling_of_is_stated_and_in: "IsSiblingOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_sibling_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsSiblingOfLinks(row as IsSiblingOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "name", () => { tc.name = calcIsSiblingOfLinksName(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_stated_here", deps: ["is_stated", "is_sibling_of_is_in"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_stated_here", () => { tc.is_sibling_of_stated_here = calcIsSiblingOfLinksIsSiblingOfStatedHere(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_holds_reversed", deps: ["is_stated", "is_sibling_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds_reversed", () => { tc.is_sibling_of_holds_reversed = calcIsSiblingOfLinksIsSiblingOfHoldsReversed(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_is_stated_and_in", deps: ["is_stated", "is_sibling_of_is_in"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_stated_and_in", () => { tc.is_sibling_of_is_stated_and_in = calcIsSiblingOfLinksIsSiblingOfIsStatedAndIn(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_holds", deps: ["is_sibling_of_stated_here", "is_sibling_of_from_is_sibling_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_holds", () => { tc.is_sibling_of_holds = calcIsSiblingOfLinksIsSiblingOfHolds(tc as IsSiblingOfLinksRow); }) },
      { field: "stated_count", deps: ["is_sibling_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsSiblingOfLinksStatedCount(tc as IsSiblingOfLinksRow); }) },
      { field: "is_sibling_of_is_concluded", deps: ["is_sibling_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "is_sibling_of_is_concluded", () => { tc.is_sibling_of_is_concluded = calcIsSiblingOfLinksIsSiblingOfIsConcluded(tc as IsSiblingOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_sibling_of_is_concluded"], run: (tc: any) => calcGuard(tc, isSiblingOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsSiblingOfLinksConclusionCount(tc as IsSiblingOfLinksRow); }) },],
    lookups: [
      { field: "is_sibling_of_is_in", target: "reasoning", ret: "is_sibling_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_sibling_of_from_is_sibling_of_links_reversed_count", op: "COUNTIFS", table: "is_sibling_of_links", criteria: [{ range: "object", kind: "field", field: "subject" }, { range: "subject", kind: "field", field: "object" }, { range: "is_sibling_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "LivesAtLinks", file: "lives_at_links", rulebookRows: 9, fields: livesAtLinksFieldTypes,
    columns: { lives_at_links_id: "LivesAtLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", lives_at_is_in: "LivesAtIsIn", lives_at_stated_here: "LivesAtStatedHere", lives_at_from_has_home_links_count: "LivesAtFromHasHomeLinksCount", lives_at_from_keeps_house_at_links_count: "LivesAtFromKeepsHouseAtLinksCount", lives_at_from_parent_home_links_count: "LivesAtFromParentHomeLinksCount", lives_at_from_parent_home_paths_count: "LivesAtFromParentHomePathsCount", lives_at_from_spouse_home_links_count: "LivesAtFromSpouseHomeLinksCount", lives_at_from_spouse_home_paths_count: "LivesAtFromSpouseHomePathsCount", lives_at_holds: "LivesAtHolds", lives_at_is_concluded: "LivesAtIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", lives_at_is_stated_and_in: "LivesAtIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["lives_at_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeLivesAtLinks(row as LivesAtLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "name", () => { tc.name = calcLivesAtLinksName(tc as LivesAtLinksRow); }) },
      { field: "lives_at_stated_here", deps: ["is_stated", "lives_at_is_in"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "lives_at_stated_here", () => { tc.lives_at_stated_here = calcLivesAtLinksLivesAtStatedHere(tc as LivesAtLinksRow); }) },
      { field: "lives_at_is_stated_and_in", deps: ["is_stated", "lives_at_is_in"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "lives_at_is_stated_and_in", () => { tc.lives_at_is_stated_and_in = calcLivesAtLinksLivesAtIsStatedAndIn(tc as LivesAtLinksRow); }) },
      { field: "lives_at_holds", deps: ["lives_at_stated_here", "lives_at_from_has_home_links_count", "lives_at_from_keeps_house_at_links_count", "lives_at_from_parent_home_links_count", "lives_at_from_parent_home_paths_count", "lives_at_from_spouse_home_links_count", "lives_at_from_spouse_home_paths_count"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcLivesAtLinksLivesAtHolds(tc as LivesAtLinksRow); }) },
      { field: "stated_count", deps: ["lives_at_is_stated_and_in"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcLivesAtLinksStatedCount(tc as LivesAtLinksRow); }) },
      { field: "lives_at_is_concluded", deps: ["lives_at_holds", "is_stated"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "lives_at_is_concluded", () => { tc.lives_at_is_concluded = calcLivesAtLinksLivesAtIsConcluded(tc as LivesAtLinksRow); }) },
      { field: "conclusion_count", deps: ["lives_at_is_concluded"], run: (tc: any) => calcGuard(tc, livesAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcLivesAtLinksConclusionCount(tc as LivesAtLinksRow); }) },],
    lookups: [
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "lives_at_from_has_home_links_count", op: "COUNTIFS", table: "has_home_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "lives_at_from_keeps_house_at_links_count", op: "COUNTIFS", table: "keeps_house_at_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "lives_at_from_parent_home_links_count", op: "COUNTIFS", table: "parent_home_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "lives_at_from_parent_home_paths_count", op: "COUNTIFS", table: "parent_home_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "lives_at_from_spouse_home_links_count", op: "COUNTIFS", table: "spouse_home_links", criteria: [{ range: "subject", kind: "field", field: "subject" }, { range: "object", kind: "field", field: "object" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },
      { field: "lives_at_from_spouse_home_paths_count", op: "COUNTIFS", table: "spouse_home_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "lives_at_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "TeachesAtLinks", file: "teaches_at_links", rulebookRows: 0, fields: teachesAtLinksFieldTypes,
    columns: { teaches_at_links_id: "TeachesAtLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", teaches_at_is_in: "TeachesAtIsIn", teaches_at_stated_here: "TeachesAtStatedHere", teaches_at_from_teaches_at_paths_count: "TeachesAtFromTeachesAtPathsCount", teaches_at_holds: "TeachesAtHolds", teaches_at_is_concluded: "TeachesAtIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", teaches_at_is_stated_and_in: "TeachesAtIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["teaches_at_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeTeachesAtLinks(row as TeachesAtLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "name", () => { tc.name = calcTeachesAtLinksName(tc as TeachesAtLinksRow); }) },
      { field: "teaches_at_stated_here", deps: ["is_stated", "teaches_at_is_in"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_stated_here", () => { tc.teaches_at_stated_here = calcTeachesAtLinksTeachesAtStatedHere(tc as TeachesAtLinksRow); }) },
      { field: "teaches_at_is_stated_and_in", deps: ["is_stated", "teaches_at_is_in"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_is_stated_and_in", () => { tc.teaches_at_is_stated_and_in = calcTeachesAtLinksTeachesAtIsStatedAndIn(tc as TeachesAtLinksRow); }) },
      { field: "teaches_at_holds", deps: ["teaches_at_stated_here", "teaches_at_from_teaches_at_paths_count"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_holds", () => { tc.teaches_at_holds = calcTeachesAtLinksTeachesAtHolds(tc as TeachesAtLinksRow); }) },
      { field: "stated_count", deps: ["teaches_at_is_stated_and_in"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcTeachesAtLinksStatedCount(tc as TeachesAtLinksRow); }) },
      { field: "teaches_at_is_concluded", deps: ["teaches_at_holds", "is_stated"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "teaches_at_is_concluded", () => { tc.teaches_at_is_concluded = calcTeachesAtLinksTeachesAtIsConcluded(tc as TeachesAtLinksRow); }) },
      { field: "conclusion_count", deps: ["teaches_at_is_concluded"], run: (tc: any) => calcGuard(tc, teachesAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcTeachesAtLinksConclusionCount(tc as TeachesAtLinksRow); }) },],
    lookups: [
      { field: "teaches_at_is_in", target: "reasoning", ret: "teaches_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "teaches_at_from_teaches_at_paths_count", op: "COUNTIFS", table: "teaches_at_paths", criteria: [{ range: "path_start", kind: "field", field: "subject" }, { range: "path_end", kind: "field", field: "object" }, { range: "teaches_at_holds", kind: "literal", literal: vB(true) }] },] },
  { name: "IsClassmateOfLinks", file: "is_classmate_of_links", rulebookRows: 0, fields: isClassmateOfLinksFieldTypes,
    columns: { is_classmate_of_links_id: "IsClassmateOfLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", is_classmate_of_is_in: "IsClassmateOfIsIn", is_classmate_of_stated_here: "IsClassmateOfStatedHere", symmetric_is_on: "SymmetricIsOn", is_classmate_of_holds_reversed: "IsClassmateOfHoldsReversed", is_classmate_of_from_is_classmate_of_links_reversed_count: "IsClassmateOfFromIsClassmateOfLinksReversedCount", is_classmate_of_holds: "IsClassmateOfHolds", is_classmate_of_is_concluded: "IsClassmateOfIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", is_classmate_of_is_stated_and_in: "IsClassmateOfIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["is_classmate_of_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeIsClassmateOfLinks(row as IsClassmateOfLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "name", () => { tc.name = calcIsClassmateOfLinksName(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_stated_here", deps: ["is_stated", "is_classmate_of_is_in"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_stated_here", () => { tc.is_classmate_of_stated_here = calcIsClassmateOfLinksIsClassmateOfStatedHere(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_holds_reversed", deps: ["is_stated", "is_classmate_of_is_in", "symmetric_is_on", "subject", "object"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds_reversed", () => { tc.is_classmate_of_holds_reversed = calcIsClassmateOfLinksIsClassmateOfHoldsReversed(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_is_stated_and_in", deps: ["is_stated", "is_classmate_of_is_in"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_stated_and_in", () => { tc.is_classmate_of_is_stated_and_in = calcIsClassmateOfLinksIsClassmateOfIsStatedAndIn(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_holds", deps: ["is_classmate_of_stated_here", "is_classmate_of_from_is_classmate_of_links_reversed_count"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_holds", () => { tc.is_classmate_of_holds = calcIsClassmateOfLinksIsClassmateOfHolds(tc as IsClassmateOfLinksRow); }) },
      { field: "stated_count", deps: ["is_classmate_of_is_stated_and_in"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "stated_count", () => { tc.stated_count = calcIsClassmateOfLinksStatedCount(tc as IsClassmateOfLinksRow); }) },
      { field: "is_classmate_of_is_concluded", deps: ["is_classmate_of_holds", "is_stated"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "is_classmate_of_is_concluded", () => { tc.is_classmate_of_is_concluded = calcIsClassmateOfLinksIsClassmateOfIsConcluded(tc as IsClassmateOfLinksRow); }) },
      { field: "conclusion_count", deps: ["is_classmate_of_is_concluded"], run: (tc: any) => calcGuard(tc, isClassmateOfLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcIsClassmateOfLinksConclusionCount(tc as IsClassmateOfLinksRow); }) },],
    lookups: [
      { field: "is_classmate_of_is_in", target: "reasoning", ret: "is_classmate_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "symmetric_is_on", target: "reasoning", ret: "symmetric_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [
      { field: "is_classmate_of_from_is_classmate_of_links_reversed_count", op: "COUNTIFS", table: "is_classmate_of_links", criteria: [{ range: "object", kind: "field", field: "subject" }, { range: "subject", kind: "field", field: "object" }, { range: "is_classmate_of_holds_reversed", kind: "literal", literal: vB(true) }] },] },
  { name: "PlaysAtLinks", file: "plays_at_links", rulebookRows: 0, fields: playsAtLinksFieldTypes,
    columns: { plays_at_links_id: "PlaysAtLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", plays_at_is_in: "PlaysAtIsIn", plays_at_holds: "PlaysAtHolds", plays_at_is_concluded: "PlaysAtIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", plays_at_is_stated_and_in: "PlaysAtIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["plays_at_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computePlaysAtLinks(row as PlaysAtLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "name", () => { tc.name = calcPlaysAtLinksName(tc as PlaysAtLinksRow); }) },
      { field: "plays_at_holds", deps: ["is_stated", "plays_at_is_in"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "plays_at_holds", () => { tc.plays_at_holds = calcPlaysAtLinksPlaysAtHolds(tc as PlaysAtLinksRow); }) },
      { field: "plays_at_is_stated_and_in", deps: ["is_stated", "plays_at_is_in"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_stated_and_in", () => { tc.plays_at_is_stated_and_in = calcPlaysAtLinksPlaysAtIsStatedAndIn(tc as PlaysAtLinksRow); }) },
      { field: "plays_at_is_concluded", deps: ["plays_at_holds", "is_stated"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "plays_at_is_concluded", () => { tc.plays_at_is_concluded = calcPlaysAtLinksPlaysAtIsConcluded(tc as PlaysAtLinksRow); }) },
      { field: "stated_count", deps: ["plays_at_is_stated_and_in"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "stated_count", () => { tc.stated_count = calcPlaysAtLinksStatedCount(tc as PlaysAtLinksRow); }) },
      { field: "conclusion_count", deps: ["plays_at_is_concluded"], run: (tc: any) => calcGuard(tc, playsAtLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcPlaysAtLinksConclusionCount(tc as PlaysAtLinksRow); }) },],
    lookups: [
      { field: "plays_at_is_in", target: "reasoning", ret: "plays_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "TeachesLinks", file: "teaches_links", rulebookRows: 0, fields: teachesLinksFieldTypes,
    columns: { teaches_links_id: "TeachesLinksId", name: "Name", subject: "Subject", object: "Object", is_stated: "IsStated", reasoning: "Reasoning", teaches_is_in: "TeachesIsIn", teaches_holds: "TeachesHolds", teaches_is_concluded: "TeachesIsConcluded", subject_label: "SubjectLabel", object_label: "ObjectLabel", teaches_is_stated_and_in: "TeachesIsStatedAndIn", conclusion_count: "ConclusionCount", stated_count: "StatedCount" },
    stored: ["teaches_links_id", "subject", "object", "is_stated", "reasoning"],
    compute: (row: any) => computeTeachesLinks(row as TeachesLinksRow),
    calcs: [
      { field: "name", deps: ["subject_label", "object_label"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "name", () => { tc.name = calcTeachesLinksName(tc as TeachesLinksRow); }) },
      { field: "teaches_holds", deps: ["is_stated", "teaches_is_in"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "teaches_holds", () => { tc.teaches_holds = calcTeachesLinksTeachesHolds(tc as TeachesLinksRow); }) },
      { field: "teaches_is_stated_and_in", deps: ["is_stated", "teaches_is_in"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "teaches_is_stated_and_in", () => { tc.teaches_is_stated_and_in = calcTeachesLinksTeachesIsStatedAndIn(tc as TeachesLinksRow); }) },
      { field: "teaches_is_concluded", deps: ["teaches_holds", "is_stated"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "teaches_is_concluded", () => { tc.teaches_is_concluded = calcTeachesLinksTeachesIsConcluded(tc as TeachesLinksRow); }) },
      { field: "stated_count", deps: ["teaches_is_stated_and_in"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "stated_count", () => { tc.stated_count = calcTeachesLinksStatedCount(tc as TeachesLinksRow); }) },
      { field: "conclusion_count", deps: ["teaches_is_concluded"], run: (tc: any) => calcGuard(tc, teachesLinksFieldTypes, "conclusion_count", () => { tc.conclusion_count = calcTeachesLinksConclusionCount(tc as TeachesLinksRow); }) },],
    lookups: [
      { field: "teaches_is_in", target: "reasoning", ret: "teaches_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subject_label", target: "individuals", ret: "name", key: "subject", match: "individual_id" },
      { field: "object_label", target: "individuals", ret: "name", key: "object", match: "individual_id" },],
    aggregations: [] },
  { name: "ERBTables", file: "erb_tables", rulebookRows: 23, fields: eRBTablesFieldTypes,
    columns: { erb_table_id: "ERBTableId", table_name: "TableName", ontology_role: "OntologyRole", ontology_label: "OntologyLabel", rdfs_label: "RdfsLabel", subject_field: "SubjectField", object_field: "ObjectField", value_field: "ValueField", stated_field: "StatedField", inverse_label: "InverseLabel", inverse_rdfs_label: "InverseRdfsLabel", inverse_stated_field: "InverseStatedField", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", is_functional: "IsFunctional", is_irreflexive: "IsIrreflexive", is_asymmetric: "IsAsymmetric", sub_property_of: "SubPropertyOf", disjoint_with: "DisjointWith", chain_of: "ChainOf", chain_from: "ChainFrom", domain_class: "DomainClass", range_class: "RangeClass" },
    stored: ["erb_table_id", "table_name", "ontology_role", "ontology_label", "rdfs_label", "subject_field", "object_field", "value_field", "stated_field", "inverse_label", "inverse_rdfs_label", "inverse_stated_field", "is_symmetric", "is_transitive", "is_functional", "is_irreflexive", "is_asymmetric", "sub_property_of", "disjoint_with", "chain_of", "chain_from", "domain_class", "range_class"],
    compute: (row: any) => computeERBTables(row as ERBTablesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBFields", file: "erb_fields", rulebookRows: 339, fields: eRBFieldsFieldTypes,
    columns: { erb_field_id: "ERBFieldId", erb_table: "ERBTable", field_name: "FieldName", ontology_role: "OntologyRole", ontology_label: "OntologyLabel", type_of: "TypeOf", rdfs_label: "RdfsLabel", disjoint_classes: "DisjointClasses", rows_are_distinct: "RowsAreDistinct", is_functional: "IsFunctional", is_symmetric: "IsSymmetric", is_transitive: "IsTransitive", is_irreflexive: "IsIrreflexive", is_asymmetric: "IsAsymmetric", sub_property_of: "SubPropertyOf", disjoint_with: "DisjointWith", domain_class: "DomainClass", range_class: "RangeClass", intersection_of: "IntersectionOf", on_property: "OnProperty", on_inverse: "OnInverse", has_value: "HasValue", some_values_from: "SomeValuesFrom", min_count: "MinCount", on_class: "OnClass" },
    stored: ["erb_field_id", "erb_table", "field_name", "ontology_role", "ontology_label", "type_of", "rdfs_label", "disjoint_classes", "rows_are_distinct", "is_functional", "is_symmetric", "is_transitive", "is_irreflexive", "is_asymmetric", "sub_property_of", "disjoint_with", "domain_class", "range_class", "intersection_of", "on_property", "on_inverse", "has_value", "some_values_from", "min_count", "on_class"],
    compute: (row: any) => computeERBFields(row as ERBFieldsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBOntologyAxioms", file: "erb_ontology_axioms", rulebookRows: 2, fields: eRBOntologyAxiomsFieldTypes,
    columns: { erb_ontology_axiom_id: "ERBOntologyAxiomId", subject: "Subject", predicate: "Predicate", object: "Object", object_is_literal: "ObjectIsLiteral", datatype: "Datatype", turtle: "Turtle" },
    stored: ["erb_ontology_axiom_id", "subject", "predicate", "object", "object_is_literal", "datatype", "turtle"],
    compute: (row: any) => computeERBOntologyAxioms(row as ERBOntologyAxiomsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Vocabularies", file: "vocabularies", rulebookRows: 3, fields: vocabulariesFieldTypes,
    columns: { vocabulary_id: "VocabularyId", label: "Label", namespace: "Namespace" },
    stored: ["vocabulary_id", "label", "namespace"],
    compute: (row: any) => computeVocabularies(row as VocabulariesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "VocabularyLinks", file: "vocabulary_links", rulebookRows: 9, fields: vocabularyLinksFieldTypes,
    columns: { vocabulary_link_id: "VocabularyLinkId", thing: "Thing", property: "Property", relation: "Relation", vocabulary: "Vocabulary", local_name: "LocalName", outside_label: "OutsideLabel" },
    stored: ["vocabulary_link_id", "thing", "property", "relation", "vocabulary", "local_name", "outside_label"],
    compute: (row: any) => computeVocabularyLinks(row as VocabularyLinksRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "Reasoning", file: "reasoning", rulebookRows: 1, fields: reasoningFieldTypes,
    columns: { reasoning_id: "ReasoningId", inverse_is_on: "InverseIsOn", symmetric_is_on: "SymmetricIsOn", subproperty_is_on: "SubpropertyIsOn", chain_is_on: "ChainIsOn", transitive_is_on: "TransitiveIsOn", domain_range_is_on: "DomainRangeIsOn", subclass_is_on: "SubclassIsOn", disjoint_is_on: "DisjointIsOn", attends_is_in: "AttendsIsIn", has_home_is_in: "HasHomeIsIn", is_ancestor_of_is_in: "IsAncestorOfIsIn", is_child_of_is_in: "IsChildOfIsIn", is_classmate_of_is_in: "IsClassmateOfIsIn", is_friend_of_is_in: "IsFriendOfIsIn", is_grandparent_of_is_in: "IsGrandparentOfIsIn", is_parent_of_is_in: "IsParentOfIsIn", is_sibling_of_is_in: "IsSiblingOfIsIn", is_spouse_of_is_in: "IsSpouseOfIsIn", keeps_house_at_is_in: "KeepsHouseAtIsIn", lives_at_is_in: "LivesAtIsIn", parent_home_is_in: "ParentHomeIsIn", plays_at_is_in: "PlaysAtIsIn", spouse_home_is_in: "SpouseHomeIsIn", teaches_is_in: "TeachesIsIn", teaches_at_is_in: "TeachesAtIsIn", bandstand_class_is_in: "BandstandClassIsIn", big_school_class_is_in: "BigSchoolClassIsIn", big_school_student_class_is_in: "BigSchoolStudentClassIsIn", building_class_is_in: "BuildingClassIsIn", child_at_home_class_is_in: "ChildAtHomeClassIsIn", empty_building_class_is_in: "EmptyBuildingClassIsIn", has_no_home_stated_class_is_in: "HasNoHomeStatedClassIsIn", house_class_is_in: "HouseClassIsIn", juggles_class_is_in: "JugglesClassIsIn", not_a_parent_class_is_in: "NotAParentClassIsIn", person_class_is_in: "PersonClassIsIn", school_class_is_in: "SchoolClassIsIn", student_class_is_in: "StudentClassIsIn", teacher_class_is_in: "TeacherClassIsIn", clock_instant: "ClockInstant", clock_set_at: "ClockSetAt", clock_is_running: "ClockIsRunning", clock_speed: "ClockSpeed", world_now: "WorldNow", big_school_min_size: "BigSchoolMinSize", attends_links_conclusion_count: "AttendsLinksConclusionCount", attends_links_stated_count: "AttendsLinksStatedCount", has_home_links_conclusion_count: "HasHomeLinksConclusionCount", has_home_links_stated_count: "HasHomeLinksStatedCount", individuals_conclusion_count: "IndividualsConclusionCount", individuals_contradiction_count: "IndividualsContradictionCount", individuals_stated_count: "IndividualsStatedCount", is_ancestor_of_links_conclusion_count: "IsAncestorOfLinksConclusionCount", is_ancestor_of_links_stated_count: "IsAncestorOfLinksStatedCount", is_classmate_of_links_conclusion_count: "IsClassmateOfLinksConclusionCount", is_classmate_of_links_stated_count: "IsClassmateOfLinksStatedCount", is_friend_of_links_conclusion_count: "IsFriendOfLinksConclusionCount", is_friend_of_links_stated_count: "IsFriendOfLinksStatedCount", is_grandparent_of_links_conclusion_count: "IsGrandparentOfLinksConclusionCount", is_grandparent_of_links_stated_count: "IsGrandparentOfLinksStatedCount", is_parent_of_links_conclusion_count: "IsParentOfLinksConclusionCount", is_parent_of_links_contradiction_count: "IsParentOfLinksContradictionCount", is_parent_of_links_stated_count: "IsParentOfLinksStatedCount", is_sibling_of_links_conclusion_count: "IsSiblingOfLinksConclusionCount", is_sibling_of_links_stated_count: "IsSiblingOfLinksStatedCount", is_spouse_of_links_conclusion_count: "IsSpouseOfLinksConclusionCount", is_spouse_of_links_stated_count: "IsSpouseOfLinksStatedCount", keeps_house_at_links_conclusion_count: "KeepsHouseAtLinksConclusionCount", keeps_house_at_links_stated_count: "KeepsHouseAtLinksStatedCount", lives_at_links_conclusion_count: "LivesAtLinksConclusionCount", lives_at_links_stated_count: "LivesAtLinksStatedCount", parent_home_links_conclusion_count: "ParentHomeLinksConclusionCount", parent_home_links_stated_count: "ParentHomeLinksStatedCount", plays_at_links_conclusion_count: "PlaysAtLinksConclusionCount", plays_at_links_stated_count: "PlaysAtLinksStatedCount", spouse_home_links_conclusion_count: "SpouseHomeLinksConclusionCount", spouse_home_links_stated_count: "SpouseHomeLinksStatedCount", teaches_at_links_conclusion_count: "TeachesAtLinksConclusionCount", teaches_at_links_stated_count: "TeachesAtLinksStatedCount", teaches_links_conclusion_count: "TeachesLinksConclusionCount", teaches_links_stated_count: "TeachesLinksStatedCount", bandstand_member_count: "BandstandMemberCount", big_school_member_count: "BigSchoolMemberCount", big_school_student_member_count: "BigSchoolStudentMemberCount", building_member_count: "BuildingMemberCount", child_at_home_member_count: "ChildAtHomeMemberCount", empty_building_member_count: "EmptyBuildingMemberCount", has_no_home_stated_member_count: "HasNoHomeStatedMemberCount", house_member_count: "HouseMemberCount", juggles_member_count: "JugglesMemberCount", not_a_parent_member_count: "NotAParentMemberCount", person_member_count: "PersonMemberCount", school_member_count: "SchoolMemberCount", student_member_count: "StudentMemberCount", teacher_member_count: "TeacherMemberCount", count_of_stated_facts: "CountOfStatedFacts", count_of_conclusions: "CountOfConclusions", count_of_contradictions: "CountOfContradictions", count_of_violations: "CountOfViolations", is_consistent: "IsConsistent", count_of_unsatisfiable_classes: "CountOfUnsatisfiableClasses" },
    stored: ["reasoning_id", "inverse_is_on", "symmetric_is_on", "subproperty_is_on", "chain_is_on", "transitive_is_on", "domain_range_is_on", "subclass_is_on", "disjoint_is_on", "attends_is_in", "has_home_is_in", "is_ancestor_of_is_in", "is_child_of_is_in", "is_classmate_of_is_in", "is_friend_of_is_in", "is_grandparent_of_is_in", "is_parent_of_is_in", "is_sibling_of_is_in", "is_spouse_of_is_in", "keeps_house_at_is_in", "lives_at_is_in", "parent_home_is_in", "plays_at_is_in", "spouse_home_is_in", "teaches_is_in", "teaches_at_is_in", "bandstand_class_is_in", "big_school_class_is_in", "big_school_student_class_is_in", "building_class_is_in", "child_at_home_class_is_in", "empty_building_class_is_in", "has_no_home_stated_class_is_in", "house_class_is_in", "juggles_class_is_in", "not_a_parent_class_is_in", "person_class_is_in", "school_class_is_in", "student_class_is_in", "teacher_class_is_in", "clock_instant", "clock_set_at", "clock_is_running", "clock_speed", "big_school_min_size"],
    compute: (row: any) => computeReasoning(row as ReasoningRow),
    calcs: [
      { field: "world_now", deps: ["clock_instant", "clock_is_running", "clock_set_at", "clock_speed"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "world_now", () => { tc.world_now = calcReasoningWorldNow(tc as ReasoningRow); }) },
      { field: "count_of_stated_facts", deps: ["attends_links_stated_count", "has_home_links_stated_count", "individuals_stated_count", "is_ancestor_of_links_stated_count", "is_classmate_of_links_stated_count", "is_friend_of_links_stated_count", "is_grandparent_of_links_stated_count", "is_parent_of_links_stated_count", "is_sibling_of_links_stated_count", "is_spouse_of_links_stated_count", "keeps_house_at_links_stated_count", "lives_at_links_stated_count", "parent_home_links_stated_count", "plays_at_links_stated_count", "spouse_home_links_stated_count", "teaches_at_links_stated_count", "teaches_links_stated_count"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_stated_facts", () => { tc.count_of_stated_facts = calcReasoningCountOfStatedFacts(tc as ReasoningRow); }) },
      { field: "count_of_conclusions", deps: ["attends_links_conclusion_count", "has_home_links_conclusion_count", "individuals_conclusion_count", "is_ancestor_of_links_conclusion_count", "is_classmate_of_links_conclusion_count", "is_friend_of_links_conclusion_count", "is_grandparent_of_links_conclusion_count", "is_parent_of_links_conclusion_count", "is_sibling_of_links_conclusion_count", "is_spouse_of_links_conclusion_count", "keeps_house_at_links_conclusion_count", "lives_at_links_conclusion_count", "parent_home_links_conclusion_count", "plays_at_links_conclusion_count", "spouse_home_links_conclusion_count", "teaches_at_links_conclusion_count", "teaches_links_conclusion_count"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_conclusions", () => { tc.count_of_conclusions = calcReasoningCountOfConclusions(tc as ReasoningRow); }) },
      { field: "count_of_contradictions", deps: ["individuals_contradiction_count", "is_parent_of_links_contradiction_count"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_contradictions", () => { tc.count_of_contradictions = calcReasoningCountOfContradictions(tc as ReasoningRow); }) },
      { field: "count_of_violations", deps: [], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_violations", () => { tc.count_of_violations = calcReasoningCountOfViolations(tc as ReasoningRow); }) },
      { field: "count_of_unsatisfiable_classes", deps: [], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "count_of_unsatisfiable_classes", () => { tc.count_of_unsatisfiable_classes = calcReasoningCountOfUnsatisfiableClasses(tc as ReasoningRow); }) },
      { field: "is_consistent", deps: ["count_of_contradictions", "count_of_violations"], run: (tc: any) => calcGuard(tc, reasoningFieldTypes, "is_consistent", () => { tc.is_consistent = calcReasoningIsConsistent(tc as ReasoningRow); }) },],
    lookups: [],
    aggregations: [
      { field: "attends_links_conclusion_count", op: "SUM", table: "attends_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "attends_links_stated_count", op: "SUM", table: "attends_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "has_home_links_conclusion_count", op: "SUM", table: "has_home_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "has_home_links_stated_count", op: "SUM", table: "has_home_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "individuals_conclusion_count", op: "SUM", table: "individuals", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "individuals_contradiction_count", op: "SUM", table: "individuals", target: "contradiction_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "individuals_stated_count", op: "SUM", table: "individuals", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_ancestor_of_links_conclusion_count", op: "SUM", table: "is_ancestor_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_ancestor_of_links_stated_count", op: "SUM", table: "is_ancestor_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_classmate_of_links_conclusion_count", op: "SUM", table: "is_classmate_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_classmate_of_links_stated_count", op: "SUM", table: "is_classmate_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_friend_of_links_conclusion_count", op: "SUM", table: "is_friend_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_friend_of_links_stated_count", op: "SUM", table: "is_friend_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_grandparent_of_links_conclusion_count", op: "SUM", table: "is_grandparent_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_grandparent_of_links_stated_count", op: "SUM", table: "is_grandparent_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_parent_of_links_conclusion_count", op: "SUM", table: "is_parent_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_parent_of_links_contradiction_count", op: "SUM", table: "is_parent_of_links", target: "contradiction_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_parent_of_links_stated_count", op: "SUM", table: "is_parent_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_sibling_of_links_conclusion_count", op: "SUM", table: "is_sibling_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_sibling_of_links_stated_count", op: "SUM", table: "is_sibling_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_spouse_of_links_conclusion_count", op: "SUM", table: "is_spouse_of_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "is_spouse_of_links_stated_count", op: "SUM", table: "is_spouse_of_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "keeps_house_at_links_conclusion_count", op: "SUM", table: "keeps_house_at_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "keeps_house_at_links_stated_count", op: "SUM", table: "keeps_house_at_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "lives_at_links_conclusion_count", op: "SUM", table: "lives_at_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "lives_at_links_stated_count", op: "SUM", table: "lives_at_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "parent_home_links_conclusion_count", op: "SUM", table: "parent_home_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "parent_home_links_stated_count", op: "SUM", table: "parent_home_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "plays_at_links_conclusion_count", op: "SUM", table: "plays_at_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "plays_at_links_stated_count", op: "SUM", table: "plays_at_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "spouse_home_links_conclusion_count", op: "SUM", table: "spouse_home_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "spouse_home_links_stated_count", op: "SUM", table: "spouse_home_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "teaches_at_links_conclusion_count", op: "SUM", table: "teaches_at_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "teaches_at_links_stated_count", op: "SUM", table: "teaches_at_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "teaches_links_conclusion_count", op: "SUM", table: "teaches_links", target: "conclusion_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "teaches_links_stated_count", op: "SUM", table: "teaches_links", target: "stated_count", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }] },
      { field: "bandstand_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_bandstand", kind: "literal", literal: vB(true) }] },
      { field: "big_school_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_big_school", kind: "literal", literal: vB(true) }] },
      { field: "big_school_student_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_big_school_student", kind: "literal", literal: vB(true) }] },
      { field: "building_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_building", kind: "literal", literal: vB(true) }] },
      { field: "child_at_home_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_child_at_home", kind: "literal", literal: vB(true) }] },
      { field: "empty_building_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_empty_building", kind: "literal", literal: vB(true) }] },
      { field: "has_no_home_stated_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_has_no_home_stated", kind: "literal", literal: vB(true) }] },
      { field: "house_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_house", kind: "literal", literal: vB(true) }] },
      { field: "juggles_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_juggles", kind: "literal", literal: vB(true) }] },
      { field: "not_a_parent_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_not_a_parent", kind: "literal", literal: vB(true) }] },
      { field: "person_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_person", kind: "literal", literal: vB(true) }] },
      { field: "school_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_school", kind: "literal", literal: vB(true) }] },
      { field: "student_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_student", kind: "literal", literal: vB(true) }] },
      { field: "teacher_member_count", op: "COUNTIFS", table: "individuals", criteria: [{ range: "reasoning", kind: "field", field: "reasoning_id" }, { range: "is_teacher", kind: "literal", literal: vB(true) }] },] },
  { name: "IsGrandparentOfPaths", file: "is_grandparent_of_paths", rulebookRows: 1, fields: isGrandparentOfPathsFieldTypes,
    columns: { is_grandparent_of_paths_id: "IsGrandparentOfPathsId", name: "Name", upper: "Upper", lower: "Lower", path_start: "PathStart", middle: "Middle", lower_start: "LowerStart", path_end: "PathEnd", upper_holds: "UpperHolds", lower_holds: "LowerHolds", reasoning: "Reasoning", meets: "Meets", chain_is_on: "ChainIsOn", holds: "Holds", is_grandparent_of_is_in: "IsGrandparentOfIsIn", is_grandparent_of_holds: "IsGrandparentOfHolds", path_start_label: "PathStartLabel", middle_label: "MiddleLabel", path_end_label: "PathEndLabel" },
    stored: ["is_grandparent_of_paths_id", "upper", "lower", "reasoning"],
    compute: (row: any) => computeIsGrandparentOfPaths(row as IsGrandparentOfPathsRow),
    calcs: [
      { field: "name", deps: ["path_start_label", "path_end_label", "middle_label"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "name", () => { tc.name = calcIsGrandparentOfPathsName(tc as IsGrandparentOfPathsRow); }) },
      { field: "meets", deps: ["middle", "lower_start", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "meets", () => { tc.meets = calcIsGrandparentOfPathsMeets(tc as IsGrandparentOfPathsRow); }) },
      { field: "holds", deps: ["meets", "chain_is_on", "upper_holds", "lower_holds"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "holds", () => { tc.holds = calcIsGrandparentOfPathsHolds(tc as IsGrandparentOfPathsRow); }) },
      { field: "is_grandparent_of_holds", deps: ["holds", "is_grandparent_of_is_in"], run: (tc: any) => calcGuard(tc, isGrandparentOfPathsFieldTypes, "is_grandparent_of_holds", () => { tc.is_grandparent_of_holds = calcIsGrandparentOfPathsIsGrandparentOfHolds(tc as IsGrandparentOfPathsRow); }) },],
    lookups: [
      { field: "path_start", target: "is_parent_of_links", ret: "subject", key: "upper", match: "is_parent_of_links_id" },
      { field: "middle", target: "is_parent_of_links", ret: "object", key: "upper", match: "is_parent_of_links_id" },
      { field: "lower_start", target: "is_parent_of_links", ret: "subject", key: "lower", match: "is_parent_of_links_id" },
      { field: "path_end", target: "is_parent_of_links", ret: "object", key: "lower", match: "is_parent_of_links_id" },
      { field: "upper_holds", target: "is_parent_of_links", ret: "is_parent_of_holds", key: "upper", match: "is_parent_of_links_id" },
      { field: "lower_holds", target: "is_parent_of_links", ret: "is_parent_of_holds", key: "lower", match: "is_parent_of_links_id" },
      { field: "chain_is_on", target: "reasoning", ret: "chain_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "is_grandparent_of_is_in", target: "reasoning", ret: "is_grandparent_of_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "path_start_label", target: "is_parent_of_links", ret: "subject_label", key: "upper", match: "is_parent_of_links_id" },
      { field: "middle_label", target: "is_parent_of_links", ret: "object_label", key: "upper", match: "is_parent_of_links_id" },
      { field: "path_end_label", target: "is_parent_of_links", ret: "object_label", key: "lower", match: "is_parent_of_links_id" },],
    aggregations: [] },
  { name: "SpouseHomePaths", file: "spouse_home_paths", rulebookRows: 2, fields: spouseHomePathsFieldTypes,
    columns: { spouse_home_paths_id: "SpouseHomePathsId", name: "Name", upper: "Upper", lower: "Lower", path_start: "PathStart", middle: "Middle", lower_start: "LowerStart", path_end: "PathEnd", upper_holds: "UpperHolds", lower_holds: "LowerHolds", reasoning: "Reasoning", meets: "Meets", chain_is_on: "ChainIsOn", start_is_has_no_home_stated: "StartIsHasNoHomeStated", holds: "Holds", spouse_home_is_in: "SpouseHomeIsIn", spouse_home_holds: "SpouseHomeHolds", keeps_house_at_is_in: "KeepsHouseAtIsIn", subproperty_is_on: "SubpropertyIsOn", keeps_house_at_holds: "KeepsHouseAtHolds", lives_at_is_in: "LivesAtIsIn", lives_at_holds: "LivesAtHolds", path_start_label: "PathStartLabel", middle_label: "MiddleLabel", path_end_label: "PathEndLabel" },
    stored: ["spouse_home_paths_id", "upper", "lower", "reasoning"],
    compute: (row: any) => computeSpouseHomePaths(row as SpouseHomePathsRow),
    calcs: [
      { field: "name", deps: ["path_start_label", "path_end_label", "middle_label"], run: (tc: any) => calcGuard(tc, spouseHomePathsFieldTypes, "name", () => { tc.name = calcSpouseHomePathsName(tc as SpouseHomePathsRow); }) },
      { field: "meets", deps: ["middle", "lower_start", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, spouseHomePathsFieldTypes, "meets", () => { tc.meets = calcSpouseHomePathsMeets(tc as SpouseHomePathsRow); }) },
      { field: "holds", deps: ["meets", "chain_is_on", "upper_holds", "lower_holds", "start_is_has_no_home_stated"], run: (tc: any) => calcGuard(tc, spouseHomePathsFieldTypes, "holds", () => { tc.holds = calcSpouseHomePathsHolds(tc as SpouseHomePathsRow); }) },
      { field: "spouse_home_holds", deps: ["holds", "spouse_home_is_in"], run: (tc: any) => calcGuard(tc, spouseHomePathsFieldTypes, "spouse_home_holds", () => { tc.spouse_home_holds = calcSpouseHomePathsSpouseHomeHolds(tc as SpouseHomePathsRow); }) },
      { field: "keeps_house_at_holds", deps: ["holds", "keeps_house_at_is_in", "spouse_home_is_in", "subproperty_is_on", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, spouseHomePathsFieldTypes, "keeps_house_at_holds", () => { tc.keeps_house_at_holds = calcSpouseHomePathsKeepsHouseAtHolds(tc as SpouseHomePathsRow); }) },
      { field: "lives_at_holds", deps: ["holds", "keeps_house_at_is_in", "lives_at_is_in", "spouse_home_is_in", "subproperty_is_on", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, spouseHomePathsFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcSpouseHomePathsLivesAtHolds(tc as SpouseHomePathsRow); }) },],
    lookups: [
      { field: "path_start", target: "is_spouse_of_links", ret: "subject", key: "upper", match: "is_spouse_of_links_id" },
      { field: "middle", target: "is_spouse_of_links", ret: "object", key: "upper", match: "is_spouse_of_links_id" },
      { field: "lower_start", target: "has_home_links", ret: "subject", key: "lower", match: "has_home_links_id" },
      { field: "path_end", target: "has_home_links", ret: "object", key: "lower", match: "has_home_links_id" },
      { field: "upper_holds", target: "is_spouse_of_links", ret: "is_spouse_of_holds", key: "upper", match: "is_spouse_of_links_id" },
      { field: "lower_holds", target: "has_home_links", ret: "has_home_holds", key: "lower", match: "has_home_links_id" },
      { field: "chain_is_on", target: "reasoning", ret: "chain_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "start_is_has_no_home_stated", target: "individuals", ret: "is_has_no_home_stated", key: "path_start", match: "individual_id" },
      { field: "spouse_home_is_in", target: "reasoning", ret: "spouse_home_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "keeps_house_at_is_in", target: "reasoning", ret: "keeps_house_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "path_start_label", target: "is_spouse_of_links", ret: "subject_label", key: "upper", match: "is_spouse_of_links_id" },
      { field: "middle_label", target: "is_spouse_of_links", ret: "object_label", key: "upper", match: "is_spouse_of_links_id" },
      { field: "path_end_label", target: "has_home_links", ret: "object_label", key: "lower", match: "has_home_links_id" },],
    aggregations: [] },
  { name: "ParentHomePaths", file: "parent_home_paths", rulebookRows: 4, fields: parentHomePathsFieldTypes,
    columns: { parent_home_paths_id: "ParentHomePathsId", name: "Name", upper: "Upper", lower: "Lower", path_start: "PathStart", middle: "Middle", lower_start: "LowerStart", path_end: "PathEnd", upper_holds: "UpperHolds", lower_holds: "LowerHolds", reasoning: "Reasoning", meets: "Meets", chain_is_on: "ChainIsOn", start_is_child_at_home: "StartIsChildAtHome", holds: "Holds", parent_home_is_in: "ParentHomeIsIn", parent_home_holds: "ParentHomeHolds", lives_at_is_in: "LivesAtIsIn", subproperty_is_on: "SubpropertyIsOn", lives_at_holds: "LivesAtHolds", path_start_label: "PathStartLabel", middle_label: "MiddleLabel", path_end_label: "PathEndLabel" },
    stored: ["parent_home_paths_id", "upper", "lower", "reasoning"],
    compute: (row: any) => computeParentHomePaths(row as ParentHomePathsRow),
    calcs: [
      { field: "name", deps: ["path_start_label", "path_end_label", "middle_label"], run: (tc: any) => calcGuard(tc, parentHomePathsFieldTypes, "name", () => { tc.name = calcParentHomePathsName(tc as ParentHomePathsRow); }) },
      { field: "meets", deps: ["middle", "lower_start", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, parentHomePathsFieldTypes, "meets", () => { tc.meets = calcParentHomePathsMeets(tc as ParentHomePathsRow); }) },
      { field: "holds", deps: ["meets", "chain_is_on", "upper_holds", "lower_holds", "start_is_child_at_home"], run: (tc: any) => calcGuard(tc, parentHomePathsFieldTypes, "holds", () => { tc.holds = calcParentHomePathsHolds(tc as ParentHomePathsRow); }) },
      { field: "parent_home_holds", deps: ["holds", "parent_home_is_in"], run: (tc: any) => calcGuard(tc, parentHomePathsFieldTypes, "parent_home_holds", () => { tc.parent_home_holds = calcParentHomePathsParentHomeHolds(tc as ParentHomePathsRow); }) },
      { field: "lives_at_holds", deps: ["holds", "lives_at_is_in", "parent_home_is_in", "subproperty_is_on", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, parentHomePathsFieldTypes, "lives_at_holds", () => { tc.lives_at_holds = calcParentHomePathsLivesAtHolds(tc as ParentHomePathsRow); }) },],
    lookups: [
      { field: "path_start", target: "is_parent_of_links", ret: "object", key: "upper", match: "is_parent_of_links_id" },
      { field: "middle", target: "is_parent_of_links", ret: "subject", key: "upper", match: "is_parent_of_links_id" },
      { field: "lower_start", target: "keeps_house_at_links", ret: "subject", key: "lower", match: "keeps_house_at_links_id" },
      { field: "path_end", target: "keeps_house_at_links", ret: "object", key: "lower", match: "keeps_house_at_links_id" },
      { field: "upper_holds", target: "is_parent_of_links", ret: "is_child_of_holds_reversed", key: "upper", match: "is_parent_of_links_id" },
      { field: "lower_holds", target: "keeps_house_at_links", ret: "keeps_house_at_holds", key: "lower", match: "keeps_house_at_links_id" },
      { field: "chain_is_on", target: "reasoning", ret: "chain_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "start_is_child_at_home", target: "individuals", ret: "is_child_at_home", key: "path_start", match: "individual_id" },
      { field: "parent_home_is_in", target: "reasoning", ret: "parent_home_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "lives_at_is_in", target: "reasoning", ret: "lives_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "subproperty_is_on", target: "reasoning", ret: "subproperty_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "path_start_label", target: "is_parent_of_links", ret: "object_label", key: "upper", match: "is_parent_of_links_id" },
      { field: "middle_label", target: "is_parent_of_links", ret: "subject_label", key: "upper", match: "is_parent_of_links_id" },
      { field: "path_end_label", target: "keeps_house_at_links", ret: "object_label", key: "lower", match: "keeps_house_at_links_id" },],
    aggregations: [] },
  { name: "TeachesAtPaths", file: "teaches_at_paths", rulebookRows: 0, fields: teachesAtPathsFieldTypes,
    columns: { teaches_at_paths_id: "TeachesAtPathsId", name: "Name", upper: "Upper", lower: "Lower", path_start: "PathStart", middle: "Middle", lower_start: "LowerStart", path_end: "PathEnd", upper_holds: "UpperHolds", lower_holds: "LowerHolds", reasoning: "Reasoning", meets: "Meets", chain_is_on: "ChainIsOn", holds: "Holds", teaches_at_is_in: "TeachesAtIsIn", teaches_at_holds: "TeachesAtHolds", path_start_label: "PathStartLabel", middle_label: "MiddleLabel", path_end_label: "PathEndLabel" },
    stored: ["teaches_at_paths_id", "upper", "lower", "reasoning"],
    compute: (row: any) => computeTeachesAtPaths(row as TeachesAtPathsRow),
    calcs: [
      { field: "name", deps: ["path_start_label", "path_end_label", "middle_label"], run: (tc: any) => calcGuard(tc, teachesAtPathsFieldTypes, "name", () => { tc.name = calcTeachesAtPathsName(tc as TeachesAtPathsRow); }) },
      { field: "meets", deps: ["middle", "lower_start", "path_start", "path_end"], run: (tc: any) => calcGuard(tc, teachesAtPathsFieldTypes, "meets", () => { tc.meets = calcTeachesAtPathsMeets(tc as TeachesAtPathsRow); }) },
      { field: "holds", deps: ["meets", "chain_is_on", "upper_holds", "lower_holds"], run: (tc: any) => calcGuard(tc, teachesAtPathsFieldTypes, "holds", () => { tc.holds = calcTeachesAtPathsHolds(tc as TeachesAtPathsRow); }) },
      { field: "teaches_at_holds", deps: ["holds", "teaches_at_is_in"], run: (tc: any) => calcGuard(tc, teachesAtPathsFieldTypes, "teaches_at_holds", () => { tc.teaches_at_holds = calcTeachesAtPathsTeachesAtHolds(tc as TeachesAtPathsRow); }) },],
    lookups: [
      { field: "path_start", target: "teaches_links", ret: "subject", key: "upper", match: "teaches_links_id" },
      { field: "middle", target: "teaches_links", ret: "object", key: "upper", match: "teaches_links_id" },
      { field: "lower_start", target: "attends_links", ret: "subject", key: "lower", match: "attends_links_id" },
      { field: "path_end", target: "attends_links", ret: "object", key: "lower", match: "attends_links_id" },
      { field: "upper_holds", target: "teaches_links", ret: "teaches_holds", key: "upper", match: "teaches_links_id" },
      { field: "lower_holds", target: "attends_links", ret: "attends_holds", key: "lower", match: "attends_links_id" },
      { field: "chain_is_on", target: "reasoning", ret: "chain_is_on", key: "reasoning", match: "reasoning_id" },
      { field: "teaches_at_is_in", target: "reasoning", ret: "teaches_at_is_in", key: "reasoning", match: "reasoning_id" },
      { field: "path_start_label", target: "teaches_links", ret: "subject_label", key: "upper", match: "teaches_links_id" },
      { field: "middle_label", target: "teaches_links", ret: "object_label", key: "upper", match: "teaches_links_id" },
      { field: "path_end_label", target: "attends_links", ret: "object_label", key: "lower", match: "attends_links_id" },],
    aggregations: [] },
  { name: "ERBFactSources", file: "erb_fact_sources", rulebookRows: 31, fields: eRBFactSourcesFieldTypes,
    columns: { erb_fact_source_id: "ERBFactSourceId", kind: "Kind", term: "Term", words: "Words", table_name: "TableName", subject_field: "SubjectField", object_field: "ObjectField", holds_field: "HoldsField", stated_field: "StatedField", concluded_field: "ConcludedField", rules: "Rules" },
    stored: ["erb_fact_source_id", "kind", "term", "words", "table_name", "subject_field", "object_field", "holds_field", "stated_field", "concluded_field", "rules"],
    compute: (row: any) => computeERBFactSources(row as ERBFactSourcesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBCheckSources", file: "erb_check_sources", rulebookRows: 2, fields: eRBCheckSourcesFieldTypes,
    columns: { erb_check_source_id: "ERBCheckSourceId", kind: "Kind", terms: "Terms", table_name: "TableName", subject_field: "SubjectField", object_field: "ObjectField", flag_field: "FlagField" },
    stored: ["erb_check_source_id", "kind", "terms", "table_name", "subject_field", "object_field", "flag_field"],
    compute: (row: any) => computeERBCheckSources(row as ERBCheckSourcesRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBClassChecks", file: "erb_class_checks", rulebookRows: 0, fields: eRBClassChecksFieldTypes,
    columns: { erb_class_check_id: "ERBClassCheckId", kind: "Kind", class: "Class", terms: "Terms", table_name: "TableName", flag_field: "FlagField" },
    stored: ["erb_class_check_id", "kind", "class", "terms", "table_name", "flag_field"],
    compute: (row: any) => computeERBClassChecks(row as ERBClassChecksRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ERBReasoningGaps", file: "erb_reasoning_gaps", rulebookRows: 0, fields: eRBReasoningGapsFieldTypes,
    columns: { erb_reasoning_gap_id: "ERBReasoningGapId", axiom: "Axiom", why: "Why" },
    stored: ["erb_reasoning_gap_id", "axiom", "why"],
    compute: (row: any) => computeERBReasoningGaps(row as ERBReasoningGapsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
  { name: "ClassDefinitions", file: "class_definitions", rulebookRows: 7, fields: classDefinitionsFieldTypes,
    columns: { class_definition_id: "ClassDefinitionId", label: "Label", intersection_of: "IntersectionOf", on_property: "OnProperty", on_inverse: "OnInverse", has_value: "HasValue", some_values_from: "SomeValuesFrom", min_count: "MinCount", min_count_from: "MinCountFrom", on_class: "OnClass", max_count: "MaxCount", is_closed_world: "IsClosedWorld", compare_value: "CompareValue", compare_op: "CompareOp", compare_to_value: "CompareToValue", not_in: "NotIn", union_of: "UnionOf", all_values_from: "AllValuesFrom" },
    stored: ["class_definition_id", "label", "intersection_of", "on_property", "on_inverse", "has_value", "some_values_from", "min_count", "min_count_from", "on_class", "max_count", "is_closed_world", "compare_value", "compare_op", "compare_to_value", "not_in", "union_of", "all_values_from"],
    compute: (row: any) => computeClassDefinitions(row as ClassDefinitionsRow),
    calcs: [],
    lookups: [],
    aggregations: [] },
];

/** Materializes each vw_<entity>_closure view aggregations read. */
export const erbClosures: ClosureSpec[] = [
  { view: "vw_is_ancestor_of_links_closure_where_holds_directly", source: "is_ancestor_of_links", from: "subject", to: "object", filter: "holds_directly" },
];

/**
 * Computes every field of every table from the stored (raw and relationship)
 * values given, keyed by the rulebook's own table and field names, and returns
 * every table the same way. Call it again whenever a row changes: a change of
 * data is a new call, never a new SDK. The conformance runner (main.ts) runs
 * the same computation over files. Throws ErbError naming what it cannot do.
 */
export function evaluate(rows: Record<string, Array<Record<string, unknown>>>): Record<string, Array<Record<string, unknown>>> {
  return erbEvaluate(erbTables, erbClosures, calculatedFieldCount, rows);
}
