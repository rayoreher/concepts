# Handoff, 2 January 2027

For whoever goes on with this work. Read [README.md](README.md) first, then [apps/portfolio/README.md](apps/portfolio/README.md). When a point here is done, delete it. When all are done, delete this file.

## Where things are

- **Live:** release 11 at https://library.rayoreher.com. The old address https://concepts.rayoreher.workers.dev shows the same.
- **`main`** is ahead of the live site by the clean-up and the contract. Visitors see no difference. It goes out with the next release.
- **`rules`** has 4 commits that `main` has not: RULES.md, STUDY.md, limits and tools to measure them. They are older than the book and need an update first. The owner has not decided yet if they go to `main`.
- **`lab`** holds helpers for filming and measuring. It never goes to `main`.
- `book-loading`, `magic-book` and `clean-up` are fully inside `main` and can be deleted on GitHub.

## How we work

- Nothing goes live before the owner has seen it and said yes, each time. Show it in the private preview first (`lab/preview.py`).
- Data over code: what can be a line in a JSON file is not written in code.
- Look: old, worn, dark fantasy with machines in it. Nothing clean, shiny, plain or perfect. No hard flashes; things come and go unevenly. No simple buttons in the book.
- A release: on a clean `main`, run `npm run -s release`, test with `npm run test:site`, push. GitHub builds, tests and deploys in 6 to 10 minutes. Then look at the live site.
- Write to the owner in short, simple English, and say honestly what was not tested.

## Next: no cut between the book and a story

**The problem.** At the end of the spell the book goes to a new page (`location.href`, in `apps/portfolio/src/index.html`, called by `leave` in `book/main.js`). The book is thrown away, the picture stands still, and its sound stops.

**What was found** (Kolmanskop, a computer without a graphics card, one run each):

| | new page, as today | story in a frame inside the book |
| --- | --- | --- |
| picture stands still | about 0.7 s | about 0.3 s |
| way back | loads the whole book again | the same book is still there |
| sound without a new touch | yes | yes |

- A frame on the same address shares the main thread with the book. When the story began to build before its flight was moving, the picture froze for 5 seconds. Once the flight (`shared/spell/arrive.js`) is moving, it goes on while the story builds, because only opacity and transform move.
- Looked at and not chosen: page transitions of the browser (Chrome gives up after 4 seconds, Firefox only partly), hidden loading with speculation rules (not on iPhones), one canvas for everything (every story would have to be rebuilt). This comes from search summaries, not from the pages themselves.

**The plan.** The owner has heard it and has not said yes to building it yet. Ask, then build it for the preview first.

1. The flight belongs to the book. It starts while the last sparks still fly, and it is moving before the frame gets its address.
2. The story loads in a frame under the flight. When its `ready` line from `concept.json` is true and its pictures come quickly, the dark opens, as `arrive.js` does now.
3. The book's sound goes on through the flight and fades into the story.
4. The address changes with the history API, so that sharing, reloading and the back button work. A story opened by its own address works as today.
5. While a story is open the book stands still (`theBook.stop()`, `again()` and `back()` exist) and gives back what it can on the graphics card.
6. Weak devices (level `light` in `data/device.json`) keep today's way, and so does anything that fails.

Already there: `window.LEAVE(url, back)` replaces how the book leaves. A page in a frame called `concepts-book` shows the flight, and its eye sends `concepts:back` to the book (`shared/spell/return.js`). `lab/preview.py` uses both.

Only a real phone can show: memory with the big Genoa pages, if the browser's address bar still hides while scrolling in a frame, and if tilting works there.

## After that

1. **The Genoa pages** are 5 to 10 MB in one file each. In three of them one packed block is more than half. Split them, so that they can start earlier. They are finished pages without sources.
2. **Someone is still awake** has 16 MB of pictures. Smaller ones for phones.
3. **A faster start of the book**: textures made by the build instead of on the phone. A Pixel 8 needs 4.1 s today.
4. **Measure a cheap phone** with `?speed`. A Pixel 8 does 60 pictures a second on every level. Nobody knows yet if `light` is light enough. Also never tried on a real phone by us: tilting, the sounds.
5. **Holes in the Sky** is saved but not live: check the rights of its whale sounds first.
6. **The street of palaces** now lives here with its source, `apps/genoa-palaces/source` (its README says how to build and check it). Not released yet, and not tried on a phone.

## Good to know

- `npm run check` also opens a browser. Set `CHROME` to its path if Playwright has none of its own.
- A piece of the book that moves needs something in its `userData`, or `join.js` glues it to its neighbours.
- Removing an unused `const x = random()` changes a walk: it takes a turn of chance. Compare with `lab/geo.cjs`.
- The judge looks only at how many pictures come. The time until a picture is done is a delay on many phones, not work.
- Changing a shader that two things share can make one of them vanish without an error. It happened to the cables between the stones in release 9.
