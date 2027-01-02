#!/usr/bin/env bash
# Builds the copy's image for Control Plane's processors and pushes it to the org's registry, under a tag given here:
#   world-copy/publish-image.sh 2026-12-15a
# Then name that tag as WORLD_COPY_IMAGE in effortless-app.json (//image/southpark-town-copy:<tag>) and publish: a house opened on the published site runs the
# image, and the site itself runs the release, so the two are level only when both were made from the same build.
# What is built is the checkout's HEAD commit (and the git-ignored build outputs beside it), never uncommitted work, and that commit is tagged
# image/<tag> and the tag pushed: the way back to an earlier image (owner, 2026-12-31). testing/app/copy-image-frees-disk.test.mjs
# It needs Docker and this machine's Control Plane login (cpln image docker-login). It pushes to the org's registry.
set -euo pipefail
TAG="${1:-}"
[[ -n "$TAG" ]] || { echo "usage: world-copy/publish-image.sh <tag>" >&2; exit 1; }
PROJECT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ORG="${WORLD_COPY_CPLN_ORG:-effortlessapi}"
command -v docker >/dev/null 2>&1 || { echo "docker was not found on PATH" >&2; exit 1; }
command -v cpln >/dev/null 2>&1 || { echo "cpln was not found on PATH" >&2; exit 1; }
cpln image docker-login --org "$ORG" >/dev/null
cd "$PROJECT"
IMAGE="$ORG.registry.cpln.io/southpark-town-copy:$TAG"
git rev-parse -q --verify "refs/tags/image/$TAG" >/dev/null && { echo "the tag image/$TAG is taken: give the image a new one" >&2; exit 1; }
COMMIT="$(git rev-parse HEAD)"
CONTEXT="$(mktemp -d)"
trap 'rm -rf "$CONTEXT"' EXIT
git archive "$COMMIT" | tar -x -C "$CONTEXT"
# the build's outputs that git ignores (generated pages, a package lock): the image needs them. Never packages or settings of this machine, nor what an app or a test running on it keeps for itself (.run, .run-all).
git ls-files -z --others --ignored --exclude-standard | while IFS= read -r -d '' f; do
  case "/$f" in */node_modules/*|*/.env*|*/.run/*|*/.run-all/*|*/dist/*|*/__pycache__/*) continue ;; esac
  mkdir -p "$CONTEXT/$(dirname "$f")"
  cp -P "$f" "$CONTEXT/$f"
done
docker buildx build --platform linux/amd64 -f "$CONTEXT/world-copy/Dockerfile" -t "$IMAGE" --push "$CONTEXT"
git tag -a "image/$TAG" "$COMMIT" -m "The copy's image $TAG"
git push -q origin "refs/tags/image/$TAG"
# The registry has the image now: give the disk back (owner, 2026-12-25, when the disk filled). Only this image, if the
# build kept a copy (another session's may not be pushed yet), and Docker's build cache. Never fails the publish.
if docker image inspect "$IMAGE" >/dev/null 2>&1; then
  docker image rm "$IMAGE" >/dev/null 2>&1 && echo "removed this machine's copy of $IMAGE" >&2 || echo "could not remove the local copy of $IMAGE" >&2
fi
docker builder prune -af >/dev/null 2>&1 && echo "cleared Docker's build cache" >&2 || echo "docker builder prune failed; the cache stays" >&2
echo "//image/southpark-town-copy:$TAG"
