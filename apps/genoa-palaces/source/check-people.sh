#!/bin/bash
# Does anybody or anything stand in another, or wait for ever? The whole walk, both ways, and long stays. Needs a build (film.sh).
# One browser only, for it needs much memory. Give a list of parts to run only those: ./check-people.sh '[{"stay":5.2}]'
[ -f ~/tools/env.sh ] && . ~/tools/env.sh; cd "$(dirname "$0")"; export LD_LIBRARY_PATH=$FILM_LIBS CHROME=${CHROME:-$(find ~/.cache/ms-playwright -name chrome-headless-shell -type f | tail -1)}
# never more than 5 GB: if it wants more, only this check ends, not the rest of the machine
export XDG_RUNTIME_DIR=${XDG_RUNTIME_DIR:-/run/user/$(id -u)}; systemd-run --user --scope --quiet -p MemoryMax=5G -p MemorySwapMax=0 node check-people.mjs "$@"
