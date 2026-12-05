#!/bin/sh
# Run from any directory, passing the path of the new application.
set -eu
destination=${1:?Usage: create-review-queue.sh NEW_DIRECTORY}
root=$(CDPATH= cd -- "$(dirname -- "$0")/.." && pwd)
mkdir -- "$destination"
app=$(cd -- "$destination" && pwd)
cp -R "$root/starters/review-queue/." "$app/"
recipe="$root/tome/entries/project-studio"
cp "$recipe/Example.tsx" "$recipe/projects.ts" "$recipe/review-queue.css" "$app/"
(cd "$root/packages/arcane" && pnpm pack --out "$app/arcane-react.tgz")
(cd "$app" && pnpm install --prefer-offline)
