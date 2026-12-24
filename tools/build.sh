#!/bin/bash
# Builds this project, and fails when the build could not be run or a step failed.
#
# What exists only in this project's database (the people who joined, their worlds, every saved version, the sign-in's signing key) is kept by the
# build's own database step: effortless.json declares the tables (ProjectSettings keepAcrossDatabaseReset) and the platform's reset
# (effortless-rulebooks scripts/erb_project.py reset_db) copies them out right before it drops the database and puts them back right after it is
# loaded. Until 2026-12-20 this script copied them out before the whole build and put them back after it, so a version saved during the build's
# minutes was lost, and the key, which every reset makes anew, signed everybody out (owner: "the platform keeps logging me out").
#   tools/build.sh            (from anywhere)
set -euo pipefail
PROJECT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
fail() { echo "tools/build.sh: $*" >&2; exit 1; }
command -v psql >/dev/null 2>&1 || fail "psql was not found on PATH"
command -v effortless >/dev/null 2>&1 || fail "effortless was not found on PATH"

LOG="${TMPDIR:-/tmp}/worlds-build-$(date +%Y%m%d-%H%M%S).log"
# The command's own exit is kept: with -continueOnError the CLI exits 0 when a step failed (so a failed step is read from its summary, below), but a
# command that could not run at all exits with an error and prints no summary. Until 2026-12-19 that was "built": the CLI died on "spawn dotnet ENOENT"
# before its first step and this script said everything was built (testing/app/build-says-when-it-did-not-run.test.mjs).
STATUS=0
(cd "$PROJECT" && effortless build -continueOnError) > "$LOG" 2>&1 || STATUS=$?
FAILED="$(grep -E '^\[cli\]   FAILED:' "$LOG" || true)"

if [[ -n "$FAILED" ]]; then echo "the build finished with failed steps (log: $LOG):" >&2; echo "$FAILED" >&2; exit 1; fi
if [[ $STATUS -ne 0 ]]; then echo "the build did not run to its end: effortless exited $STATUS (log: $LOG). Its last lines:" >&2; tail -n 12 "$LOG" >&2; exit 1; fi
echo "built (log: $LOG)"
