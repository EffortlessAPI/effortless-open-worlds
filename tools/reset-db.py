#!/usr/bin/env python3
"""The build's database step: drop erb_<folder>, create it again and load it from postgres-bootstrap/.

It is app/platform/scripts/erb_project.py's `reset_db` on this repository: the tables effortless.json names under
keepAcrossDatabaseReset (the people, their worlds, every saved version, the sign-in's key) are copied out right
before the drop and put back right after the load. DATABASE_URL, when set, names the database to load in place of
erb_<folder>, and it is then reset in place, never dropped. It takes no arguments.
"""
import sys

import platform_path as p
from erb_project import reset_db

if len(sys.argv) > 1:
    raise SystemExit("reset-db.py takes no arguments; it resets this repository's database.")
if reset_db(p.PROJECT.name, p.PROJECT, print) is None:
    raise SystemExit("effortless.json has no enabled rulebook-to-postgres step: there is nothing to load.")
