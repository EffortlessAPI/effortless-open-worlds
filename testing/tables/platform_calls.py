"""What the generated tables are held to, asked of the platform's own runtime (app/platform).

    python3 platform_calls.py tables <stored-rulebook.json> <out.json>
        The world as tables with their reasoning, as the build step `worldtables` writes it: the same call, with the same
        options (no rule concludes a self link; a switch for each property).

    python3 platform_calls.py reasoner <stored-rulebook.json> <tables.json>
        Prints JSON: what an OWL 2 RL reasoner (owlrl, which knows nothing of rulebooks) concludes from the stored
        rulebook written as OWL, in the tables' names; and whether the tables, written back as OWL, are the ontology
        the stored rulebook is (graph for graph, the tool's own notes aside).

    python3 platform_calls.py defined <stored-rulebook.json> [--also-without-distinct]
        Prints JSON: who HermiT (through the platform's owl_reasoner) says is of each class the stored rulebook DEFINES
        as rows (ClassDefinitions), from the rulebook written as OWL with those definitions (the tool's to_owl
        ``definitions``: the number a definition takes from a setting pinned at its value, the individuals declared
        distinct); which definitions were left out (a closed-world count, which OWL cannot say); and, when asked, the
        same without the individuals declared distinct. ``ran`` is false, with the reason, when HermiT cannot be asked.

    python3 platform_calls.py expressions <world.ttl> [--probe <Class>,<Class>...]
        Prints JSON: HermiT's whole verdict on a world's OWL (the file the app gives, with its definitions and its
        closures): ``consistent``; ``unsatisfiable``, the classes it says can have no member; ``classes``, who is of each
        class (stated, defined or concluded); and, for each class named by --probe, ``provenNot``: who is of the class's
        complement (asked by a class named for it, ProbeNot<Class>, which changes nothing else). ``ran`` is false, with
        the reason, when HermiT cannot be asked.

Nothing here decides what follows from what: the first is the platform's writer, the second a reasoner and a graph
comparison, the third and the fourth a reasoner.
"""
import json
import sys
from pathlib import Path

RUNTIME = Path(__file__).resolve().parents[2] / "app" / "platform" / "orchestration" / "rulebook-to-ontology" / "runtime"
sys.path.insert(0, str(RUNTIME))
import ontology_owl as oo  # noqa: E402
import ontology_to_rulebook as otr  # noqa: E402
import rulebook_layout  # noqa: E402
import rulebook_to_ontology as rto  # noqa: E402

ERB = "https://effortlessapi.com/ns/erb#"


def local(node) -> str:
    text = str(node)
    return text[max(text.rfind("#"), text.rfind("/")) + 1:]


def without_notes(turtle: str):
    """The ontology without the tool's notes about it (its erb: annotations, the provenance, the version, which is
    the hash of the rest): what two writings of one ontology must share."""
    from rdflib import Graph, Literal, OWL, XSD
    g = Graph().parse(data=turtle, format="turtle")
    notes = oo.notes_of_the_tool(g)
    out = Graph()
    for s, p, o in g:
        if str(s).startswith(ERB) or str(p).startswith(ERB) or (s, p, o) in notes:
            continue
        if isinstance(o, Literal) and o.datatype is None and o.language is None:
            o = Literal(str(o), datatype=XSD.string)
        out.add((s, p, o))
    for s, o in list(out.subject_objects(OWL.inverseOf)):       # "P inverse of Q" and "Q inverse of P" say one thing
        out.add((o, OWL.inverseOf, s))
    return out


def reasoner(stored: Path, tables: Path) -> dict:
    import owlrl
    from rdflib import Graph, OWL, RDF, URIRef
    from rdflib.compare import graph_diff, isomorphic, to_isomorphic
    first = rto.forms(json.loads(stored.read_text(encoding="utf-8")), "world")["world.ttl"]
    model = json.loads(tables.read_text(encoding="utf-8"))
    back = rto.forms(json.loads(json.dumps(model)), "world")["world.ttl"]
    a, b = without_notes(first), without_notes(back)
    same = isomorphic(a, b)
    differences = []
    if not same:
        _, only_stored, only_tables = graph_diff(to_isomorphic(a), to_isomorphic(b))
        differences = [f"only the stored rulebook's: {' '.join(local(x) for x in t)}" for t in sorted(only_stored)[:8]] \
            + [f"only the tables': {' '.join(local(x) for x in t)}" for t in sorted(only_tables)[:8]]
    # What a reasoner concludes is asked of the ontology the world HOLDS: a kind switched out of it (Properties.IsOutOfOntology, Things.IsOutOfOntology: a
    # world that uses isDescendantOf and not isAncestorOf, no grandparent) goes with its facts and every axiom naming it, as the tables hold it (every rule
    # is on in the rows handed here, so `switched` leaves no axiom out). The ontology compared above is the whole file, which says neither switch.
    held = oo.to_owl(json.loads(stored.read_text(encoding="utf-8")), switched=True)
    g = Graph().parse(data=held, format="turtle")
    owlrl.DeductiveClosure(owlrl.OWLRL_Semantics).expand(g)
    ids = {r["IndividualId"] for r in model["Individuals"]["data"]}
    sources = model["ERBFactSources"]["data"]
    props = {r["Term"] for r in sources if r["Kind"] == "link"}
    classes = {r["Term"] for r in sources if r["Kind"] == "class"}
    links = sorted({(local(p), local(s), local(o)) for s, p, o in g
                    if isinstance(o, URIRef) and p != RDF.type and local(p) in props and local(s) in ids and local(o) in ids})
    members = sorted({(local(c), local(i)) for i, c in g.subject_objects(RDF.type) if local(c) in classes and local(i) in ids})
    # (how many classes the tables' file defines: the comparison above is of two files that say the definitions)
    # (a class a chain begins from or goes through is also the equivalent of "is this C itself", a hasSelf restriction: that says how the chain is
    # written, and defines nothing)
    rolified = lambda r: (r, OWL.hasSelf, None) in b
    defined_in_the_tables = sorted({local(c) for c, r in b.subject_objects(OWL.equivalentClass) if isinstance(c, URIRef) and not rolified(r)})
    return {"links": links, "classes": members, "sameOntology": same, "differences": differences, "triples": len(a), "defined": defined_in_the_tables}


def defined(stored: Path, without_distinct: bool) -> dict:
    import re
    sys.path.insert(0, str(RUNTIME.parents[1]))
    import owl_reasoner
    doc = json.loads(stored.read_text(encoding="utf-8"))
    _, _, left_out = oo.defined_by_rows(doc)
    names = [r["ClassDefinitionId"] for r in doc["ClassDefinitions"]["data"]]
    turtle = oo.to_owl(doc, definitions=True)

    def members(text: str):
        answer = owl_reasoner.reason(text)
        if not answer["ran"]:
            return answer
        if not answer["consistent"]:
            raise SystemExit("HermiT says the world with its definitions is inconsistent")
        return {name: sorted({local(s) for s, p, o in answer["assertions"] if local(o) == name and p.endswith("#type")}) for name in names}

    classes = members(turtle)
    if isinstance(classes, dict) and classes.get("ran") is False:
        return classes
    out = {"ran": True, "classes": classes, "leftOut": left_out, "distinct": "owl:AllDifferent" in turtle}
    if without_distinct:
        plain, cut = re.subn(r"\[\] a owl:AllDifferent ;\n\s+owl:distinctMembers \([^)]*\) \.\n", "", turtle)
        if cut != 1:
            raise SystemExit("the world's OWL with its definitions declares no individuals distinct: nothing to take away")
        out["withoutDistinct"] = members(plain)
    return out


def expressions(world: Path, probes: list) -> dict:
    from rdflib import Graph, OWL, RDF, URIRef
    sys.path.insert(0, str(RUNTIME.parents[1]))
    import owl_reasoner
    turtle = world.read_text(encoding="utf-8")
    g = Graph().parse(data=turtle, format="turtle")
    iri = {local(c): str(c) for c in g.subjects(RDF.type, OWL.Class) if isinstance(c, URIRef)}
    missing = [c for c in probes if c not in iri]
    if missing:
        raise SystemExit(f"the world's OWL has no class {', '.join(missing)} to ask the complement of")
    owl = "http://www.w3.org/2002/07/owl#"
    asked = turtle + "".join(f"\n<{iri[c][:-len(c)]}ProbeNot{c}> a <{owl}Class> ; <{owl}equivalentClass> [ a <{owl}Class> ; <{owl}complementOf> <{iri[c]}> ] .\n"
                             for c in probes)
    answer = owl_reasoner.reason(asked)
    if not answer["ran"]:
        return answer
    out = {"ran": True, "consistent": answer["consistent"], "unsatisfiable": sorted(local(c) for c in answer.get("unsatisfiable", [])),
           "classes": {}, "provenNot": {c: [] for c in probes}}
    for s, p, o in answer["assertions"]:
        if not p.endswith("#type"):
            continue
        name = local(o)
        if name.startswith("ProbeNot") and name[len("ProbeNot"):] in out["provenNot"]:
            out["provenNot"][name[len("ProbeNot"):]].append(local(s))
        else:
            out["classes"].setdefault(name, []).append(local(s))
    for held in (out["classes"], out["provenNot"]):
        for name in held:
            held[name].sort()
    return out


def main(argv: list) -> int:
    if len(argv) in (2, 4) and argv[0] == "expressions" and (len(argv) == 2 or argv[2] == "--probe"):
        print(json.dumps(expressions(Path(argv[1]), [c for c in (argv[3].split(",") if len(argv) == 4 else []) if c])))
        return 0
    if len(argv) in (2, 3) and argv[0] == "defined":
        print(json.dumps(defined(Path(argv[1]), "--also-without-distinct" in argv[2:])))
        return 0
    if len(argv) == 3 and argv[0] == "tables":
        model = otr.to_rulebook(Path(argv[1]), reasoning=True, self_links=False, property_switches=True)
        Path(argv[2]).write_text(rulebook_layout.format_document(model), encoding="utf-8")
        return 0
    if len(argv) == 3 and argv[0] == "reasoner":
        print(json.dumps(reasoner(Path(argv[1]), Path(argv[2]))))
        return 0
    raise SystemExit(__doc__)


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
