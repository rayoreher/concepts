# Cybernomicon

The home page: an old book of new magic. Scroll to open it and turn its pages, click the seal of a page and go on scrolling to fly into that story. The round sign in the corner opens the orbs, with the search in them. Without 3D, or under “All stories”, the same works are a plain list.

It knows a story only by its `concept.json`. A new story needs no change here.

## The data

Data says what there is. Code only knows how to draw it.

| `src/data/` | what it holds |
| --- | --- |
| `book.json` | the book itself: words, colours, camera, how pages turn, how the eye wakes and looks around, how the spell runs |
| `room.json` | what stands where in the room, how strong each light is, how the crowd of stones grows |
| `orbs.json` | the ways to group stories, and what the search finds first |
| `device.json` | four levels, from `light` to `best`, and the numbers of the judge that picks one |
| `sound.json` | every sound. They are made live, there are no sound files |
| `dawn.json` | the runes you see first. The build draws them into `index.html` |

To move a candle or add a web, change a line in `room.json`. `npm run check` names every thing that hangs over the table, stands in the book or is not known.

## The code, in `src/book/`

| | files |
| --- | --- |
| The visitor | `main.js` (scrolling, pages, the spell), `gaze.js` (where the eye looks: mouse, finger, tilt), `find.js` (groups and search) |
| The book | `scene.js` (pages, and the whole picture), `cover.js`, `title.js`, `machine.js` (the eye), `type.js` and `runes.js` (letters that were runes) |
| The room | `world.js`, `things.js`, `room.js`, `candles.js`, `stones.js`, `age.js`, `old.js` |
| The ring and the orbs | `ring.js`, `fog.js`, `orbs.js`, `glass.js` |
| Light | `light.js` (all shaders), `wisps.js` (sparks) |
| Start and speed | `steps.js`, `load.js`, `join.js`, `quality.js`, `meter.js` |

Each file says in its first line what it does.

## The start

The eye you see while the page loads is the book's own eye. `machine.js` makes it first, and it sleeps alone in the dark while the rest is built around it in small steps. Before it can be drawn there are only runes of light. `rise` in `book.json` holds the rest: how the eye sleeps, how the runes come apart into sparks, how the world comes out of the eye, and when the eye follows the mouse. A page that is loaded always starts with the closed book.

While the spell runs, the book downloads what the chosen story needs first: its `first.json`.

## Speed

`quality.js` starts with a guess, or with what the device did well last time. It counts the pictures that really come: smooth for five seconds means one level more, too slow means one less, and a level that was too much is not tried again for a week. `npm run check` tries this on made-up phones.

Pieces that never move and share a material are joined (`join.js`). A piece that moves must have something in its `userData`, or it will stand still.

To measure a real device, open the book with `?speed` at the end of the address.
