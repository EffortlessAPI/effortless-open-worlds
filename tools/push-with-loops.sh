#!/bin/bash
# Pushes this line of work (the branch effortless-loops-talismans-towns, the one Effortless Loops works on) and keeps its one pull request into main open.
#
# main is reached ONLY through that pull request's "Squash and merge" (the only merge GitHub offers on this repository since 2026-12-15): the whole
# branch lands on main as one commit, whatever merges it holds. Never push this branch to main, and never fast-forward main to it.
#
# On the way:
# - The branch on the server was started again from main (its pull request was squashed, by GitHub's button or the platform's): the commits made
#   here since the last push are carried onto it.
# - The Loops engine commits its own copy of the rulebook to the branch whenever the rulebook changes: the same rows and fields, in the engine's own
#   layout with computed values baked in. Its commits are taken in when, and only when, they touch nothing but the rulebook file and say exactly what
#   ours says (stored rows and fields); the rulebook keeps the layout it has here (scripts/rulebook_layout.py). Anything else on the server stops it,
#   by name: that is somebody's work to look at, not to merge blind.
# - main is taken into the branch when it has moved, so the pull request shows only this line's own changes.
set -e
REPO="$(git -C "$(dirname "${BASH_SOURCE[0]}")" rev-parse --show-toplevel)"
cd "$REPO"
# The project is its own repository (EffortlessAPI/talismans-towns, since 2026-12-17), so the rulebook is at its root. The one layout of a rulebook file is
# this repository's own (app/platform/scripts/rulebook_layout.py).
B=effortless-loops-talismans-towns; F=effortless-rulebook/effortless-rulebook.json; LAYOUT="$REPO/app/platform/scripts/rulebook_layout.py"
stop() { echo "$*" >&2; exit 1; }
[ -f "$LAYOUT" ] || stop "$LAYOUT is not there"
[ "$(git rev-parse --abbrev-ref HEAD)" = "$B" ] || stop "this checkout is on $(git rev-parse --abbrev-ref HEAD), not $B"
OLD=$(git rev-parse -q --verify "origin/$B" || true)
git fetch -q origin
NEW=$(git rev-parse "origin/$B")

if [ -n "$OLD" ] && ! git merge-base --is-ancestor "$OLD" "$NEW"; then
  git merge-base --is-ancestor "$NEW" origin/main || stop "the branch on the server was rewritten, and not from main: look at origin/$B before pushing"
  MINE=$(git rev-list --reverse --no-merges "$OLD..HEAD")
  echo "the branch was started again from main (its pull request was squashed); carrying $(echo $MINE | wc -w | tr -d ' ') commit(s) made here onto it"
  git reset -q --keep "$NEW"
  for c in $MINE; do git cherry-pick "$c" >/dev/null || stop "carrying $(git log --oneline -1 "$c") onto the new branch stopped on a conflict: settle it, then run this again"; done
fi

if [ "$(git rev-list --count HEAD..origin/$B)" != "0" ]; then
  git diff --quiet HEAD -- "$F" || stop "the rulebook has uncommitted edits: commit them first"
  OTHER=$(git diff --name-only HEAD...origin/$B | grep -v "^$F$" || true)
  [ -z "$OTHER" ] || stop "the server has changes to other files, which are not the engine's rulebook commits: $OTHER"
  python3 - "$F" "$B" <<'P'
import json, subprocess, sys
F, B = sys.argv[1:]
load = lambda c: json.loads(subprocess.check_output(['git', 'show', c + ':' + F]))
b = load('origin/' + B)
def says(a):
    bad = []
    for t in sorted(set(a) | set(b)):
        if t not in a or t not in b: bad.append('only in one: ' + t); continue
        if not isinstance(a[t], dict) or 'schema' not in a[t]: continue
        if [f['name'] for f in a[t]['schema']] != [f['name'] for f in b[t]['schema']]: bad.append('fields differ: ' + t)
        st = {f['name'] for f in a[t]['schema'] if f.get('type', 'raw') in ('raw', 'relationship')}
        if [{k: v for k, v in r.items() if k in st} for r in a[t]['data']] != [{k: v for k, v in r.items() if k in st} for r in b[t]['data']]: bad.append('stored rows differ: ' + t)
    return bad
# The engine copies the rulebook as it was when it last looked, which is often a little before the file's latest commit here: the engine's
# commit then says what a recent commit of ours said, not what HEAD says (2026-12-28: the clock's words were added while the engine's copy was
# a few commits behind, and the push refused). It is accepted when it says exactly what HEAD or one of the last 40 commits of the file said.
bad = says(load('HEAD'))
if bad:
    for c in subprocess.check_output(['git', 'log', '-40', '--format=%H', 'HEAD', '--', F], text=True).split():
        if not says(load(c)): bad = []; break
if bad:
    print("The engine's rulebook does not say what ours says:", bad, file=sys.stderr); sys.exit(1)
P
  MINE=$(git rev-parse HEAD)
  git merge -q -X ours --no-edit -m "Take the Loops engine's rulebook commits into this line of work: the same stored rows and fields as here, so the rulebook stays as laid out here" origin/$B
  git show "$MINE:$F" > "$F"
  python3 "$LAYOUT" --check "$F"
  git diff --quiet -- "$F" || git commit -q -m "The ontology rulebook as laid out here (same rows and fields as the engine's copy)" -- "$F"
fi

if ! git merge-base --is-ancestor origin/main HEAD; then
  git merge -q --no-edit -m "Take main into this line of work" origin/main || stop "taking main into $B stopped on a conflict: settle it, then run this again"
fi

git push -q origin "HEAD:$B" && echo "PUSHED $(git log --oneline -1 | cut -c1-70)"

# The one pull request into main. Its title and description are the squashed commit's message: the description lists this line's own commits.
if git diff --quiet origin/main HEAD; then echo "nothing here that main lacks: no pull request needed"; exit 0; fi
# The changes main lacks are the commits made since this line last held exactly main's files. After a pull request is squashed and the branch
# is NOT started again from main (GitHub's button or `gh pr merge --squash`, 2026-12-24: only the platform's publish starts it again), none of
# the branch's old commits is an ancestor of main, so "origin/main..HEAD" listed all 303 of them again: a description of 80,000 characters,
# which GitHub refuses (65,536), after the push had gone. SINCE is the newest commit of this line whose files are main's.
MAIN_TREE=$(git rev-parse 'origin/main^{tree}')
SINCE=$(git log --first-parent --format='%H %T' HEAD | awk -v t="$MAIN_TREE" '$2 == t { print $1; exit }')
BODY="$(printf 'Squash and merge this: main takes no merge commits.\n\nThe changes, oldest first:\n\n'; git log --reverse --no-merges --format='- %s' "${SINCE:-origin/main}..HEAD" | grep -v -e "(git)$" -e '^- The ontology rulebook as laid out here' -e "^- Take the Loops engine's rulebook" -e '^- Take main into')"
PR=$(gh pr list --head "$B" --base main --state open --json url -q '.[0].url')
if [ -z "$PR" ]; then
  PR=$(gh pr create --base main --head "$B" --title "Worlds: the Loops line of work, $(date +%Y-%m-%d)" --body "$BODY")
  echo "OPENED $PR"
else
  gh pr edit "$PR" --body "$BODY" >/dev/null && echo "UPDATED $PR"
fi
