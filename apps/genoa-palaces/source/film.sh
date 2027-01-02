#!/bin/bash
# the page with its people laid open, for filming and counting jumps: out/film
[ -f ~/tools/env.sh ] && . ~/tools/env.sh; cd "$(dirname "$0")"; mkdir -p out/film; cp out/site/* check-view.js out/film/
(cat src/main.js; echo 'Object.assign(window,{__folk:FOLK,__ro:RO,__cam:cam,__s:()=>s,__u:()=>u,__rooms:IN,__ALL:()=>ALL});') > src/main_f.js
node_modules/.bin/esbuild src/main_f.js --bundle --minify-whitespace --format=esm --target=es2022 --outfile=out/film/app.js --log-level=warning; rm src/main_f.js
for w in work rooms;do node_modules/.bin/esbuild src/$w.js --bundle --minify --format=iife --target=es2022 --log-level=warning --outfile=out/film/$w.js;done
node -e "const f=require('fs');const s=f.readFileSync('out/film/index.html','utf8'),i=s.indexOf('<title>');f.writeFileSync('out/film/cold.html',s.slice(0,i)+'<script>window.requestAnimationFrame=()=>0</script>'+s.slice(i));f.writeFileSync('out/film/live.html',s.slice(0,i)+'<script>window.requestAnimationFrame=f=>setTimeout(()=>f(performance.now()),16);window.LONG=[];new PerformanceObserver(l=>{for(const e of l.getEntries())LONG.push([Math.round(e.startTime),Math.round(e.duration)])}).observe({entryTypes:[\"longtask\"]})</script>'+s.slice(i))"
