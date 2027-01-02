# Genoa: the street of palaces, sources

Built from round four. First `npm ci --ignore-scripts` here, once. `./build.sh` builds the page into `out/site` and puts it into `../src`,
the finished page that the site shows. `./build.sh <folder>` puts it somewhere else. Commit `source` and `src` together:
`stamp.json` says which source the page was built from, and the check of the workspace compares it.

- `src/early.js` runs in the page's head and starts the workers; `src/work.js` is the worker: walls, noise, ground, unpacking.
- `data/*.bin` are made by `make/pack.py` from `round4/`. `folk0` is the opening's people, 1 to 3 come later in the walk.
- The first picture needs app.js, work.js, clay.bin and folk0.bin. One can scroll only as far as what has arrived (`CAP` in `main.js`).
- `src/seen.js` says what can be seen from where, piece by piece. After moving, adding or removing anything in the street or the town run `./make-seen.sh`, or houses lose parts; `--check` says whether it is up to date.
- Never paint on a canvas outside the page: Chrome gives curved cut-outs jagged edges there, and the strokes change.
- Pictures were compared with the original by `~/projects/palaces-study/cmp.js` (walk, 1625, 1893, 2026, slow).

## Rooms, ceilings and days (rooms.js)
- `base/` is the part that knows nothing of Genoa: the playhead (where the story is), events, and the checker of the data; tests: `node --test test/*.test.mjs`. What one can click in the palaces is written in `src/genoa/museum.js`, what can happen in `src/effects.js`; `build.sh` stops if the data is wrong. `?events` shows the last 50 events.
- `src/rooms.js` is a second worker. It builds the rooms of a house (`inside.js`), paints its sheet of pictures (`plates.js`) and lays out a year for a stay: the ground one can walk on and everybody's day (`lay` in `stay.js`).
- The page only takes the lists: `raise.js` puts rooms up, `sheets.js` lays pictures into the texture piece by piece, `town` dresses the people. Rooms go to the graphics card list by list (`loads`) before they are shown.
- A wait longer than 0.2 s shows the hourglass (`#wait`, `sign()` in `main.js`). `hold()` stops the scroll before a house whose rooms are not there yet.
- People come and go one by one (`due()` in `main.js`): at once when out of view, otherwise a fade by the clock. With `WALK.live` false every moment gives one exact picture, for the tests.
- `film.sh` builds `out/film`, a page that can be filmed and counted (`palaces-study/film.js`).

## Roaming (live.js, steps.js)
- One body for keys, wheel, finger and click: a wished speed, then `soften()` steers round people, then speeding up 5 and slowing down 9 m/s2, then `stepTo()` along walls. Street 1.7 m/s, click 2.3; indoors 1.33 and 1.8.
- Mouse: the view follows the hand (also in the scroll through time). Touch: the picture follows the finger. A finger or button held still walks (`S.press`). Looking round during a click-walk frees the camera (`S.free`).
- `under()` says what lies under a point: person, door or ground. `into()` walks in at a door, `jump()` skips to the last 4 m of a way.
- Open doors: `porch()` in `main.js` asks `rooms.js` (a worker of its own on large screens) for what can be seen of a house through its doors, 5 to 16 thousand triangles each. The full rooms take over near the door. `shine` is the light on the paving.
- Hints go one by one once done; kept in localStorage `palaces-hints`; sound in `palaces-sound`.
- After a build that changes which files load first: `node tools/first.mjs genoa-palaces` at the top of the workspace.

## Nothing hangs in the air

`./check-float.sh` looks at every piece of the street (91 moments of the walk), `./check-float.sh town` at the town behind it, `./check-float.sh rooms` at all houses in 1625, 1893 and 2026. Each piece must touch something that stands on the ground (up to 10 cm is let through; `GAP=.035` is stricter). About one to two minutes each. Run it after adding or moving things. `AT=x,y,z node check-float.mjs rooms 9 1625` says which function makes what stands there. It does not look at people and what they hold.

A thing that hangs from something that comes and goes with the scroll gets `bound` in `crowd.js`, so that it never outlives what carries it. When a hoist stands and when it works is said once, in `hoistTime` (`plan.js`); `test/hoist.test.mjs` holds it to that.

## Between the houses

On the uphill side nothing is open: `src/terrace.js` builds the gate beside number 7 and the raised garden between the loggia of number 9 and number 11, `street.js` the garden wall between them. `test/closed.test.mjs` looks at every 5 cm of it in six years and stops when there is a hole. Sources: walls and gate from OpenStreetMap (read 2 January 2027); balustrade, vases, shutters, chequered walk, beds, basin and trees from photographs on Wikimedia Commons and museidigenova.it. Guessed: how it looked before the garden got its form after 1711, the exact heights, and since when there are shutters.

## A year as data: 2026

`src/genoa/2026.js` holds everything there is to read and to click in 2026: per house its title, opening line and what it is today, per room a title and lines, and the exhibits (`exhibits`: id, room, `what` it is, `call` on the button, `text`, and what happens on a click). `what` is `{picture}`, `{thing}` or `{vault:[x,d,turns]}`, a reading stand under a ceiling: `turns` 2 means the reader faces the street (how the ceilings of the rooms are painted), 0 that he has it behind him (entrance halls). `src/genoa/museum.js` turns the years into the lists the page uses. 1893 has two exhibits in the same form; the room lines of 1625 and 1893 are still in `src/words.js`.

To add an exhibit, write an entry there and run `build.sh`: it stops when a room, a year or an id is wrong, when a real picture hangs twice, or when a stand is in a doorway, in furniture or in front of a picture.

- `./check-wall.sh`: can one see through a wall by standing close to it? Every place in every house, three years, about a minute. `--write` renews `src/tight.js`, the places one cannot stand on. Run it with `--write` after moving furniture or stands.
- `node reach.mjs`: every room can be reached and every door walked straight through.
- `check-view.js` (after `film.sh`, in a browser with a real graphics card, about a minute): is a house missing that one could see, so that it pops up a moment later? Paints the whole walk twice, as it is and with every house, and compares. How to start it stands in its first lines.
- `./check-people.sh` (after a build): does a cart stand on somebody, in another cart or in a stone that hangs from a hoist, does one wait for ever, do two people stand in one place? The whole walk both ways, long stays, and roaming in 1625, 1893 and 2026; about a minute and a half. It uses one browser, paints nothing and may take 5 GB at most: four of them at once, painting, once used up all the memory of the machine.
- Who is where is counted in `src/apart.js`; the ways of everything on wheels are in `src/ring.js`. Who stands on such a way while one roams is set beside it by `roads()`.
