# Genoa: the street of palaces, sources

Built from round four. `./build.sh <folder>` builds the page into `out/site` and copies it to the folder
(the concepts repo: `apps/genoa-palaces/src`). Needs node 22 and `node_modules` (a link to `walk-build`).

- `src/early.js` runs in the page's head and starts the workers; `src/work.js` is the worker: walls, noise, ground, unpacking.
- `data/*.bin` are made by `make/pack.py` from `round4/`. `folk0` is the opening's people, 1 to 3 come later in the walk.
- The first picture needs app.js, work.js, clay.bin and folk0.bin. One can scroll only as far as what has arrived (`CAP` in `main.js`).
- The order of the pieces matters to `seen.js`. `make/time.js` prints the check: street 2eaf9502508a, town f7e1f9699c02.
- Never paint on a canvas outside the page: Chrome gives curved cut-outs jagged edges there, and the strokes change.
- Pictures were compared with the original by `~/projects/palaces-study/cmp.js` (walk, 1625, 1893, 2026, slow).

## Rooms, ceilings and days (rooms.js)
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
- After a build into the concepts repo that changes which files load first: `node tools/first.mjs genoa-palaces` there.
