# Lab

Helpers for looking, measuring and filming. They are not part of the site and never go to `main`. Run them from the top of the repository, for example after `git checkout lab -- lab` on your own branch. Do not commit `lab/` there.

`S` is any folder for pictures. Most scripts need a server: `node tools/serve.mjs dist 4311 &`. `require('playwright')` and Chromium must be there.

| script | what it does |
| --- | --- |
| `preview.py OUT` | packs the built book into one `index.html` with the stories beside it, for a private preview. Stories open in a frame there |
| `pv.cjs S`, `lvl.cjs S` | open that preview on port 4388, and watch which quality level it picks |
| `cut.cjs S nav\|frame ID` | films the change from book to story: today's way, or in a frame inside the book |
| `melt.cjs S frame ID melt` | the same, with a story that starts too early: the picture freezes |
| `strip.py S OUT.png nav-ID frame-ID` | makes one picture of the films and says when they stand still |
| `home.cjs` | how long the way back takes, and if sound may start in a frame |
| `fly.cjs S` | flies into a story once and checks the eye that leads back |
| `same.cjs S ID READY 0.1 0.5`, `same.py S` | the same places in two builds (ports 4311 and 4312), compared point by point. Make `S/same` first |
| `geo.cjs ID` | compares every number of every shape in two builds |
| `cmp.cjs S PORT TAG W H` | the book at three moments, with its draw calls |
| `met.cjs S`, `perf.cjs` | the speed meter on a phone screen, and what a frame costs |
| `judge.mjs` | tries the judge of `quality.js` on made-up phones |
| `shut`, `orbin`, `back`, `keys`, `no3d`, `tilt`, `hand` | closing, orbs, way back, keys, no 3D, tilting a phone, an unsteady hand |
| `live.sh N` | waits until release N is live |
