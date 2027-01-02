#!/bin/bash
# What can be seen from where, in the street: src/seen.js. Run it after moving, adding or removing anything in the street or the town. --check says whether the list is up to date.
[ -f ~/tools/env.sh ] && . ~/tools/env.sh; cd "$(dirname "$0")"; mkdir -p out
node_modules/.bin/esbuild src/pvs.js --bundle --platform=node --format=esm --log-level=error --outfile=out/pvs$1.mjs || exit 1
if [ "$1" = --check ]; then exec node out/pvs$1.mjs --check; fi; node out/pvs.mjs out/seen.js && mv out/seen.js src/seen.js
