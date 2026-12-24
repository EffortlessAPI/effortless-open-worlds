#!/usr/bin/env python3
"""Schema-level reasoning with qualified number restrictions (ALCQ), against HermiT.

    python3 schema-number/run.py            build the rulebook, compile it, ask HermiT, compare
    python3 schema-number/run.py --rounds 5

Fragment: one object property; clauses over named classes and their complements; "only"
axioms; and "min n", "max n" and "exactly n" restrictions whose filler is a class, the
complement of a class, or everything. No inverse properties, no "some" (it is "min 1").

Reasoning is by cases, as in schema-alc: one row per combination of classes a thing could
belong to (a "type"). A type is struck out in a round when it cannot be given successors.
What a type needs is a choice of how many successors to have in each "cell": a cell is a
combination of the filler classes the counting axioms mention (2 classes, so 4 cells). Rows
enumerate every choice of 0, 1 or 2 successors per cell (81 "vectors"; 2 is the largest
"min"). Formulas decide, for each vector, whether it breaks a counting axiom (a count of
the successors in the axiom's filler, compared with n), and for each type and round which
cells have a surviving type that may be a successor. A type survives when some vector
breaks no axiom that applies to it and asks only for cells that have such a successor.
Vectors are grouped by the axioms that apply ("profiles": the type's membership in the
subject classes of the counting axioms) so the vectors are checked once per profile, not once
per type. This script writes the candidate rows and wires each to the rows it reads; it
decides nothing.
"""

from __future__ import annotations

import argparse
import datetime
import itertools
import json
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

END = "end"  # the Next of a last-round row: it matches no row


def expand_counts(axioms):
    """'exact' becomes a min row and a max row. Everything else is as written."""
    rows = []
    for i, a in enumerate(axioms["counts"]):
        kinds = ["min", "max"] if a["kind"] == "exact" else [a["kind"]]
        for kind in kinds:
            rows.append({"id": f"n{i + 1}{kind}", "says": a["says"] + ("" if a["kind"] != "exact" else f" ({kind} half)"),
                         "subject": a["subject"], "isMin": kind == "min", "n": a["n"], "filler": a["filler"]})
    return rows


def build(axioms, rounds):
    classes = axioms["classes"]
    prop = axioms["property"]
    applying = range(1, rounds + 1)
    counts = expand_counts(axioms)
    filler_slots = []
    for c in counts:
        if c["filler"] and c["filler"][0] not in filler_slots:
            filler_slots.append(c["filler"][0])
    subject_slots = []
    for c in counts:
        if c["subject"] not in subject_slots:
            subject_slots.append(c["subject"])
    K, S = len(filler_slots), len(subject_slots)
    cap = max([c["n"] for c in counts if c["isMin"]] + [1])

    types = []
    for bits in itertools.product([False, True], repeat=len(classes)):
        members = [c for c, bit in zip(classes, bits) if bit]
        types.append({"id": "t" + "".join("1" if b else "0" for b in bits),
                      "label": "{" + ", ".join(members) + "}", "members": set(members)})
    clauses = [{"id": f"c{i + 1}", **c} for i, c in enumerate(axioms["clauses"])]
    literals = [{"id": f"{c['id']}|{cls}", "clause": c["id"], "class": cls, "positive": pos}
                for c in clauses for cls, pos in c["anyOf"]]
    only = [{"id": f"o{i + 1}", **a} for i, a in enumerate(axioms["only"])]

    cells = ["".join(map(str, bits)) for bits in itertools.product([0, 1], repeat=K)]   # "00", "01", "10", "11"
    masks = ["".join(map(str, bits)) for bits in itertools.product([0, 1], repeat=len(cells))]
    vectors = list(itertools.product(range(cap + 1), repeat=len(cells)))
    profiles = ["".join(map(str, bits)) for bits in itertools.product([0, 1], repeat=S)]

    def vec_id(v):
        return "v" + "".join(map(str, v))

    def name_field(key):
        return erb.calc("Name", "string", f"={{{{{key}}}}}", nullable=False)

    def bit(field):
        return f'IF({{{{{field}}}}}, "1", "0")'

    t = {}
    t["Rounds"] = erb.table(
        "One row per round of striking out types. A round reads only the round before it.",
        [erb.raw("RoundId"), erb.calc("Name", "string", '=CONCAT("Round ", {{Number}})', nullable=False), erb.raw("Number", "integer"),
         erb.raw("Next", description="The round that reads this one; 'end' on the last round."),
         erb.agg("CountOfLiveTypes", "=COUNTIFS(TypeStates!{{Round}}, Rounds!{{RoundId}}, TypeStates!{{IsAlive}}, TRUE())"),
         erb.agg("PreviousCountOfLiveTypes", "=SUMIFS(Rounds!{{CountOfLiveTypes}}, Rounds!{{Next}}, Rounds!{{RoundId}})"),
         erb.calc("IsFixedPoint", "boolean", "=AND({{Number}} > 0, {{CountOfLiveTypes}} = {{PreviousCountOfLiveTypes}})",
                  "No type was struck out in this round, so no later round can strike one out.")],
        [{"RoundId": f"r{n}", "Number": n, "Next": f"r{n + 1}" if n < rounds else END} for n in range(rounds + 1)])
    t["Classes"] = erb.table("The named classes.", [erb.raw("ClassId"), name_field("ClassId")], [{"ClassId": c} for c in classes])
    t["Properties"] = erb.table("The object property.", [erb.raw("PropertyId"), name_field("PropertyId")], [{"PropertyId": prop}])

    # ---- the axioms, as rows
    t["Clauses"] = erb.table(
        "Axioms without links, each as a list of alternatives: everything satisfies at least one literal of every clause.",
        [erb.raw("ClauseId"), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says")],
        [{"ClauseId": c["id"], "Says": c["says"]} for c in clauses])
    t["ClauseLiterals"] = erb.table(
        "One alternative of a clause: being in the class (IsPositive) or being outside it.",
        [erb.raw("ClauseLiteralId"), name_field("ClauseLiteralId"), erb.rel("Clause", "Clauses"),
         erb.rel("Class", "Classes"), erb.raw("IsPositive", "boolean")],
        [{"ClauseLiteralId": l["id"], "Clause": l["clause"], "Class": l["class"], "IsPositive": l["positive"]} for l in literals])
    t["OnlyAxioms"] = erb.table(
        "Axioms of the form: everything matching Subject has links only to things matching Filler.",
        [erb.raw("OnlyAxiomId"), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says"),
         erb.rel("SubjectClass", "Classes"), erb.raw("SubjectIsPositive", "boolean"), erb.rel("Property", "Properties"),
         erb.rel("FillerClass", "Classes"), erb.raw("FillerIsPositive", "boolean")],
        [{"OnlyAxiomId": a["id"], "Says": a["says"], "SubjectClass": a["subject"][0], "SubjectIsPositive": a["subject"][1],
          "Property": prop, "FillerClass": a["filler"][0], "FillerIsPositive": a["filler"][1]} for a in only])
    t["CountAxioms"] = erb.table(
        "Axioms of the form: every Subject has at least (IsMin) or at most (not IsMin) N links to things in Filler. "
        "FillerSlot is the position of the filler class among the classes counted (0: everything).",
        [erb.raw("CountAxiomId"), erb.calc("Name", "string", "={{Says}}", nullable=False), erb.raw("Says"),
         erb.rel("SubjectClass", "Classes"), erb.rel("Property", "Properties"), erb.raw("IsMin", "boolean"), erb.raw("N", "integer"),
         erb.raw("FillerSlot", "integer"), erb.raw("FillerIsPositive", "boolean")],
        [{"CountAxiomId": c["id"], "Says": c["says"], "SubjectClass": c["subject"], "Property": prop, "IsMin": c["isMin"], "N": c["n"],
          "FillerSlot": 0 if not c["filler"] else filler_slots.index(c["filler"][0]) + 1,
          "FillerIsPositive": True if not c["filler"] else c["filler"][1]} for c in counts])

    # ---- cells, vectors and what a vector breaks
    t["Vectors"] = erb.table(
        "One row per way of choosing how many successors to have in each cell (a cell is a combination of the counted classes).",
        [erb.raw("VectorId"), erb.calc("Name", "string", "={{VectorId}}", nullable=False)]
        + [erb.raw(f"X{cell}", "integer", description=f"Successors chosen in the cell {cell} (one digit per counted class: 1 is in it).") for cell in cells]
        + [erb.calc(f"InClass{j + 1}", "integer", "=" + " + ".join(f"{{{{X{cell}}}}}" for cell in cells if cell[j] == "1"),
                    f"Successors in counted class {j + 1}.") for j in range(K)]
        + [erb.calc("Total", "integer", "=" + " + ".join(f"{{{{X{cell}}}}}" for cell in cells), "All successors."),
           erb.calc("Mask", "string", "=CONCAT(" + ", ".join(f'IF({{{{X{cell}}}}} > 0, "1", "0")' for cell in cells) + ")",
                    "Which cells have a successor.")],
        [{"VectorId": vec_id(v), **{f"X{cell}": x for cell, x in zip(cells, v)}} for v in vectors])
    in_class = "{{Total}}"
    for j in reversed(range(K)):
        in_class = f"IF({{{{FillerSlot}}}} = {j + 1}, {{{{InClass{j + 1}}}}}, {in_class})"
    t["VectorAxiomChecks"] = erb.table(
        "Candidate rows: does a vector of successors break a counting axiom?",
        [erb.raw("VectorAxiomCheckId"), name_field("VectorAxiomCheckId"), erb.rel("Vector", "Vectors"), erb.rel("Axiom", "CountAxioms")]
        + [erb.lookup(f"InClass{j + 1}", "integer", "Vector", "Vectors", "VectorId", f"InClass{j + 1}") for j in range(K)]
        + [erb.lookup("Total", "integer", "Vector", "Vectors", "VectorId", "Total")]
        + [erb.lookup(f, d, "Axiom", "CountAxioms", "CountAxiomId", f) for f, d in
           (("FillerSlot", "integer"), ("FillerIsPositive", "boolean"), ("IsMin", "boolean"), ("N", "integer"))]
        + [erb.calc("InFiller", "integer", f"=IF({{{{FillerIsPositive}}}}, {in_class}, {{{{Total}}}} - ({in_class}))",
                    "Successors in the axiom's filler (outside the class when the filler is a complement)."),
           erb.calc("IsViolated", "boolean", "=OR(AND({{IsMin}}, {{InFiller}} < {{N}}), AND(NOT({{IsMin}}), {{InFiller}} > {{N}}))")],
        [{"VectorAxiomCheckId": f"{vec_id(v)}|{c['id']}", "Vector": vec_id(v), "Axiom": c["id"]} for v in vectors for c in counts])

    # ---- profiles: which counting axioms apply
    t["Profiles"] = erb.table(
        "One row per combination of the subject classes of the counting axioms: which of them a type is in decides which axioms apply to it.",
        [erb.raw("ProfileId"), name_field("ProfileId")], [{"ProfileId": f"p|{p}"} for p in profiles])
    t["ProfileBits"] = erb.table(
        "Whether a profile is in a subject class.",
        [erb.raw("ProfileBitId"), name_field("ProfileBitId"), erb.rel("Profile", "Profiles"), erb.rel("Class", "Classes"), erb.raw("IsMember", "boolean")],
        [{"ProfileBitId": f"p|{p}|{c}", "Profile": f"p|{p}", "Class": c, "IsMember": p[i] == "1"}
         for p in profiles for i, c in enumerate(subject_slots)])
    t["ProfileAxioms"] = erb.table(
        "Candidate rows: does a counting axiom apply to a profile?",
        [erb.raw("ProfileAxiomId"), name_field("ProfileAxiomId"), erb.rel("Profile", "Profiles"), erb.rel("Axiom", "CountAxioms"),
         erb.rel("Bit", "ProfileBits"), erb.lookup("IsMember", "boolean", "Bit", "ProfileBits", "ProfileBitId", "IsMember"),
         erb.calc("Applies", "boolean", "={{IsMember}}")],
        [{"ProfileAxiomId": f"p|{p}|{c['id']}", "Profile": f"p|{p}", "Axiom": c["id"], "Bit": f"p|{p}|{c['subject']}"}
         for p in profiles for c in counts])
    t["ProfileVectorChecks"] = erb.table(
        "Candidate rows: does a vector break an axiom that applies to a profile?",
        [erb.raw("ProfileVectorCheckId"), name_field("ProfileVectorCheckId"), erb.rel("ProfileVector", "ProfileVectors"),
         erb.rel("ProfileAxiom", "ProfileAxioms"), erb.rel("VectorAxiomCheck", "VectorAxiomChecks"),
         erb.lookup("Applies", "boolean", "ProfileAxiom", "ProfileAxioms", "ProfileAxiomId", "Applies"),
         erb.lookup("IsViolated", "boolean", "VectorAxiomCheck", "VectorAxiomChecks", "VectorAxiomCheckId", "IsViolated"),
         erb.calc("IsBroken", "boolean", "=AND({{Applies}}, {{IsViolated}})")],
        [{"ProfileVectorCheckId": f"p|{p}|{vec_id(v)}|{c['id']}", "ProfileVector": f"p|{p}|{vec_id(v)}",
          "ProfileAxiom": f"p|{p}|{c['id']}", "VectorAxiomCheck": f"{vec_id(v)}|{c['id']}"}
         for p in profiles for v in vectors for c in counts])
    t["ProfileVectors"] = erb.table(
        "Candidate rows: is a vector allowed for a profile, apart from which cells have a successor?",
        [erb.raw("ProfileVectorId"), name_field("ProfileVectorId"), erb.rel("Profile", "Profiles"), erb.rel("Vector", "Vectors"),
         erb.lookup("Mask", "string", "Vector", "Vectors", "VectorId", "Mask"),
         erb.calc("ProfileMaskKey", "string", '=CONCAT({{Profile}}, "|", {{Mask}})'),
         erb.agg("CountOfBrokenAxioms", "=COUNTIFS(ProfileVectorChecks!{{ProfileVector}}, ProfileVectors!{{ProfileVectorId}}, ProfileVectorChecks!{{IsBroken}}, TRUE())"),
         erb.calc("IsAllowed", "boolean", "={{CountOfBrokenAxioms}} = 0")],
        [{"ProfileVectorId": f"p|{p}|{vec_id(v)}", "Profile": f"p|{p}", "Vector": vec_id(v)} for p in profiles for v in vectors])
    t["ProfileMasks"] = erb.table(
        "For a profile and a set of cells: how many allowed vectors have a successor in exactly those cells.",
        [erb.raw("ProfileMaskId"), name_field("ProfileMaskId"),
         erb.agg("CountOfAllowedVectors", "=COUNTIFS(ProfileVectors!{{ProfileMaskKey}}, ProfileMasks!{{ProfileMaskId}}, ProfileVectors!{{IsAllowed}}, TRUE())")],
        [{"ProfileMaskId": f"p|{p}|{m}"} for p in profiles for m in masks])

    # ---- types
    type_fields = (
        [erb.raw("TypeId"), erb.calc("Name", "string", "={{Label}}", nullable=False), erb.raw("Label"),
         erb.agg("CountOfBrokenClauses", "=COUNTIFS(TypeClauseChecks!{{Type}}, Types!{{TypeId}}, TypeClauseChecks!{{IsBroken}}, TRUE())"),
         erb.calc("IsLocallyConsistent", "boolean", "={{CountOfBrokenClauses}} = 0", "The combination breaks no clause.")]
        + [erb.rel(f"SubjectMembership{i + 1}", "TypeMemberships") for i in range(S)]
        + [erb.lookup(f"InSubject{i + 1}", "boolean", f"SubjectMembership{i + 1}", "TypeMemberships", "TypeMembershipId", "IsMember") for i in range(S)]
        + [erb.calc("ProfileKey", "string", '=CONCAT("p|", ' + ", ".join(bit(f"InSubject{i + 1}") for i in range(S)) + ")",
                    "Which subject classes of the counting axioms the type is in.")]
        + [erb.rel(f"FillerMembership{j + 1}", "TypeMemberships") for j in range(K)]
        + [erb.lookup(f"InFiller{j + 1}", "boolean", f"FillerMembership{j + 1}", "TypeMemberships", "TypeMembershipId", "IsMember") for j in range(K)]
        + [erb.calc("CellId", "string", '=CONCAT("c|", ' + ", ".join(bit(f"InFiller{j + 1}") for j in range(K)) + ")",
                    "Which counted classes the type is in: the cell it counts toward.")])
    t["Types"] = erb.table(
        "One row per combination of classes a thing could belong to.", type_fields,
        [{"TypeId": x["id"], "Label": x["label"],
          **{f"SubjectMembership{i + 1}": f"{x['id']}|{c}" for i, c in enumerate(subject_slots)},
          **{f"FillerMembership{j + 1}": f"{x['id']}|{c}" for j, c in enumerate(filler_slots)}} for x in types])
    t["TypeMemberships"] = erb.table(
        "Whether a type includes a class. These rows are the enumeration: every combination, written out.",
        [erb.raw("TypeMembershipId"), name_field("TypeMembershipId"), erb.rel("Type", "Types"), erb.rel("Class", "Classes"), erb.raw("IsMember", "boolean")],
        [{"TypeMembershipId": f"{x['id']}|{c}", "Type": x["id"], "Class": c, "IsMember": c in x["members"]} for x in types for c in classes])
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
    t["TypeOnlyChecks"] = erb.table(
        "Candidate rows: how a type stands to an 'only' axiom.",
        [erb.raw("CheckId"), name_field("CheckId"), erb.rel("Type", "Types"), erb.rel("Axiom", "OnlyAxioms"),
         erb.rel("SubjectMembership", "TypeMemberships"), erb.rel("FillerMembership", "TypeMemberships"),
         erb.lookup("SubjectIsMember", "boolean", "SubjectMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.lookup("SubjectIsPositive", "boolean", "Axiom", "OnlyAxioms", "OnlyAxiomId", "SubjectIsPositive"),
         erb.calc("Applies", "boolean", "={{SubjectIsMember}} = {{SubjectIsPositive}}", "The type matches the axiom's Subject."),
         erb.lookup("FillerIsMember", "boolean", "FillerMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.lookup("FillerIsPositive", "boolean", "Axiom", "OnlyAxioms", "OnlyAxiomId", "FillerIsPositive"),
         erb.calc("FitsAsFiller", "boolean", "={{FillerIsMember}} = {{FillerIsPositive}}", "The type matches the axiom's Filler.")],
        [{"CheckId": f"{x['id']}|{a['id']}", "Type": x["id"], "Axiom": a["id"],
          "SubjectMembership": f"{x['id']}|{a['subject'][0]}", "FillerMembership": f"{x['id']}|{a['filler'][0]}"} for x in types for a in only])

    def pair_id(s, u):
        return f"{s}|{prop}|{u}"

    t["TypePairs"] = erb.table(
        "Candidate rows: may a thing of type Source have a link to a thing of type Target?",
        [erb.raw("TypePairId"), name_field("TypePairId"), erb.rel("Source", "Types"), erb.rel("Target", "Types"),
         erb.agg("CountOfBrokenOnly", "=COUNTIFS(PairOnlyChecks!{{Pair}}, TypePairs!{{TypePairId}}, PairOnlyChecks!{{IsBroken}}, TRUE())"),
         erb.calc("IsAllowed", "boolean", "={{CountOfBrokenOnly}} = 0", "The link breaks no 'only' axiom.")],
        [{"TypePairId": pair_id(s["id"], u["id"]), "Source": s["id"], "Target": u["id"]} for s in types for u in types])
    t["PairOnlyChecks"] = erb.table(
        "Candidate rows: does a link between two types break an 'only' axiom?",
        [erb.raw("PairOnlyCheckId"), name_field("PairOnlyCheckId"), erb.rel("Pair", "TypePairs"), erb.rel("Axiom", "OnlyAxioms"),
         erb.rel("SourceCheck", "TypeOnlyChecks"), erb.rel("TargetCheck", "TypeOnlyChecks"),
         erb.lookup("Applies", "boolean", "SourceCheck", "TypeOnlyChecks", "CheckId", "Applies"),
         erb.lookup("TargetFits", "boolean", "TargetCheck", "TypeOnlyChecks", "CheckId", "FitsAsFiller"),
         erb.calc("IsBroken", "boolean", "=AND({{Applies}}, NOT({{TargetFits}}))")],
        [{"PairOnlyCheckId": f"{pair_id(s['id'], u['id'])}|{a['id']}", "Pair": pair_id(s["id"], u["id"]), "Axiom": a["id"],
          "SourceCheck": f"{s['id']}|{a['id']}", "TargetCheck": f"{u['id']}|{a['id']}"} for s in types for u in types for a in only])

    # ---- striking out, round by round
    def state_id(n, type_id):
        return f"r{n}|{type_id}"

    t["TypeStates"] = erb.table(
        "Candidate rows: is a type still possible in a round?",
        [erb.raw("TypeStateId"), name_field("TypeStateId"), erb.rel("Round", "Rounds"), erb.rel("Type", "Types"),
         erb.raw("IsRoundZero", "boolean"), erb.raw("Next", description="The same type one round later; 'end' on the last round."),
         erb.lookup("IsLocallyConsistent", "boolean", "Type", "Types", "TypeId", "IsLocallyConsistent"),
         erb.agg("CountOfPreviousAlive", "=COUNTIFS(TypeStates!{{Next}}, TypeStates!{{TypeStateId}}, TypeStates!{{IsAlive}}, TRUE())"),
         erb.agg("CountOfFeasibleMasks", "=COUNTIFS(MaskStates!{{TypeState}}, TypeStates!{{TypeStateId}}, MaskStates!{{IsFeasible}}, TRUE())",
                 "Ways to choose which cells have a successor that break no counting axiom of the type and use only cells with a surviving successor type."),
         erb.calc("IsAlive", "boolean",
                  "=AND({{IsLocallyConsistent}}, OR({{IsRoundZero}}, AND({{CountOfPreviousAlive}} > 0, {{CountOfFeasibleMasks}} > 0)))")],
        [{"TypeStateId": state_id(n, x["id"]), "Round": f"r{n}", "Type": x["id"], "IsRoundZero": n == 0,
          "Next": state_id(n + 1, x["id"]) if n < rounds else END} for n in range(rounds + 1) for x in types])
    t["Witnesses"] = erb.table(
        "Candidate rows: could a thing of type Target be a successor of a thing of type Source in a round?",
        [erb.raw("WitnessId"), name_field("WitnessId"), erb.raw("AvailPrefix", description="Round and source type, the front of the key of the cell this successor counts toward."),
         erb.rel("Pair", "TypePairs"), erb.rel("Target", "Types"), erb.rel("TargetState", "TypeStates"),
         erb.lookup("IsAllowed", "boolean", "Pair", "TypePairs", "TypePairId", "IsAllowed"),
         erb.lookup("TargetCell", "string", "Target", "Types", "TypeId", "CellId"),
         erb.lookup("TargetWasAlive", "boolean", "TargetState", "TypeStates", "TypeStateId", "IsAlive"),
         erb.calc("AvailKey", "string", "=CONCAT({{AvailPrefix}}, {{TargetCell}})"),
         erb.calc("IsWitness", "boolean", "=AND({{IsAllowed}}, {{TargetWasAlive}})")],
        [{"WitnessId": f"r{n}|{s['id']}|{u['id']}", "AvailPrefix": f"r{n}|{s['id']}|", "Pair": pair_id(s["id"], u["id"]),
          "Target": u["id"], "TargetState": state_id(n - 1, u["id"])} for n in applying for s in types for u in types])
    t["CellAvailability"] = erb.table(
        "Candidate rows: in a round, does a thing of this type have a possible successor in this cell?",
        [erb.raw("CellAvailabilityId"), name_field("CellAvailabilityId"),
         erb.agg("CountOfWitnesses", "=COUNTIFS(Witnesses!{{AvailKey}}, CellAvailability!{{CellAvailabilityId}}, Witnesses!{{IsWitness}}, TRUE())")],
        [{"CellAvailabilityId": f"r{n}|{s['id']}|c|{cell}"} for n in applying for s in types for cell in cells])
    mask_fields = []
    for i, cell in enumerate(cells):
        mask_fields += [erb.raw(f"InMask{i + 1}", "boolean"), erb.rel(f"Cell{i + 1}", "CellAvailability"),
                        erb.lookup(f"Available{i + 1}", "integer", f"Cell{i + 1}", "CellAvailability", "CellAvailabilityId", "CountOfWitnesses")]
    t["MaskStates"] = erb.table(
        "Candidate rows: in a round, can a type have a successor in exactly the cells of Mask, breaking no counting axiom?",
        [erb.raw("MaskStateId"), name_field("MaskStateId"), erb.rel("TypeState", "TypeStates"), erb.rel("Type", "Types"), erb.raw("Mask"),
         erb.lookup("ProfileKey", "string", "Type", "Types", "TypeId", "ProfileKey"),
         erb.calc("ProfileMaskKey", "string", '=CONCAT({{ProfileKey}}, "|", {{Mask}})'),
         erb.lookup("CountOfAllowedVectors", "integer", "ProfileMaskKey", "ProfileMasks", "ProfileMaskId", "CountOfAllowedVectors")]
        + mask_fields
        + [erb.calc("IsFeasible", "boolean",
                    "=AND({{CountOfAllowedVectors}} > 0, " + ", ".join(f"OR(NOT({{{{InMask{i + 1}}}}}), {{{{Available{i + 1}}}}} > 0)" for i in range(len(cells))) + ")")],
        [{"MaskStateId": f"r{n}|{s['id']}|{m}", "TypeState": state_id(n, s["id"]), "Type": s["id"], "Mask": m,
          **{f"InMask{i + 1}": m[i] == "1" for i in range(len(cells))},
          **{f"Cell{i + 1}": f"r{n}|{s['id']}|c|{cell}" for i, cell in enumerate(cells)}}
         for n in applying for s in types for m in masks])

    # ---- the questions
    t["Questions"] = erb.table(
        "One row per ordered pair of named classes: is SubClass a subclass of SuperClass in every model?",
        [erb.raw("QuestionId"), erb.calc("Name", "string", '=CONCAT({{SubClass}}, " SubClassOf ", {{SuperClass}})', nullable=False),
         erb.rel("SubClass", "Classes"), erb.rel("SuperClass", "Classes"),
         erb.agg("CountOfCounterexamples", "=COUNTIFS(QuestionTypeChecks!{{Question}}, Questions!{{QuestionId}}, QuestionTypeChecks!{{IsCounterexample}}, TRUE())"),
         erb.calc("IsEntailed", "boolean", "={{CountOfCounterexamples}} = 0")],
        [{"QuestionId": f"{c}|{d}", "SubClass": c, "SuperClass": d} for c in classes for d in classes])
    t["QuestionTypeChecks"] = erb.table(
        "Candidate rows: is a surviving type in SubClass and outside SuperClass?",
        [erb.raw("QuestionTypeCheckId"), name_field("QuestionTypeCheckId"), erb.rel("Question", "Questions"),
         erb.rel("FinalState", "TypeStates"), erb.rel("SubMembership", "TypeMemberships"), erb.rel("SuperMembership", "TypeMemberships"),
         erb.lookup("IsAlive", "boolean", "FinalState", "TypeStates", "TypeStateId", "IsAlive"),
         erb.lookup("InSub", "boolean", "SubMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.lookup("InSuper", "boolean", "SuperMembership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.calc("IsCounterexample", "boolean", "=AND({{IsAlive}}, {{InSub}}, NOT({{InSuper}}))")],
        [{"QuestionTypeCheckId": f"{c}|{d}|{x['id']}", "Question": f"{c}|{d}", "FinalState": state_id(rounds, x["id"]),
          "SubMembership": f"{x['id']}|{c}", "SuperMembership": f"{x['id']}|{d}"} for c in classes for d in classes for x in types])
    t["Satisfiability"] = erb.table(
        "One row per named class: can it ever have a member?",
        [erb.raw("SatisfiabilityId"), name_field("SatisfiabilityId"), erb.rel("Class", "Classes"),
         erb.agg("CountOfLiveTypes", "=COUNTIFS(ClassTypeChecks!{{Satisfiability}}, Satisfiability!{{SatisfiabilityId}}, ClassTypeChecks!{{IsLiveMember}}, TRUE())"),
         erb.calc("IsUnsatisfiable", "boolean", "={{CountOfLiveTypes}} = 0", "No surviving type includes the class.")],
        [{"SatisfiabilityId": c, "Class": c} for c in classes])
    t["ClassTypeChecks"] = erb.table(
        "Candidate rows: is a surviving type in the class?",
        [erb.raw("ClassTypeCheckId"), name_field("ClassTypeCheckId"), erb.rel("Satisfiability", "Satisfiability"),
         erb.rel("FinalState", "TypeStates"), erb.rel("Membership", "TypeMemberships"),
         erb.lookup("IsAlive", "boolean", "FinalState", "TypeStates", "TypeStateId", "IsAlive"),
         erb.lookup("IsMember", "boolean", "Membership", "TypeMemberships", "TypeMembershipId", "IsMember"),
         erb.calc("IsLiveMember", "boolean", "=AND({{IsAlive}}, {{IsMember}})")],
        [{"ClassTypeCheckId": f"{c}|{x['id']}", "Satisfiability": c, "FinalState": state_id(rounds, x["id"]),
          "Membership": f"{x['id']}|{c}"} for c in classes for x in types])

    return erb.rulebook(
        "Schema reasoning, number restrictions",
        "Class axioms with qualified number restrictions, held as rows and reasoned over by formulas, with no instance data.",
        t,
        [("title", "Schema-level reasoning, number restrictions (ALCQ)"),
         ("generated_by", "session-tests/schema-number/run.py from axioms.json"),
         ("rounds", str(rounds))]), types, {"cells": len(cells), "vectors": len(vectors), "profiles": len(profiles), "cap": cap}


def write_owl(axioms, path: Path, probes, counted=True):
    def lit(literal):
        name, positive = literal
        return f":{name}" if positive else f"ObjectComplementOf(:{name})"

    prop = axioms["property"]
    lines = [
        "Prefix(:=<http://example.org/session-tests/schema-number#>)",
        "Prefix(owl:=<http://www.w3.org/2002/07/owl#>)",
        "Ontology(<http://example.org/session-tests/schema-number>",
    ]
    lines += [f"Declaration(Class(:{c}))" for c in axioms["classes"]]
    lines.append(f"Declaration(ObjectProperty(:{prop}))")
    for clause in axioms["clauses"]:
        lines.append(f"SubClassOf(owl:Thing ObjectUnionOf({' '.join(lit(l) for l in clause['anyOf'])}))")
    for a in axioms["only"]:
        lines.append(f"SubClassOf({lit(a['subject'])} ObjectAllValuesFrom(:{prop} {lit(a['filler'])}))")
    if counted:
        for a in axioms["counts"]:
            kind = {"min": "ObjectMinCardinality", "max": "ObjectMaxCardinality", "exact": "ObjectExactCardinality"}[a["kind"]]
            filler = lit(a["filler"]) if a["filler"] else "owl:Thing"
            lines.append(f"SubClassOf(:{a['subject']} {kind}({a['n']} :{prop} {filler}))")
    if probes:
        for c in axioms["classes"]:
            for d in axioms["classes"]:
                lines.append(f"Declaration(Class(:probe__{c}__{d}))")
                lines.append(f"EquivalentClasses(:probe__{c}__{d} ObjectIntersectionOf(:{c} ObjectComplementOf(:{d})))")
    lines.append(")")
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")


def main():
    parser = argparse.ArgumentParser(description=__doc__.split("\n\n")[0])
    parser.add_argument("--rounds", type=int, default=4)
    args = parser.parse_args()

    axioms = json.loads((HERE / "axioms.json").read_text(encoding="utf-8"))
    classes = axioms["classes"]

    doc, types, shape = build(axioms, args.rounds)
    source = HERE / "schema-number-rulebook.json"
    erb.write_rulebook(doc, source)
    rows, cells = erb.count_cells(doc)
    print(f"rulebook: {rows} rows, {cells} formula cells, {len(types)} types, {shape['vectors']} vectors, {args.rounds} rounds")

    compiled = erb.compile_rulebook(source, HERE / "schema-number-rulebook.compiled.json")
    typescript = erb.typescript_check(source, compiled)
    rounds = erb.rows_by_key(compiled, "Rounds", "RoundId")
    if rounds[f"r{args.rounds}"]["IsFixedPoint"] is not True:
        raise SystemExit(f"Round {args.rounds} still struck out a type; run with more --rounds.")
    first_fixed = min(r["Number"] for r in rounds.values() if r["IsFixedPoint"] is True)
    live_by_round = [rounds[f"r{n}"]["CountOfLiveTypes"] for n in range(args.rounds + 1)]
    labels = {x["id"]: x["label"] for x in types}
    survivors = sorted(labels[s["Type"]] for s in compiled["TypeStates"]["data"] if s["Round"] == f"r{args.rounds}" and s["IsAlive"] is True)

    book = {q["QuestionId"]: q["IsEntailed"] is True for q in compiled["Questions"]["data"]}
    book_unsat = sorted(c["Class"] for c in compiled["Satisfiability"]["data"] if c["IsUnsatisfiable"] is True)

    write_owl(axioms, HERE / "ontology.ofn", probes=False)
    write_owl(axioms, HERE / "ontology-with-probes.ofn", probes=True)
    hermit_unsat = sorted(erb.hermit_unsatisfiable(HERE / "ontology.ofn"))
    probe_unsat = erb.hermit_unsatisfiable(HERE / "ontology-with-probes.ofn")
    reasoner = {f"{c}|{d}": f"probe__{c}__{d}" in probe_unsat for c in classes for d in classes}
    write_owl(axioms, HERE / "ontology-without-counts.ofn", probes=True, counted=False)
    bare_unsat = erb.hermit_unsatisfiable(HERE / "ontology-without-counts.ofn")
    lost = sorted(q.replace("|", " SubClassOf ") for q, yes in reasoner.items()
                  if yes and f"probe__{q.split('|')[0]}__{q.split('|')[1]}" not in bare_unsat)

    disagreements = [{"question": q, "rulebook": book[q], "hermit": reasoner[q]} for q in reasoner if book[q] != reasoner[q]]
    hermit_yes = {q for q, yes in reasoner.items() if yes}
    book_yes = {q for q, yes in book.items() if yes}
    different = {q for q in hermit_yes | book_yes if q.split("|")[0] != q.split("|")[1]}
    entailed = sorted(q.replace("|", " SubClassOf ") for q in hermit_yes if q.split("|")[0] != q.split("|")[1])
    result = {
        "test": "Schema-level reasoning, qualified number restrictions (ALCQ, one property), no instance data",
        "run_on": datetime.date.today().isoformat(),
        "compiler": "effortless compile-rulebook (catalog tool)",
        "second_engine": typescript,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "classes": len(classes),
        "types": len(types),
        "cells": shape["cells"], "vectors": shape["vectors"], "profiles": shape["profiles"],
        "questions": len(reasoner),
        "agree": len(reasoner) - len(disagreements),
        "disagreements": disagreements,
        "entailed_by_hermit": len(hermit_yes),
        "sound": f"{len(book_yes & hermit_yes)} of {len(book_yes)} rulebook yes are HermiT yes",
        "rulebook_yes_hermit_no": sorted(book_yes - hermit_yes),
        "complete": f"{len(hermit_yes & book_yes)} of {len(hermit_yes)} HermiT yes are rulebook yes",
        "hermit_yes_rulebook_no": sorted(hermit_yes - book_yes),
        "yes_between_different_classes": {"hermit": len(different & hermit_yes), "rulebook": len(different & book_yes),
                                          "both": len(different & hermit_yes & book_yes)},
        "unsatisfiable": {"rulebook": book_unsat, "hermit": hermit_unsat},
        "hermit_only_without_the_counting_axioms_unsatisfiable": sorted(n for n in bare_unsat if not n.startswith("probe__")),
        "hermit_only_without_the_counting_axioms_these_are_no_longer_entailed": lost,
        "rounds_run": args.rounds,
        "first_round_with_nothing_new": first_fixed,
        "live_types_by_round": live_by_round,
        "surviving_types": survivors,
        "rulebook_rows": rows,
        "rulebook_formula_cells": cells,
        "entailed_subsumptions_between_different_classes": entailed,
    }
    erb.write_json(HERE / "results.json", result)
    print(f"{result['agree']} of {result['questions']} questions agree with HermiT ({result['sound']}; {result['complete']}); "
          f"unsatisfiable: rulebook {book_unsat}, HermiT {hermit_unsat}; live types by round {live_by_round}")
    return 0 if not disagreements and book_unsat == hermit_unsat and typescript["other_differences"] == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
