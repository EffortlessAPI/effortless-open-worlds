#!/usr/bin/env python3
"""The build step /ontology: the ontology as OWL 2 in Turtle, ontology/effortless-rulebook.ttl.

It is app/platform/orchestration/ontology_owl.py's `to_owl` on the stored rulebook, the same writer the app's
"Download the ontology as OWL" and tools/publish-namespace.py use. Like every `-exec` step it takes no arguments
(the CLI reads every token of an `-exec` line as one of its own options).
"""
import json
import sys

import platform_path as p
from ontology_owl import to_owl

if len(sys.argv) > 1:
    raise SystemExit("ontology-to-owl.py takes no arguments; it writes ontology/effortless-rulebook.ttl from the stored rulebook.")
target = p.PROJECT / "ontology" / "effortless-rulebook.ttl"
target.parent.mkdir(exist_ok=True)
target.write_text(to_owl(json.loads(p.RULEBOOK.read_text(encoding="utf-8"))), encoding="utf-8")
print(f"[ontology] {target.relative_to(p.PROJECT)}")
