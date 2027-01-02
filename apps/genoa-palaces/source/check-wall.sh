#!/bin/bash
# Can one see through a wall by standing close to it? Every place in every house, 1625, 1893 and 2026; a good minute. --write: close the places that are too near (src/tight.js)
[ -f ~/tools/env.sh ] && . ~/tools/env.sh; cd "$(dirname "$0")"; mkdir -p out/wall; rm -f out/wall/*.txt; if [ "$1" = --write ]; then printf 'export const tight=()=>[[],[],[]];\n' > src/tight.js; fi; node check-wall.mjs bundle || exit 1
for n in 9 18 3 1 11 5 6 7 4 8 2 12 14; do for y in ${YEARS:-1625 1893 2026}; do echo "node check-wall.mjs rooms $n $y > out/wall/$n-$y.txt 2>&1"; done; done | xargs -P 8 -I{} bash -c '{} || echo "did not finish: {}"'
if [ "$1" = --write ]; then node make-tight.mjs; else tail -qn1 out/wall/*.txt | awk '{n+=$2;b+=$4}END{print n" places, "b" too near"}'; fi
