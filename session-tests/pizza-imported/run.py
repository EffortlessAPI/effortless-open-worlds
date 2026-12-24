#!/usr/bin/env python3
"""The published Pizza ontology through the GENERIC path, with nothing modelled by hand, against HermiT.

    python3 pizza-imported/run.py

`pizza/` writes a rulebook for Pizza by hand. This test writes none: the published file goes through the catalog's
own tools, and the script only runs them, reads what they wrote, and compares.

1. Round trip. pizza.owl (RDF/XML) is parsed by rdflib and written as Turtle (the same graph, checked), then
   `ontology-to-rulebook` takes it in and `rulebook-to-ontology` writes it back. The two graphs are compared triple for
   triple, and HermiT classifies both files.
2. What the rulebook concludes. The Turtle goes through the reasoning path the project's `worldtables` step uses
   (`rulebook-to-ontology -p direction=to-rulebook -p reasoning=true -p self_links=false -p property_switches=true`),
   is computed by `compile-rulebook` (and, for the second variant, by the generated TypeScript), and its rows are read
   for the 253 pizza and 192 topping questions of `pizza/run.py`, whose question lists and HermiT answer key this
   script imports.
   a. As published. The file has five individuals (the countries) and no pizza or topping individual, and the
      rulebook's reasoning is over individuals: no row can carry a pizza question.
   b. With one prototype individual per named class: `prototype_C rdf:type C`, nothing else, added to the Turtle by
      the script (the only thing it adds). That C is a subclass of D exactly when a fresh individual stated to be a C
      only is entailed to be a D (for a satisfiable C; an unsatisfiable C is a subclass of everything), so the
      prototype's row answers "is C under D?" with what the rulebook concludes for it. The rows have no links, so no
      row reads another, and one rulebook holds them all. A rulebook concludes TRUE or nothing: a question it does
      not conclude is "not known", never "no".
3. Why. Every logical axiom of the published file, by OWL construct, with what the tool did with it (held in its
   tables, kept as a row, kept as Turtle; read by a formula or not), and for each question HermiT answers yes and the
   rulebook does not, the construct that would have to be read.

HermiT is the answer key: nothing it says goes into a rulebook.
"""

from __future__ import annotations

import collections
import datetime
import hashlib
import importlib.util
import json
import re
import shutil
import subprocess
import sys
import tempfile
import time
from pathlib import Path

HERE = Path(__file__).resolve().parent
sys.path.insert(0, str(HERE.parent / "lib"))
import erb  # noqa: E402

_spec = importlib.util.spec_from_file_location("pizza_by_hand", HERE.parent / "pizza" / "run.py")
hand = importlib.util.module_from_spec(_spec)
_spec.loader.exec_module(hand)

OUT = HERE / "generated"          # rebuilt on every run, not committed (.gitignore)
PROTOTYPE = "prototype_"
REASONING_PARAMS = ["-p", "direction=to-rulebook", "-p", "reasoning=true", "-p", "self_links=false",
                    "-p", "property_switches=true"]     # the project's worldtables step, exactly

OWL = "http://www.w3.org/2002/07/owl#"
RDFS = "http://www.w3.org/2000/01/rdf-schema#"
RDF = "http://www.w3.org/1999/02/22-rdf-syntax-ns#"
PROV = "http://www.w3.org/ns/prov#"


# ---------------------------------------------------------------- the published file

def download() -> Path:
    """The same pinned file `pizza/run.py` reads, downloaded into this folder and checked by its hash."""
    path = OUT / "pizza.owl"
    if not path.exists():
        run = subprocess.run(["curl", "-sSfL", "-o", str(path), hand.URL], capture_output=True, text=True, timeout=300)
        if run.returncode != 0:
            raise SystemExit(f"Could not download {hand.URL}:\n{run.stderr}")
    digest = hashlib.sha256(path.read_bytes()).hexdigest()
    if digest != hand.SHA256:
        raise SystemExit(f"{path} is not the published file (sha256 {digest}).")
    return path


def as_turtle(published: Path) -> tuple[Path, dict]:
    import rdflib
    from rdflib.compare import isomorphic
    xml = rdflib.Graph().parse(str(published), format="xml")
    path = OUT / "pizza.ttl"
    xml.serialize(str(path), format="turtle")
    again = rdflib.Graph().parse(str(path), format="turtle")
    if not isomorphic(xml, again):
        raise SystemExit("rdflib's Turtle of pizza.owl is not the same graph")
    return path, {"triples": len(xml), "same_graph_as_rdf_xml": True}


# ---------------------------------------------------------------- the catalog tools

def run_tool(tool: str, source: Path, params=(), timeout=1800) -> dict[str, Path]:
    """Run one catalog tool on `source` in a temporary project; copy every file it wrote into OUT. {name: path}."""
    cli = shutil.which("effortless")
    if not cli:
        raise SystemExit("The effortless CLI is not installed: npm install -g @effortlessapi/cli")
    with tempfile.TemporaryDirectory(prefix="erb-pizza-imported-") as tmp:
        work = Path(tmp)
        subprocess.run([cli, "-init"], cwd=work, capture_output=True, text=True, timeout=600)
        if not (work / "effortless.json").exists():
            raise SystemExit("effortless -init made no project")
        tool_dir = work / "step"
        tool_dir.mkdir()
        shutil.copy(source, tool_dir / source.name)
        before = set(p.name for p in tool_dir.iterdir())
        run = subprocess.run([cli, tool, "-i", source.name, *params, "-waitTimeout", str(timeout * 1000)],
                             cwd=tool_dir, capture_output=True, text=True, timeout=timeout + 120)
        erb._note_version(run.stdout)
        written = {p.name: p for p in tool_dir.iterdir() if p.is_file() and p.name not in before}
        if run.returncode != 0 or not written:
            raise SystemExit(f"{tool} {source.name} failed (exit {run.returncode}):\n{run.stdout[-3000:]}\n{run.stderr[-3000:]}")
        out = {}
        for name, path in written.items():
            shutil.copy(path, OUT / name)
            out[name] = OUT / name
        return out


# ---------------------------------------------------------------- graphs as statements

ANNOTATIONS = {RDFS + "label", RDFS + "comment", OWL + "versionInfo", OWL + "versionIRI", RDFS + "seeAlso"}
CONSTRUCTS = {OWL + k: k for k in ("someValuesFrom", "allValuesFrom", "hasValue", "unionOf", "intersectionOf",
                                    "complementOf", "oneOf", "minCardinality", "maxCardinality", "cardinality",
                                    "minQualifiedCardinality", "maxQualifiedCardinality", "qualifiedCardinality",
                                    "inverseOf", "hasSelf", "distinctMembers", "members")}


class Statements:
    """A graph as statements: a triple whose subject is named, or a blank-node axiom nothing points at, with every
    blank node written out as the tree it is (RDF lists in their order, or as sets)."""

    def __init__(self, graph, namespace: str):
        self.g, self.ns = graph, namespace

    def name(self, node) -> str:
        from rdflib import Literal
        if isinstance(node, Literal):
            return node.n3()
        text = str(node)
        if text.startswith(self.ns):
            return text[len(self.ns):]
        for prefix, iri in (("owl:", OWL), ("rdfs:", RDFS), ("rdf:", RDF), ("prov:", PROV)):
            if text.startswith(iri):
                return prefix + text[len(iri):]
        return f"<{text}>"

    def items(self, node):
        from rdflib import RDF as R
        out = []
        while node != R.nil:
            out.append(self.g.value(node, R.first))
            node = self.g.value(node, R.rest)
            if node is None:
                return None
        return out

    def render(self, node, ordered=True) -> str:
        from rdflib import BNode, RDF as R
        if isinstance(node, BNode):
            if (node, R.first, None) in self.g:
                listed = self.items(node)
                if listed is not None:
                    parts = [self.render(i, ordered) for i in listed]
                    return "(" + " ".join(parts if ordered else sorted(parts)) + ")"
            return "[" + "; ".join(sorted(f"{self.render(p, ordered)} {self.render(o, ordered)}"
                                          for p, o in self.g.predicate_objects(node))) + "]"
        return self.name(node)

    def roots(self):
        from rdflib import BNode
        pointed = {o for o in self.g.objects() if isinstance(o, BNode)}
        return [(s, p, o) for s, p, o in self.g if not (isinstance(s, BNode) and s in pointed)]

    def counter(self, ordered=True) -> collections.Counter:
        return collections.Counter(" ".join(self.render(x, ordered) for x in t) for t in self.roots())

    def constructs(self, node) -> set:
        from rdflib import BNode
        found = set()
        if isinstance(node, BNode):
            for p, o in self.g.predicate_objects(node):
                if str(p) in CONSTRUCTS:
                    found.add(CONSTRUCTS[str(p)])
                found |= self.constructs(o)
            # the members of an RDF list
            listed = self.items(node) if (node, None, None) in self.g else None
            for item in listed or []:
                found |= self.constructs(item)
        return found


# ---------------------------------------------------------------- 1. the round trip

def round_trip(turtle: Path, namespace: str) -> tuple[dict, Path, Path]:
    import rdflib
    from rdflib.compare import graph_diff, to_isomorphic
    imported = run_tool("ontology-to-rulebook", turtle)["pizza.rulebook.json"]
    imported = imported.rename(OUT / "pizza-imported-rulebook.json")
    back = run_tool("rulebook-to-ontology", imported)["pizza-imported-rulebook.ttl"]
    a, b = rdflib.Graph().parse(str(turtle)), rdflib.Graph().parse(str(back))
    both, only_a, only_b = graph_diff(to_isomorphic(a), to_isomorphic(b))

    sa, sb = Statements(a, namespace), Statements(b, namespace)
    lost, added = sa.counter() - sb.counter(), sb.counter() - sa.counter()
    lost_u, added_u = sa.counter(False) - sb.counter(False), sb.counter(False) - sa.counter(False)
    reordered_lists = sorted((lost - lost_u).elements())

    def strip_lang(text):
        return re.sub(r'(".*")@[a-zA-Z-]+$', r"\1", text, flags=re.S)

    remaining_lost, remaining_added = collections.Counter(lost_u), collections.Counter(added_u)
    language = []
    for statement in sorted(lost_u.elements()):
        plain = strip_lang(statement)
        if plain != statement and remaining_added[plain] > 0:
            language.append(statement)
            remaining_lost[statement] -= 1
            remaining_added[plain] -= 1
    remaining_lost, remaining_added = +remaining_lost, +remaining_added
    onto = sa.name(next(iter(a.subjects(rdflib.RDF.type, rdflib.OWL.Ontology))))
    header_lost = sorted(s for s in remaining_lost.elements() if s.startswith(onto + " "))
    header_added = sorted(s for s in remaining_added.elements() if s.startswith(onto + " "))
    provenance = sorted(s for s in remaining_added.elements()
                        if " prov:wasDerivedFrom " in s or s.startswith(("prov:", "rulebook/")))
    other_lost = sorted(s for s in remaining_lost.elements() if s not in header_lost)
    other_added = sorted(s for s in remaining_added.elements() if s not in header_added and s not in provenance)

    # Each class's provenance should name its own type field (Individuals.Is<Class>).
    def own_field(term):
        return f"rulebook/ERBFields/Individuals.Is{term[:1].upper()}{term[1:]}"
    misattributed = []
    for s in provenance:
        m = re.fullmatch(r"(\w+) prov:wasDerivedFrom (rulebook/ERBFields/Individuals\.\w+)", s)
        if m and m.group(2) != own_field(m.group(1)) \
                and (rdflib.URIRef(namespace + m.group(1)), rdflib.RDF.type, rdflib.OWL.Class) in a:
            misattributed.append(f"{m.group(1)} prov:wasDerivedFrom {m.group(2)}")

    fields = {r["ERBFieldId"]: r for r in json.loads(imported.read_text(encoding="utf-8"))["ERBFields"]["data"]}
    listed_by_named_row = [x for x in misattributed
                           if x.split()[0] in [c.strip() for c in (fields.get(x.split("rulebook/ERBFields/")[1], {}).get("DisjointClasses") or "").split(",")]]
    result = {
        "imported_rulebook": imported.name,
        "written_back": back.name,
        "triples": {"published": len(a), "written_back": len(b), "in_both": len(both),
                    "only_in_published": len(only_a), "only_in_written_back": len(only_b),
                    "same_graph": len(only_a) == 0 and len(only_b) == 0},
        "statements": {
            "note": "A statement is a triple with a named subject, or a blank-node axiom nothing points at, with its "
                    "blank nodes written out as the tree they are. Every differing triple is in one of these.",
            "published": sum(sa.counter().values()), "written_back": sum(sb.counter().values()),
            "only_in_published": sum(lost.values()), "only_in_written_back": sum(added.values()),
            "language_tag_dropped": {"count": len(language), "statements": language},
            "rdf_list_in_another_order": {"count": len(reordered_lists), "published": reordered_lists,
                                          "written_back": sorted((added - added_u).elements())},
            "ontology_header": {"published": header_lost, "written_back": header_added},
            "tool_provenance_added": {"count": len(provenance),
                                      "class_named_with_another_class_field": misattributed,
                                      "of_which_the_named_row_lists_the_class_in_DisjointClasses": len(listed_by_named_row),
                                      "statements": provenance},
            "other_only_in_published": other_lost,
            "other_only_in_written_back": other_added,
        },
    }
    return result, imported, back


# ---------------------------------------------------------------- HermiT

def hermit_taxonomy(ontology: Path, namespace: str, classes: list) -> tuple[set, set, set]:
    """(named classes, every (sub, super) pair between named classes HermiT entails, unsatisfiable classes)."""
    out = erb.hermit(["-c"], ontology)
    nothing = OWL + "Nothing"
    edges = collections.defaultdict(set)
    for line in out.splitlines():
        line = line.strip()
        iris = re.findall(r"<([^>]+)>", line)
        if not line:
            continue
        if line.startswith("SubClassOf(") and len(iris) == 2:
            edges[iris[0]].add(iris[1])
        elif line.startswith("EquivalentClasses(") and len(iris) >= 2:
            for x in iris:
                edges[x] |= {y for y in iris if y != x}
        else:
            raise SystemExit(f"HermiT's taxonomy has a line this script does not read: {line}")
    named = {namespace + c for c in classes}
    unsat = {c for c in named if nothing in edges.get(c, ())}

    def above(c):
        seen, todo = set(), [c]
        while todo:
            for y in edges.get(todo.pop(), ()):
                if y not in seen:
                    seen.add(y)
                    todo.append(y)
        return seen
    short = lambda i: i[len(namespace):]  # noqa: E731
    pairs = set()
    for c in named:
        supers = named if c in unsat else above(c)
        pairs |= {(short(c), short(d)) for d in supers if d in named} | {(short(c), short(c))}   # every class is under itself
    return {short(c) for c in named}, pairs, {short(c) for c in unsat}


def all_classes(turtle: Path, namespace: str) -> list:
    import rdflib
    g = rdflib.Graph().parse(str(turtle))
    return sorted(str(c)[len(namespace):] for c in g.subjects(rdflib.RDF.type, rdflib.OWL.Class)
                  if isinstance(c, rdflib.URIRef) and str(c).startswith(namespace))


# ---------------------------------------------------------------- 2. what the rulebook concludes

def with_prototypes(turtle: Path, namespace: str, classes: list) -> Path:
    import rdflib
    g = rdflib.Graph().parse(str(turtle))
    for c in classes:
        g.add((rdflib.URIRef(namespace + PROTOTYPE + c), rdflib.RDF.type, rdflib.URIRef(namespace + c)))
    path = OUT / "pizza-with-prototypes.ttl"
    g.serialize(str(path), format="turtle")
    return path


def concluded(compiled: dict) -> tuple[dict, dict]:
    """({individual: set of classes its row holds TRUE}, {individual: [disjoint-class checks that fire]})."""
    checks = [r for r in compiled["ERBCheckSources"]["data"] if r["TableName"] == "Individuals"]
    rows, fired = {}, {}
    # Where each class's facts are, as the tool says it (ERBFactSources: Kind class, HoldsField on Individuals).
    erb_fields = {r["HoldsField"]: r["Term"] for r in compiled["ERBFactSources"]["data"]
                  if r.get("Kind") == "class" and r.get("TableName") == "Individuals"}
    if not erb_fields:
        raise SystemExit("The rulebook's ERBFactSources name no class")
    for row in compiled["Individuals"]["data"]:
        rows[row["IndividualId"]] = {erb_fields[f] for f in erb_fields if row.get(f) is True}
        fired[row["IndividualId"]] = sorted(c["Terms"] for c in checks if row.get(c["FlagField"]) is True)
    return rows, fired


def tally(questions, rulebook_says, hermit_says, why=None):
    entailed = [q for q in questions if hermit_says[q]]
    concluded_ = [q for q in questions if rulebook_says[q]]
    unsound = [q for q in concluded_ if not hermit_says[q]]
    not_known = [q for q in entailed if not rulebook_says[q]]
    return {
        "questions": len(questions),
        "entailed_by_hermit": len(entailed),
        "not_entailed_by_hermit": len(questions) - len(entailed),
        "concluded_by_rulebook": len(concluded_),
        "concluded_and_entailed": len(concluded_) - len(unsound),
        "entailed_but_not_known_to_rulebook": len(not_known),
        "concluded_but_not_entailed_UNSOUND": [f"{a} SubClassOf {b}" for a, b in unsound],
        "same_answer_as_hermit": len(questions) - len(unsound) - len(not_known),
        "not_known": [{"question": f"{a} SubClassOf {b}", **(why(a, b) if why else {})} for a, b in not_known],
    }


# ---------------------------------------------------------------- 3. the constructs

def axiom_kind(p: str, o, s_graph: Statements) -> str:
    from rdflib import BNode
    local = s_graph.name(p)
    if isinstance(o, BNode):
        return f"{local} (expression: {'+'.join(sorted(s_graph.constructs(o))) or 'blank'})"
    return f"{local} {s_graph.name(o) if str(o).startswith((OWL, RDFS, RDF)) else '(named)'}"


def constructs_table(turtle: Path, imported: dict, reasoning_rb: dict, namespace: str) -> tuple[list, dict]:
    """Every logical axiom of the published file, by kind, with where the import put it and whether a formula reads it."""
    import rdflib
    g = rdflib.Graph().parse(str(turtle))
    st = Statements(g, namespace)

    kept = imported.get("ERBOntologyAxioms", {}).get("data", [])
    turtle_rows = [r for r in kept if r.get("Turtle")]
    kept_turtle = Statements(rdflib.Graph().parse(data="\n".join(r["Turtle"] for r in turtle_rows), format="nt"),
                             namespace).counter() if turtle_rows else collections.Counter()
    plain = collections.Counter()
    for r in kept:
        if r.get("Turtle") or r.get("ObjectIsLiteral"):
            continue
        name = lambda t: t[1:-1] if t.startswith("{") else st.name(rdflib.URIRef(t[1:-1]))  # noqa: E731
        plain[f"{name(r['Subject'])} {st.name(rdflib.URIRef(r['Predicate'][1:-1]))} {name(r['Object'])}"] += 1
    gaps = [r["Axiom"] for r in reasoning_rb["ERBReasoningGaps"]["data"]]
    gap_statements = set()
    for text in gaps:
        m = re.fullmatch(r"\{(\w+)\} <([^>]+)> (\{(\w+)\}|<([^>]+)>)", text)
        if m:
            obj = m.group(4) if m.group(4) else st.name(rdflib.URIRef(m.group(5)))
            gap_statements.add(f"{m.group(1)} {st.name(rdflib.URIRef(m.group(2)))} {obj}")
    by_definition = {f["name"][2:-len("ByDefinition")] for f in reasoning_rb["Individuals"]["schema"]
                     if f["name"].endswith("ByDefinition")}
    functional_gaps = {m.group(1) for t in gaps for m in [re.fullmatch(r"(\w+) is functional", t)] if m}

    held_rule = {"owl:disjointWith": "the Disjoint check (ERBFields DisjointClasses)",
                 "owl:inverseOf": "the Inverse rule (ERBTables InverseLabel)",
                 "rdfs:domain": "the Domain and range rule (ERBTables DomainClass)",
                 "rdfs:range": "the Domain and range rule (ERBTables RangeClass)",
                 "rdfs:subPropertyOf": "the Subproperty rule (ERBTables SubPropertyOf)",
                 "owl:FunctionalProperty": "held (ERBTables IsFunctional); no formula concludes sameness (ERBReasoningGaps)",
                 "owl:TransitiveProperty": "the Transitive rule (ERBTables IsTransitive, a closure field)",
                 "owl:AllDifferent": "__meta__ unique_names (a count of distinct individuals may be written)"}
    rows, by_kind = [], collections.defaultdict(lambda: collections.Counter())
    examples = collections.defaultdict(list)
    for s, p, o in st.roots():
        if str(p) in ANNOTATIONS or str(p).startswith("http://purl.org/dc/") or str(p).startswith("http://www.w3.org/2004/02/skos/"):
            continue
        if str(p) == RDF + "type" and str(o) in (OWL + "Class", OWL + "ObjectProperty", OWL + "DatatypeProperty",
                                               OWL + "Ontology", OWL + "AnnotationProperty", OWL + "NamedIndividual"):
            continue
        if isinstance(s, rdflib.BNode) and str(p) == RDF + "type":
            continue        # a blank-node axiom (owl:AllDifferent) is counted once, by its other triple
        text = " ".join(st.render(x) for x in (s, p, o))
        if isinstance(s, rdflib.BNode):
            kind = f"{st.name(g.value(s, rdflib.RDF.type))} axiom"
        else:
            kind = axiom_kind(p, o, st)
            if str(p) == RDF + "type" and not str(o).startswith(OWL):
                kind = "rdf:type (an individual's class)"
        if kept_turtle[text]:
            if str(p) == OWL + "equivalentClass" and st.name(s) in by_definition:
                treatment = f"kept as Turtle; read as a definition (Is<Class>ByDefinition)"
            else:
                treatment = "kept as Turtle; no formula reads it"
        elif plain[text]:
            treatment = ("kept as a row; no formula reads it (ERBReasoningGaps)" if text in gap_statements
                         else "kept as a row; read by a rule")
        else:
            key = st.name(o) if str(p) == RDF + "type" else st.name(p)
            if isinstance(s, rdflib.BNode):
                key = st.name(g.value(s, rdflib.RDF.type))
            if kind.startswith("rdf:type (an individual"):
                treatment = "held in the tables (Individuals Is<Class>, stated)"
            elif key == "owl:FunctionalProperty" and st.name(s) in functional_gaps:
                treatment = "held in the tables; " + held_rule[key]
            elif key in held_rule:
                treatment = "held in the tables; read by " + held_rule[key]
            else:
                treatment = "held in the tables"
        by_kind[kind][treatment] += 1
        if len(examples[(kind, treatment)]) < 4:
            examples[(kind, treatment)].append(text if len(text) < 160 else text[:157] + "...")
        rows.append({"statement": text, "kind": kind, "treatment": treatment})
    table = [{"kind": kind, "axioms": sum(t.values()),
              "treatment": [{"what_the_tool_does": tr, "axioms": n, "examples": examples[(kind, tr)]}
                            for tr, n in sorted(t.items())]}
             for kind, t in sorted(by_kind.items(), key=lambda kv: -sum(kv[1].values()))]
    return table, {"rows": rows, "by_definition": sorted(by_definition)}


def describe_classes(turtle: Path, namespace: str) -> dict:
    """For each named class: the constructs of its definition (owl:equivalentClass) and of its SubClassOf expressions."""
    import rdflib
    g = rdflib.Graph().parse(str(turtle))
    st = Statements(g, namespace)
    out = {}
    for c in g.subjects(rdflib.RDF.type, rdflib.OWL.Class):
        if not isinstance(c, rdflib.URIRef) or not str(c).startswith(namespace):
            continue
        definition = set()
        for o in g.objects(c, rdflib.OWL.equivalentClass):
            definition |= st.constructs(o) if isinstance(o, rdflib.BNode) else {"named class"}
        described = set()
        for o in g.objects(c, rdflib.RDFS.subClassOf):
            if isinstance(o, rdflib.BNode):
                described |= st.constructs(o)
        out[st.name(c)] = {"definition": sorted(definition), "described_by": sorted(described)}
    return out


# ---------------------------------------------------------------- main

def main():
    started = time.time()
    OUT.mkdir(exist_ok=True)
    published = download()
    turtle, conversion = as_turtle(published)
    import rdflib
    g = rdflib.Graph().parse(str(turtle))
    onto = next(iter(g.subjects(rdflib.RDF.type, rdflib.OWL.Ontology)))
    namespace = str(onto).rstrip("#/") + "#"

    # The questions and HermiT's answers, exactly as pizza/run.py asks them.
    ax = hand.read_axioms(published)
    pizzas = list(ax["pizzas"])
    toppings = [t for t in ax["toppings"] if t != "PizzaTopping"]
    pizza_q = [(p, d) for p in pizzas for d in hand.PIZZA_CLASSES]
    topping_q = [(t, d) for t in toppings for d in hand.TOPPING_CLASSES]
    questions = pizza_q + topping_q
    probes = OUT / "pizza-with-probes.owl"
    hand.write_probes(published, probes, questions)
    probe_unsat = erb.hermit_unsatisfiable(probes)
    hermit_says = {q: f"probe__{q[0]}__{q[1]}" in probe_unsat for q in questions}

    # ---- 1. round trip
    trip, imported_path, back = round_trip(turtle, namespace)
    classes = all_classes(turtle, namespace)
    classes_pub, pairs_pub, unsat_pub = hermit_taxonomy(published, namespace, classes)
    classes_back, pairs_back, unsat_back = hermit_taxonomy(back, namespace, all_classes(back, namespace))
    trip["hermit"] = {
        "named_classes": {"published": len(classes_pub), "written_back": len(classes_back),
                          "only_in_published": sorted(classes_pub - classes_back),
                          "only_in_written_back": sorted(classes_back - classes_pub)},
        "subsumptions_between_named_classes": {"published": len(pairs_pub), "written_back": len(pairs_back),
                                               "only_in_published": sorted(f"{a} SubClassOf {b}" for a, b in pairs_pub - pairs_back),
                                               "only_in_written_back": sorted(f"{a} SubClassOf {b}" for a, b in pairs_back - pairs_pub)},
        "unsatisfiable": {"published": sorted(unsat_pub), "written_back": sorted(unsat_back)},
        "same_classification": pairs_pub == pairs_back and unsat_pub == unsat_back,
        "the_445_questions_on_the_written_back_file": {
            "agree_with_published": sum(((a, b) in pairs_back) == hermit_says[(a, b)] for a, b in questions),
            "questions": len(questions)},
    }
    key_check = sum(((a, b) in pairs_pub) == hermit_says[(a, b)] for a, b in questions)
    if key_check != len(questions):
        raise SystemExit(f"HermiT's classification and its probe answers disagree on {len(questions) - key_check} questions: "
                         + str([(q, hermit_says[q]) for q in questions if (q in pairs_pub) != hermit_says[q]]))

    imported = json.loads(imported_path.read_text(encoding="utf-8"))
    trip["imported_rulebook_tables"] = {k: len(v["data"]) for k, v in imported.items() if isinstance(v, dict) and "schema" in v}
    trip["kept_in_ERBOntologyAxioms"] = {
        "rows_of_one_triple": sum(1 for r in imported.get("ERBOntologyAxioms", {}).get("data", []) if not r.get("Turtle")),
        "triples_kept_as_turtle": sum(len([l for l in r["Turtle"].splitlines() if l.strip()])
                                      for r in imported.get("ERBOntologyAxioms", {}).get("data", []) if r.get("Turtle"))}

    # ---- 2a. as published: the reasoning path, computed
    plain_rb_path = run_tool("rulebook-to-ontology", turtle, REASONING_PARAMS)["pizza.rulebook.json"]
    plain_rb_path = plain_rb_path.rename(OUT / "pizza-reasoning-rulebook.json")
    plain_rb = json.loads(plain_rb_path.read_text(encoding="utf-8"))
    plain_compiled = erb.compile_rulebook(plain_rb_path, OUT / "pizza-reasoning-rulebook.compiled.json")
    plain_rows, plain_fired = concluded(plain_compiled)
    no_row = lambda a, b: False  # noqa: E731
    as_published = {
        "individuals": sorted(plain_rows),
        "classes_each_individual_is_concluded_to_be": {k: sorted(v) for k, v in plain_rows.items()},
        "note": "No row of the rulebook is a pizza or a topping, so none of the questions has a row to be answered "
                "on: every one HermiT answers yes is not known to the rulebook.",
        "pizza_classifications": tally(pizza_q, {q: no_row(*q) for q in pizza_q}, hermit_says),
        "topping_classifications": tally(topping_q, {q: no_row(*q) for q in topping_q}, hermit_says),
        "unsatisfiable": {"rulebook": [], "hermit": sorted(unsat_pub)},
        "reasoning_row": {k: plain_compiled["Reasoning"]["data"][0].get(k)
                          for k in ("CountOfStatedFacts", "CountOfConclusions", "CountOfContradictions", "IsConsistent")},
    }
    for part in ("pizza_classifications", "topping_classifications"):
        as_published[part]["not_known"] = len(as_published[part]["not_known"])   # every entailed one; listed below for 2b

    # ---- 2b. one prototype individual per named class
    proto_ttl = with_prototypes(turtle, namespace, classes)
    proto_path = run_tool("rulebook-to-ontology", proto_ttl, REASONING_PARAMS)["pizza-with-prototypes.rulebook.json"]
    proto_path = proto_path.rename(OUT / "pizza-prototypes-rulebook.json")
    proto_rb = json.loads(proto_path.read_text(encoding="utf-8"))
    proto_compiled = erb.compile_rulebook(proto_path, OUT / "pizza-prototypes-rulebook.compiled.json")
    typescript = erb.typescript_check(proto_path, proto_compiled)
    proto_rows, proto_fired = concluded(proto_compiled)
    is_ = lambda a, b: b in proto_rows[PROTOTYPE + a]  # noqa: E731

    described = describe_classes(turtle, namespace)
    table, construct_rows = constructs_table(turtle, imported, proto_rb, namespace)
    read_definitions = set(construct_rows["by_definition"])
    read_as_published = {f["name"][2:-len("ByDefinition")] for f in plain_rb["Individuals"]["schema"]
                         if f["name"].endswith("ByDefinition")}
    gap_reason = {m.group(1): r["Why"] for r in proto_rb["ERBReasoningGaps"]["data"]
                  for m in [re.fullmatch(r"(\w+) is defined \(owl:equivalentClass\)", r["Axiom"])] if m}

    def why(c, d):
        if c in unsat_pub:
            flagged = bool(proto_fired[PROTOTYPE + c])
            return {"because": f"{c} is unsatisfiable, so it is under every class. The rulebook "
                               + ("flags the contradiction on its prototype (" + "; ".join(proto_fired[PROTOTYPE + c]) + ")"
                                  if flagged else "finds no contradiction on its prototype")
                               + " and concludes no class from a contradiction.",
                    "construct": "unsatisfiable subject" + (" (contradiction flagged)" if flagged else " (not found)")}
        dd, cc = described[d]["definition"], described[c]["described_by"]
        if dd and d not in read_definitions:
            return {"because": f"{d}'s definition is kept as Turtle and no formula reads it ({' + '.join(dd)})"
                               + (f"; the tool says: {gap_reason[d]}" if d in gap_reason else "") + ".",
                    "construct": f"definition of {d}: {' + '.join(dd)}"}
        if d in read_definitions:
            needed = [k for k in ("someValuesFrom", "hasValue", "minCardinality") if k in dd]
            return {"because": f"{d}'s definition is a formula over links between individuals ({' + '.join(needed)}). "
                               f"What would make a member of {c} meet it is said of the class, as SubClassOf "
                               f"restrictions ({' + '.join(cc) or 'none'}), kept as Turtle: no row stands for the "
                               f"anonymous filler, so the formula has no link to count.",
                    "construct": f"{' + '.join(needed)} in the subject's SubClassOf, kept as Turtle (the definition of {d} is read)"}
        return {"because": f"{d} is not defined; the subsumption comes through axioms no formula reads "
                           f"({c} is described by {' + '.join(cc) or 'nothing'}).",
                "construct": "other"}

    pizza_t = tally(pizza_q, {q: is_(*q) for q in pizza_q}, hermit_says, why)
    topping_t = tally(topping_q, {q: is_(*q) for q in topping_q}, hermit_says, why)
    every_pair = [(a, b) for a in classes for b in classes if a != b]
    pair_t = tally(every_pair, {q: is_(*q) for q in every_pair}, {q: q in pairs_pub for q in every_pair})
    pair_t["not_known"] = [x["question"] for x in pair_t["not_known"]]
    rule_unsat = sorted(c for c in classes if proto_fired[PROTOTYPE + c])
    by_construct = collections.Counter(x["construct"] for x in pizza_t["not_known"] + topping_t["not_known"])

    prototypes = {
        "prototype_individuals": len(classes),
        "why_this_is_sound": "C SubClassOf D holds exactly when a fresh individual stated to be a C, and nothing else, "
                             "is entailed to be a D (or C is unsatisfiable). The prototype rows have no links, so each "
                             "row's answer is its own. The answer key is still HermiT on the published file, unchanged.",
        "pizza_classifications": pizza_t,
        "topping_classifications": topping_t,
        "every_ordered_pair_of_named_classes": pair_t,
        "unsatisfiable": {"rulebook_flags_a_contradiction_on": rule_unsat, "hermit": sorted(unsat_pub)},
        "not_known_by_construct": dict(by_construct.most_common()),
        "reasoning_row": {k: proto_compiled["Reasoning"]["data"][0].get(k)
                          for k in ("CountOfStatedFacts", "CountOfConclusions", "CountOfContradictions", "IsConsistent")},
        "second_engine": typescript,
        "rulebook": {"individuals_fields": len(proto_rb["Individuals"]["schema"]),
                     "rows": sum(len(v["data"]) for k, v in proto_rb.items() if isinstance(v, dict) and "schema" in v),
                     "derived_fields": erb.count_derived_fields(proto_rb),
                     "reasoning_gaps": [f"{r['Axiom']} | {r['Why']}" for r in proto_rb["ERBReasoningGaps"]["data"]]},
    }

    defined = {d: {"definition": described[d]["definition"],
                   "read_as_formula_as_published": d in read_as_published,
                   "read_as_formula_with_prototypes": d in read_definitions,
                   **({"why_not_with_prototypes": gap_reason[d]} if d in gap_reason else {})}
               for d in hand.PIZZA_CLASSES + hand.TOPPING_CLASSES}

    result = {
        "test": "The published Pizza ontology through the generic path (ontology-to-rulebook, reasoning=true), against HermiT",
        "run_on": datetime.date.today().isoformat(),
        "published_file": hand.URL,
        "published_file_sha256": hand.SHA256,
        "rdf_xml_to_turtle": conversion,
        "reasoner": f"HermiT {erb.hermit_version()}",
        "catalog_tools": dict(erb.TOOL_VERSIONS),
        "reasoning_parameters": " ".join(REASONING_PARAMS),
        "questions": {"pizza": len(pizza_q), "topping": len(topping_q),
                      "source": "the question lists of session-tests/pizza/run.py (23 named pizzas x 11 defined pizza "
                                "classes, 48 toppings x 4 topping classes), asked of HermiT the same way"},
        "1_round_trip": trip,
        "2a_reasoning_as_published": as_published,
        "2b_reasoning_with_one_prototype_per_class": prototypes,
        "3_the_question_classes": defined,
        "3_constructs": table,
        "seconds": round(time.time() - started),
    }
    erb.write_json(HERE / "results.json", result)

    r = trip
    print(f"round trip: {r['triples']['published']} triples -> {r['triples']['written_back']}; "
          f"{r['triples']['only_in_published']} only in the published, {r['triples']['only_in_written_back']} only in the written back")
    print(f"  HermiT: same classification {r['hermit']['same_classification']} "
          f"({r['hermit']['subsumptions_between_named_classes']['published']} subsumptions; unsatisfiable {r['hermit']['unsatisfiable']['written_back']})")
    for label, t in (("as published", as_published), ("with prototypes", prototypes)):
        p, tp = t["pizza_classifications"], t["topping_classifications"]
        print(f"{label}: pizzas {p['concluded_and_entailed']} of {p['entailed_by_hermit']} entailed concluded, "
              f"{len(p['concluded_but_not_entailed_UNSOUND'])} unsound; toppings {tp['concluded_and_entailed']} of "
              f"{tp['entailed_by_hermit']} entailed concluded, {len(tp['concluded_but_not_entailed_UNSOUND'])} unsound")
    print(f"  every pair: {pair_t['concluded_and_entailed']} of {pair_t['entailed_by_hermit']} concluded, "
          f"{len(pair_t['concluded_but_not_entailed_UNSOUND'])} unsound; unsatisfiable flagged {rule_unsat}, HermiT {sorted(unsat_pub)}")
    print(f"  TypeScript: {typescript['equal']} of {typescript['computed_cells']} cells equal")
    print(f"{result['seconds']} s")
    unsound = (pizza_t["concluded_but_not_entailed_UNSOUND"] or topping_t["concluded_but_not_entailed_UNSOUND"]
               or pair_t["concluded_but_not_entailed_UNSOUND"])
    return 1 if unsound or typescript["other_differences"] else 0


if __name__ == "__main__":
    sys.exit(main())
