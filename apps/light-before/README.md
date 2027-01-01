# The Light Before

An interactive true story, about 3 minutes: the first great Fresnel lens, Cordouan, 1823. Open `index.html`.

- `index.html` page, words, shaders. `view.js` cameras (`SHOT`) and drawing. `story.js` sound, story, hands. `sound/sounds.js` is made from sounds generated with ElevenLabs.
- Order: title, break, glass, whole, building, turn, seven, latched, travel, sea, visit, cover, proof, finale, end (`G.act`). Everything is timed by `after()` inside `tick()`, so tests can run it fast.
- The seven degree puzzle: `eye()` is what the strip shows, `TH` the faintest light noticed. TH is chosen so that the longest single flash is the true answer. Change one, check the other.
- Shaders: near and far stay apart, plain loops, no vector*matrix. The Direct3D compiler crashed on more.

True: Fresnel's 1822 memoir (sizes, eight panes, small lenses about 7 degrees ahead, dazzled eye). 20 July 1823: Oeuvres completes, vol. 3, note.
Not confirmed: 7 degrees as built, turning speed. Invented: the cut into eight parts, tower, stand, tilt of the small lenses, how far a loose piece keeps the flame.
