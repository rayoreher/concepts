# Someone is still awake

A story told by one endless zoom, in the spirit of Zdzisław Beksiński. Every picture is original: 3D places described
by formulas and painted by our own renderer. No painting of his was copied, traced or fed to anything.

Run the workspace preview to open it: the pictures are fetched, so a file opened by double click stays dark.

## The story
Five places, each seen through the light at the centre of the one before. The last opens onto the first.
1. **The plain.** Walkers, a house leaning on its elbows, one lit window. Its wall is made of people.
2. **The nave.** Hung cocoons, someone inside each, half of the lamps gone out. One is close enough to see a back and a foot
   against the skin. The end was once sewn shut.
3. **The one at the end.** A head in the mist. A broken stair climbs to the lit eye; its lid has begun to fall.
4. **The two.** Forehead to forehead, the days scratched on the wall behind them.
5. **What they kept.** Hands holding open a gap in what you first take for the ground: the fingers of a far larger hand.
   In the gap it is evening, on a plain.

First time round you look for the light. A walker lifts a lamp twice and the window answers once.
Second time round the window is dark until your own light (pointer, finger, or Enter) passes over it: you are the one who
is awake. Nobody answers for you. Go by without a light and the story remembers it.

## The method (from the growing jigsaw)
- **One number, `depth`.** Every doubling of zoom has its own painting of the same place, painted again with finer
  matter, so there is always real detail. `go` in `story.js` is how many doublings a place lasts.
- **Only what is near the eye is kept**: at most 12 pictures on a computer, 9 on a phone, fetched in the direction of
  travel, given back when far. The old picture stays until the new one is there, then the new one eases in.
- **Each picture comes in three files**: colour; `d` = depth, opening, share of firelight (lossless); `n` = surface
  direction, what may sway. From these the page makes, live: near things passing faster than far ones, fires that
  breathe, cloth that moves, drifting haze, and the light you carry.
- **Haze clears as you come closer** (`HAZES`) and the eye adapts to the dark (`EXPO`).
- **Openings.** `holeAt()` in each place marks the opening. Light gives way to what is behind it once it is big enough.

## Making the pictures
`render/lib.glsl` shapes and matter, `render/s0..s4.glsl` the places, `render/trace.glsl` light, air and shadow,
`render/grade.glsl` the finish, `render/render.mjs` runs them on a graphics card. The finished pictures are in `src/img`.
