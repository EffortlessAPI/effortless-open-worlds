"""Where this repository's own Python lives, for the build steps and tools in this folder.

app/platform/ holds the Python the app runs (the ontology form and its OWL writer, the live engines, the rulebook
layout, the database reset): this repository's own copy, with nothing read from outside it. Importing this module
puts its folders on sys.path and names this rulebook as the definition of the ontology form, as the app does.
"""
import os
import sys
from pathlib import Path

PROJECT = Path(__file__).resolve().parent.parent
PLATFORM = PROJECT / "app" / "platform"
RULEBOOK = PROJECT / "effortless-rulebook" / "effortless-rulebook.json"

for folder in ("orchestration", "scripts"):
    if str(PLATFORM / folder) not in sys.path:
        sys.path.insert(0, str(PLATFORM / folder))
os.environ.setdefault("ONTOLOGY_FORM_TEMPLATE", str(RULEBOOK))
