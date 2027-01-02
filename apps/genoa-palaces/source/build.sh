#!/bin/bash
# Builds the page into out/site: index.html, app.js, work.js and the data. Give a folder to copy it there.
. ~/tools/env.sh; cd "$(dirname "$0")"; S=out/site; mkdir -p $S
node check-data.mjs || exit 1
./make-seen.sh --check > out/seen-check.txt & SEENCHECK=$!
node_modules/.bin/esbuild src/main.js --bundle --minify --format=esm --target=es2022 --log-level=warning --outfile=$S/app.js || exit 1
node_modules/.bin/esbuild src/work.js --bundle --minify --format=iife --target=es2022 --log-level=warning --outfile=$S/work.js || exit 1
node_modules/.bin/esbuild src/rooms.js --bundle --minify --format=iife --target=es2022 --log-level=warning --outfile=$S/rooms.js || exit 1
cp data/*.bin data/marcellus* $S/
node_modules/.bin/esbuild src/early.js --minify --format=iife --target=es2022 --outfile=out/early.js --log-level=warning || exit 1
node -e "const f=require('fs');const h=f.readFileSync('src/main.html','utf8'),o=h.replace(/<script type=\"module\">\/\*APP\*\/<\/script>/,'<script type=\"module\" src=\"app.js\"></script>').replace('<style>','<link rel=\"modulepreload\" href=\"app.js\"><script>'+f.readFileSync('out/early.js','utf8').trim()+'</script>\n<style>');if(!o.includes('src=\"app.js\"')||!o.includes('EARLY'))throw 1;f.writeFileSync('$S/index.html',o)"
wait $SEENCHECK || { cat out/seen-check.txt; exit 1; }
[ -n "$1" ] && cp $S/* "$1"/; ls -la $S
