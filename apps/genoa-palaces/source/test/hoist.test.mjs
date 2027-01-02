// A rope never hangs from nothing: the mast of every hoist is complete before the rope comes and until it is gone.
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {build} from 'esbuild';
const out=`out/hoist-${process.pid}.mjs`;await build({entryPoints:['src/plan.js'],bundle:true,outfile:out,format:'esm',logLevel:'error'});const {PAL,hoistTime}=await import('../'+out);fs.unlinkSync(out);
test('mast stands while the rope hangs',()=>{const full=.075+.05;/* growth of mode 0 in matter.js, with its latest start */for(const p of PAL){const {mast,rope}=hoistTime(p);assert(mast[0]+full<=rope[0]+1e-9,`number ${p.n}: the rope comes first`);assert(mast[1]-full>=rope[1]-1e-9,`number ${p.n}: the mast goes first`);assert(rope[1]>rope[0])}});
