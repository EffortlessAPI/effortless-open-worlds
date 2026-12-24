#!/usr/bin/env python3
"""Schema-level reasoning about datatype restrictions, no instance data, against HermiT.

    python3 schema-datatype/run.py       build the rulebook, compile it, ask HermiT, compare

Classes carry restrictions on integer data properties: "age some integer[>= 18]",
"grade only integer[0 .. 60]". A data property may be functional (one value at most).
Reasoning is by cases, as in schema-alc: one row per combination of classes a thing could
belong to (a "type"; 2^9 = 512 rows). For each type and data property, formulas collect the
restrictions that apply and intersect their ranges with MAXIFS and MINIFS:

  - a functional property has one value, so every applicable range (some and only) must
    share a value: the largest lower bound is at most the smallest upper bound;
  - any other property may have a separate value for each "some", so each "some" range
    meets the intersection of the "only" ranges.

A type that fails either is struck out. A class is a subclass of another when no surviving
type is in the first and outside the second. This script writes the candidate rows and wires
each to the rows it reads. It decides nothing: which types survive is computed by
compile-rulebook.
"""

from __future__ import annotations

import datetime
import itertools
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

# xsd:integer, unbounded, is modelled as the range [-BIG, BIG]. run() refuses an axiom with
# a bound anywhere near it, so no answer depends on this stand-in.
BIG = 1_000_000_000
MAX_BOUND_USED = 1_000_000


def build(axioms):
    classes = axioms["classes"]
    props = axioms["dataProperties"]
    types = []
    for bits in itertools.product([False, True], repeat=len(classes)):
        members = [c for c, bit in zip(classes, bits) if bit]
        types.append({"id": "t" + "".join("1" if b else "0" for b in bits),
                      "label": "{" + ", ".join(members) + "}", "members": set(members)})

    clauses = [{"id": f"c{i + 1}", **c} for i, c in enumerate(axioms["clauses"])]
    literals = [{"id": f"{c['id']}|{cls}", "clause": c["id"], "class": cls, "positive": pos}
                for c in clauses for cls, pos in c["anyOf"]]

    constraints = []
    for i, a in enumerate(axioms["some"]):
        constraints.append({"id": f"s{i + 1}", "says": a["says"], "subject": a["subject"], "property": a["property"],
                            "lo": a["lo"], "hi": a["hi"], "universal": False, "all": False})
    for i, a in enumerate(axioms["only"]):
        constraints.append({"id": f"o{i + 1}", "says": a["says"], "subject": a["subject"], "property": a["property"],
                            "lo": a["lo"], "hi": a["hi"], "universal": True, "all": False})
    for p in props:  # the datatype's own range: every value of the property is an integer
        constraints.append({"id": f"d|{p['name']}", "says": f"{p['name']} only xsd:integer", "subject": [classes[0], True],
                            "property": p["name"], "lo": None, "hi": None, "universal": True, "all": True})
    for c in constraints:
        for key in ("lo", "hi"):
            if c[key] is not None and abs(c[key]) >= MAX_BOUND_USED:
                raise SystemExit(f"{c['says']}: a bound near the stand-in for unbounded integers ({BIG})")

    def name_field(key):
        return erb.calc("Name", "string", f"={{{{{key}}}}}", nullable=False)

    t = {}
    t["Classes"] = erb.table("The named classes.", [erb.raw("ClassId"), name_field("ClassId")], [{"ClassId": c} for c in classes])
    t["DataProperties"] = erb.table(
        "The data properties (their values are integers).",
        [erb.raw("DataPropertyId"), name_field("DataPropertyId"),
         erb.raw("IsFunctional", "boolean", description="A thing has at most one value of a functional property.")],
        [{"DataPropertyId": p["name"], "IsFunctional": p["functional"]} for p in props])

    t["Clauses"] = erb.table(
        "Axioms without data, each as a list of alternatives: everything satisfies at least one literal of every clause.",
        [erb.raw("ClauseId"), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says")],
        [{"ClauseId": c["id"], "Says": c["says"]} for c in clauses])
    t["ClauseLiterals"] = erb.table(
        "One alternative of a clause: being in the class (IsPositive) or being outside it.",
        [erb.raw("ClauseLiteralId"), name_field("ClauseLiteralId"), erb.rel("Clause", "Clauses"),
         erb.rel("Class", "Classes"), erb.raw("IsPositive", "boolean")],
        [{"ClauseLiteralId": l["id"], "Clause": l["clause"], "Class": l["class"], "IsPositive": l["positive"]} for l in literals])

    t["DataConstraints"] = erb.table(
        "Axioms about a data property: everything matching Subject has SOME value in the range (IsUniversal false), "
        "or ONLY values in the range (IsUniversal true). The last rows state that every value is an integer, for everything.",
        [erb.raw("DataConstraintId"), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says"),
         erb.rel("SubjectClass", "Classes"), erb.raw("SubjectIsPositive", "boolean"), erb.raw("AppliesToAll", "boolean"),
         erb.rel("Property", "DataProperties"), erb.raw("Lo", "integer"), erb.raw("Hi", "integer"), erb.raw("IsUniversal", "boolean")],
        [{"DataConstraintId": c["id"], "Says": c["says"], "SubjectClass": c["subject"][0], "SubjectIsPositive": c["subject"][1],
          "AppliesToAll": c["all"], "Property": c["property"],
          "Lo": -BIG if c["lo"] is None else c["lo"], "Hi": BIG if c["hi"] is None else c["hi"], "IsUniversal": c["universal"]}
         for c in constraints])

    t["Types"] = erb.table(
        "One row per combination of classes a thing could belong to.",
        [erb.raw("TypeId"), erb.calc("Name", "string", "={{Label}}", nullable=False), erb.raw("Label"),
         erb.agg("CountOfBrokenClauses", "=COUNTIFS(TypeClauseChecks!{{Type}}, Types!{{TypeId}}, TypeClauseChecks!{{IsBroken}}, TRUE())"),
         erb.calc("IsLocallyConsistent", "boolean", "={{CountOfBrokenClauses}} = 0", "The combination breaks no clause."),
         erb.agg("CountOfBrokenProperties", "=COUNTIFS(TypeProperties!{{Type}}, Types!{{TypeId}}, TypeProperties!{{IsBroken}}, TRUE())"),
         erb.calc("IsPossible", "boolean", "=AND({{IsLocallyConsistent}}, {{CountOfBrokenProperties}} = 0)",
                  "The combination breaks no clause and no data property has an impossible set of values.")],
        [{"TypeId": x["id"], "Label": x["label"]} for x in types])
    t["TypeMemberships"] = erb.table(
        "Whether a type includes a class. These rows are the enumeration: every combination, written out.",
        [erb.raw("TypeMembershipId"), name_field("TypeMembershipId"), erb.rel("Type", "Types"), erb.rel("Class", "Classes"),
         erb.raw("IsMember", "boolean")],
        [{"TypeMembershipId": f"{x['id']}|{c}", "Type": x["id"], "Class": c, "IsMember": c in x["members"]}
         for x in types for c in classes])
    t["TypeClauseChecks"] = erb.table(
        "Candidate rows: does a type satisfy a clause?",
        [erb.raw("TypeClauseCheckId"), name_field("TypeClauseCheckId"), erb.rel("Type", "Types"), erb.rel("Clause", "Clauses"),
         erb.agg("CountOfTrueLiterals", "=COUNTIFS(TypeLiteralChecks!{{TypeClauseCheck}}, TypeClauseChecks!{{TypeClauseCheckId}}, TypeLiteralChecks!{{IsTrue}}, TRUE())"),
         erb.calc("IsBroken", "boolean", "={{CountOfTrueLiterals}} = 0")],
        [{"TypeClauseCheckId": f"{x['id']}|{c['id']}", "Type": x["id"], "Clause": c["id"]} for x in types for c in clauses])
    t["TypeLiteralChecks"] = erb.table(
        "Candidate rows: is one alternative of a clause true of a type?",
        [erb.raw("TypeLiteralCheckId"), name_field("TypeLiteralCheckId"),
         erb.rel("TypeClauseCheck", "TypeClauseChecks"), erb.rel("Literal", "ClauseLiterals"), erb.rel("Membership", "TypeMemberships"),
         erb.lookup("IsMember", "boolean", "Membership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.lookup("IsPositive", "boolean", "Literal", "ClauseLiterals", "ClauseLiteralId", "IsPositive"),
         erb.calc("IsTrue", "boolean", "={{IsMember}} = {{IsPositive}}")],
        [{"TypeLiteralCheckId": f"{x['id']}|{l['id']}", "TypeClauseCheck": f"{x['id']}|{l['clause']}", "Literal": l["id"],
          "Membership": f"{x['id']}|{l['class']}"} for x in types for l in literals])

    def tp(type_id, prop):
        return f"{type_id}|{prop}"

    t["TypeProperties"] = erb.table(
        "Candidate rows: the restrictions a type puts on one data property, and whether any value could satisfy them.",
        [erb.raw("TypePropertyId"), name_field("TypePropertyId"), erb.rel("Type", "Types"), erb.rel("Property", "DataProperties"),
         erb.lookup("IsFunctional", "boolean", "Property", "DataProperties", "DataPropertyId", "IsFunctional"),
         erb.agg("AllLo", "=MAXIFS(TypeConstraintChecks!{{Lo}}, TypeConstraintChecks!{{TypeProperty}}, TypeProperties!{{TypePropertyId}}, TypeConstraintChecks!{{Applies}}, TRUE())",
                 "The largest lower bound of every range that applies."),
         erb.agg("AllHi", "=MINIFS(TypeConstraintChecks!{{Hi}}, TypeConstraintChecks!{{TypeProperty}}, TypeProperties!{{TypePropertyId}}, TypeConstraintChecks!{{Applies}}, TRUE())",
                 "The smallest upper bound of every range that applies."),
         erb.agg("OnlyLo", "=MAXIFS(TypeConstraintChecks!{{Lo}}, TypeConstraintChecks!{{TypeProperty}}, TypeProperties!{{TypePropertyId}}, TypeConstraintChecks!{{Applies}}, TRUE(), TypeConstraintChecks!{{IsUniversal}}, TRUE())",
                 "The largest lower bound of the 'only' ranges that apply."),
         erb.agg("OnlyHi", "=MINIFS(TypeConstraintChecks!{{Hi}}, TypeConstraintChecks!{{TypeProperty}}, TypeProperties!{{TypePropertyId}}, TypeConstraintChecks!{{Applies}}, TRUE(), TypeConstraintChecks!{{IsUniversal}}, TRUE())",
                 "The smallest upper bound of the 'only' ranges that apply."),
         erb.agg("CountOfBrokenSomes", "=COUNTIFS(TypeConstraintChecks!{{TypeProperty}}, TypeProperties!{{TypePropertyId}}, TypeConstraintChecks!{{IsBrokenSome}}, TRUE())"),
         erb.calc("IsBroken", "boolean",
                  "=OR(AND({{IsFunctional}}, {{AllLo}} > {{AllHi}}), AND(NOT({{IsFunctional}}), {{CountOfBrokenSomes}} > 0))",
                  "No value can satisfy what the type asks of this property.")],
        [{"TypePropertyId": tp(x["id"], p["name"]), "Type": x["id"], "Property": p["name"]} for x in types for p in props])

    t["TypeConstraintChecks"] = erb.table(
        "Candidate rows: how a type stands to one data axiom.",
        [erb.raw("TypeConstraintCheckId"), name_field("TypeConstraintCheckId"), erb.rel("Constraint", "DataConstraints"),
         erb.rel("TypeProperty", "TypeProperties"), erb.rel("SubjectMembership", "TypeMemberships"),
         erb.lookup("SubjectIsMember", "boolean", "SubjectMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.lookup("SubjectIsPositive", "boolean", "Constraint", "DataConstraints", "DataConstraintId", "SubjectIsPositive"),
         erb.lookup("AppliesToAll", "boolean", "Constraint", "DataConstraints", "DataConstraintId", "AppliesToAll"),
         erb.lookup("IsUniversal", "boolean", "Constraint", "DataConstraints", "DataConstraintId", "IsUniversal"),
         erb.lookup("Lo", "integer", "Constraint", "DataConstraints", "DataConstraintId", "Lo"),
         erb.lookup("Hi", "integer", "Constraint", "DataConstraints", "DataConstraintId", "Hi"),
         erb.lookup("OnlyLo", "integer", "TypeProperty", "TypeProperties", "TypePropertyId", "OnlyLo"),
         erb.lookup("OnlyHi", "integer", "TypeProperty", "TypeProperties", "TypePropertyId", "OnlyHi"),
         erb.calc("Applies", "boolean", "=OR({{AppliesToAll}}, {{SubjectIsMember}} = {{SubjectIsPositive}})",
                  "The type matches the axiom's Subject."),
         erb.calc("LowestValue", "integer", "=IF({{Lo}} > {{OnlyLo}}, {{Lo}}, {{OnlyLo}})",
                  "The lowest value in both this range and every 'only' range of the type."),
         erb.calc("HighestValue", "integer", "=IF({{Hi}} < {{OnlyHi}}, {{Hi}}, {{OnlyHi}})"),
         erb.calc("IsBrokenSome", "boolean", "=AND({{Applies}}, NOT({{IsUniversal}}), {{LowestValue}} > {{HighestValue}})",
                  "A 'some' axiom that applies, with no value left once the 'only' ranges are applied.")],
        [{"TypeConstraintCheckId": f"{x['id']}|{c['id']}", "Constraint": c["id"], "TypeProperty": tp(x["id"], c["property"]),
          "SubjectMembership": f"{x['id']}|{c['subject'][0]}"} for x in types for c in constraints])

    t["Questions"] = erb.table(
        "One row per ordered pair of named classes: is SubClass a subclass of SuperClass in every model?",
        [erb.raw("QuestionId"),
         erb.calc("Name", "string", '=CONCAT({{SubClass}}, " SubClassOf ", {{SuperClass}})', nullable=False),
         erb.rel("SubClass", "Classes"), erb.rel("SuperClass", "Classes"),
         erb.agg("CountOfCounterexamples", "=COUNTIFS(QuestionTypeChecks!{{Question}}, Questions!{{QuestionId}}, QuestionTypeChecks!{{IsCounterexample}}, TRUE())"),
         erb.calc("IsEntailed", "boolean", "={{CountOfCounterexamples}} = 0")],
        [{"QuestionId": f"{c}|{d}", "SubClass": c, "SuperClass": d} for c in classes for d in classes])
    t["QuestionTypeChecks"] = erb.table(
        "Candidate rows: is a possible type in SubClass and outside SuperClass?",
        [erb.raw("QuestionTypeCheckId"), name_field("QuestionTypeCheckId"), erb.rel("Question", "Questions"),
         erb.rel("Type", "Types"), erb.rel("SubMembership", "TypeMemberships"), erb.rel("SuperMembership", "TypeMemberships"),
         erb.lookup("IsPossible", "boolean", "Type", "Types", "TypeId", "IsPossible"),
         erb.lookup("InSub", "boolean", "SubMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.lookup("InSuper", "boolean", "SuperMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.calc("IsCounterexample", "boolean", "=AND({{IsPossible}}, {{InSub}}, NOT({{InSuper}}))")],
        [{"QuestionTypeCheckId": f"{c}|{d}|{x['id']}", "Question": f"{c}|{d}", "Type": x["id"],
          "SubMembership": f"{x['id']}|{c}", "SuperMembership": f"{x['id']}|{d}"}
         for c in classes for d in classes for x in types])

    t["Satisfiability"] = erb.table(
        "One row per named class: can it ever have a member?",
        [erb.raw("SatisfiabilityId"), name_field("SatisfiabilityId"), erb.rel("Class", "Classes"),
         erb.agg("CountOfPossibleTypes", "=COUNTIFS(ClassTypeChecks!{{Satisfiability}}, Satisfiability!{{SatisfiabilityId}}, ClassTypeChecks!{{IsPossibleMember}}, TRUE())"),
         erb.calc("IsUnsatisfiable", "boolean", "={{CountOfPossibleTypes}} = 0", "No possible type includes the class.")],
        [{"SatisfiabilityId": c, "Class": c} for c in classes])
    t["ClassTypeChecks"] = erb.table(
        "Candidate rows: is a possible type in the class?",
        [erb.raw("ClassTypeCheckId"), name_field("ClassTypeCheckId"), erb.rel("Satisfiability", "Satisfiability"),
         erb.rel("Type", "Types"), erb.rel("Membership", "TypeMemberships"),
         erb.lookup("IsPossible", "boolean", "Type", "Types", "TypeId", "IsPossible"),
         erb.lookup("IsMember", "boolean", "Membership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.calc("IsPossibleMember", "boolean", "=AND({{IsPossible}}, {{IsMember}})")],
        [{"ClassTypeCheckId": f"{c}|{x['id']}", "Satisfiability": c, "Type": x["id"], "Membership": f"{x['id']}|{c}"}
         for c in classes for x in types])

    return erb.rulebook(
        "Schema reasoning, datatype restrictions",
        "Class axioms with integer range restrictions on data properties, held as rows and reasoned over by formulas, with no instance data.",
        t,
        [("title", "Schema-level reasoning, datatype restrictions"),
         ("generated_by", "session-tests/schema-datatype/run.py from axioms.json")]), types


def write_owl(axioms, path: Path, probes, functional=True):
    def lit(literal):
        name, positive = literal
        return f":{name}" if positive else f"ObjectComplementOf(:{name})"

    def rng(a):
        facets = []
        if a["lo"] is not None:
            facets.append(f"xsd:minInclusive \"{a['lo']}\"^^xsd:integer")
        if a["hi"] is not None:
            facets.append(f"xsd:maxInclusive \"{a['hi']}\"^^xsd:integer")
        return f"DatatypeRestriction(xsd:integer {' '.join(facets)})" if facets else "xsd:integer"

    lines = [
        "Prefix(:=<http://example.org/session-tests/schema-datatype#>)",
        "Prefix(owl:=<http://www.w3.org/2002/07/owl#>)",
        "Prefix(xsd:=<http://www.w3.org/2001/XMLSchema#>)",
        "Ontology(<http://example.org/session-tests/schema-datatype>",
    ]
    lines += [f"Declaration(Class(:{c}))" for c in axioms["classes"]]
    for p in axioms["dataProperties"]:
        lines.append(f"Declaration(DataProperty(:{p['name']}))")
        lines.append(f"DataPropertyRange(:{p['name']} xsd:integer)")
        if p["functional"] and functional:
            lines.append(f"FunctionalDataProperty(:{p['name']})")
    for clause in axioms["clauses"]:
        lines.append(f"SubClassOf(owl:Thing ObjectUnionOf({' '.join(lit(l) for l in clause['anyOf'])}))")
    for a in axioms["some"]:
        lines.append(f"SubClassOf({lit(a['subject'])} DataSomeValuesFrom(:{a['property']} {rng(a)}))")
    for a in axioms["only"]:
        lines.append(f"SubClassOf({lit(a['subject'])} DataAllValuesFrom(:{a['property']} {rng(a)}))")
    if probes:
        for c in axioms["classes"]:
            for d in axioms["classes"]:
                lines.append(f"Declaration(Class(:probe__{c}__{d}))")
                lines.append(f"EquivalentClasses(:probe__{c}__{d} ObjectIntersectionOf(:{c} ObjectComplementOf(:{d})))")
    lines.append(")")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    axioms = json.loads((HERE / "axioms.json").read_text(encoding="utf-8"))
    classes = axioms["classes"]

    doc, types = build(axioms)
    source = HERE / "schema-datatype-rulebook.json"
    erb.write_rulebook(doc, source)
    rows, cells = erb.count_cells(doc)
    print(f"rulebook: {rows} rows, {cells} formula cells, {len(types)} types")

    compiled = erb.compile_rulebook(source, HERE / "schema-datatype-rulebook.compiled.json")
    typescript = erb.typescript_check(source, compiled)
    possible = sorted(x["Label"] for x in compiled["Types"]["data"] if x["IsPossible"] is True)

    book = {q["QuestionId"]: q["IsEntailed"] is True for q in compiled["Questions"]["data"]}
    book_unsat = sorted(c["Class"] for c in compiled["Satisfiability"]["data"] if c["IsUnsatisfiable"] is True)

    write_owl(axioms, HERE / "ontology.ofn", probes=False)
    write_owl(axioms, HERE / "ontology-with-probes.ofn", probes=True)
    hermit_unsat = sorted(erb.hermit_unsatisfiable(HERE / "ontology.ofn"))
    probe_unsat = erb.hermit_unsatisfiable(HERE / "ontology-with-probes.ofn")
    reasoner = {f"{c}|{d}": f"probe__{c}__{d}" in probe_unsat for c in classes for d in classes}

    # What the functional declaration changes, asked of HermiT alone (the rulebook is not rebuilt for it).
    write_owl(axioms, HERE / "ontology-without-functional.ofn", probes=False, functional=False)
    without_functional = sorted(erb.hermit_unsatisfiable(HERE / "ontology-without-functional.ofn"))

    disagreements = [{"question": q, "rulebook": book[q], "hermit": reasoner[q]} for q in reasoner if book[q] != reasoner[q]]
    hermit_yes = {q for q, yes in reasoner.items() if yes}
    book_yes = {q for q, yes in book.items() if yes}
    nontrivial_set = {q for q in hermit_yes if q.split("|")[0] != q.split("|")[1]}
    nontrivial = nontrivial_set
    entailed = sorted(q.replace("|", " SubClassOf ") for q in nontrivial_set)
    result = {
        "test": "Schema-level reasoning, integer datatype restrictions and a functional data property, no instance data",
        "run_on": datetime.date.today().isoformat(),
        "compiler": "effortless compile-rulebook (catalog tool)",
        "second_engine": typescript,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "classes": len(classes),
        "types": len(types),
        "possible_types": len(possible),
        "questions": len(reasoner),
        "agree": len(reasoner) - len(disagreements),
        "disagreements": disagreements,
        "hermit_yes": len(hermit_yes),
        "hermit_yes_between_different_classes": len(nontrivial),
        "rulebook_yes_between_different_classes": len(book_yes & nontrivial_set),
        "hermit_yes_the_rulebook_also_says_between_different_classes": len(hermit_yes & book_yes & nontrivial_set),
        "sound": f"{len(book_yes & hermit_yes)} of {len(book_yes)} rulebook yes are HermiT yes",
        "rulebook_yes_hermit_no": sorted(book_yes - hermit_yes),
        "complete": f"{len(hermit_yes & book_yes)} of {len(hermit_yes)} HermiT yes are rulebook yes",
        "hermit_yes_rulebook_no": sorted(hermit_yes - book_yes),
        "unsatisfiable": {"rulebook": book_unsat, "hermit": hermit_unsat},
        "unsatisfiable_if_age_were_not_functional_hermit_only": without_functional,
        "rulebook_rows": rows,
        "rulebook_formula_cells": cells,
        "entailed_subsumptions_between_different_classes": entailed,
    }
    erb.write_json(HERE / "results.json", result)
    print(f"{result['agree']} of {result['questions']} questions agree with HermiT ({result['sound']}; {result['complete']}); "
          f"unsatisfiable: rulebook {book_unsat}, HermiT {hermit_unsat}; without functional age HermiT: {without_functional}")
    return 0 if not disagreements and book_unsat == hermit_unsat and typescript["other_differences"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
