# Cybernomicon

This is a **vetrina**, a shop window: [library.rayoreher.com](https://library.rayoreher.com). I use it to publish experiments in **interactive storytelling for the web**: stories you walk through, zoom into, or put together by hand.

| Work | What it is | Tags |
| --- | --- | --- |
| [Kolmanskop: the swept street](apps/kolmanskop) | A diamond town in the Namib desert, from 1906 to today | walk through time, true story, history, painted, 3D |
| [Someone is still awake](apps/still-awake) | One endless zoom through five dark painted places | endless zoom, fiction, painted |
| [Galveston: the lifted street](apps/galveston) | A city that raised its own ground after the storm of 1900 | walk through time, true story, history, painted, 3D, the sea |
| [The Light Before](apps/light-before) | Put together the first great lighthouse lens | true story, history, puzzle, 3D, the sea |
| [Walk building kit](apps/walk-kit) | How the walks are made: notes, photographs, code | making of, walk through time, history |
| [Genoa: the street of palaces](apps/genoa-palaces) | Via Garibaldi, from a hillside in 1550 to today | walk through time, true story, history, painted, 3D |
| [Genoa: the lost street](apps/genoa-lost-street) | Via Madre di Dio, and the road that took its place | walk through time, true story, history, painted, 3D |
| [Genoa: the harbour walk](apps/genoa-harbour) | What came between a city and its sea, from 1535 | walk through time, true story, history, painted, 3D, the sea |
| [Genoa: the river under the road](apps/genoa-river) | The Bisagno, an open river that became a road | walk through time, true story, history, painted, 3D |
| [The Voyagers](apps/voyagers) | A life inside a suit that uses its wearer as fuel, and the way home | fiction, science fiction, painted |
| [The Council](apps/council) | Ask a machine what would happen, look, and decide | fiction, science fiction, painted |

These are experiments. Each true story says on its own page what is known and what was imagined. Kolmanskop has not yet been read by Nama, Herero and Owambo historians, and it says so too.

Saved here, but not in the window yet:

| Work | What it is | Tags |
| --- | --- | --- |
| [Holes in the Sky](apps/holes-in-the-sky) | Three gray whales under the ice, Alaska, 1988 | true story, history, 3D, the sea |

Three of the Genoa works (the harbour, the lost street, the river) are kept as finished pages only: one `index.html` each with everything packed inside. The street of palaces is kept with its [source](apps/genoa-palaces/source). Its page comes in parts, so that the walk can begin while the rest is still on its way.

What is being worked on, and what comes next: [HANDOFF.md](HANDOFF.md).

**Before you change anything, read [the rules](RULES.md)**: branches, the contract, data over code, the shared library, speed. Most of them are checked by a program. The reasons: [STUDY.md](STUDY.md).

## How it is arranged

One Nx workspace. Every work is an app, and so is the shop window.

```
apps/<name>/               one work
  concept.json             what it tells the home page: see “Add a work”
  cover.jpg                its picture
  first.json               the files it needs before it can start. Made by tools/first.mjs
  src/                     the page itself: plain HTML and JavaScript
  source/                  only where the page is built first: what it is built from
apps/portfolio/            the home page: the book Cybernomicon. It has its own README
shared/                    what more than one app uses. It has its own README
  engine/                  runs works made of painted pictures
  spell/                   the flight from the book into a story and back, runes and seals
release/site.json          which works are live, and the release number
release/concept.schema.json  the contract: what each work tells the home page
release/tags.json          the tags that exist
release/places.json        the places that exist
release/limits.json        the limits for weight, speed and code
tools/                     build, checks, tests and release
build/, dist/              made by the build, never saved here
```

| tool | what it does |
| --- | --- |
| `check.mjs`, `contract.mjs` | the fast rules, before every build: does each work keep the contract, is the room in order, is nothing private in the files |
| `build.mjs` | builds one app into `build/` |
| `head.mjs`, `dawn.mjs` | parts of the build: title, icons and share picture of every page; the runes at the start of the book |
| `site.mjs` | puts the home page and the released works together in `dist/` |
| `rules.mjs`, `measure.mjs`, `branches.mjs` | the rest of [the rules](RULES.md): code and files, speed at the size of a phone, no work straight on `main` |
| `own.mjs` | runs the tests that a work brings along |
| `first.mjs` | measures what a work needs first |
| `test.mjs` | opens the pages in a real browser |
| `serve.mjs` | shows a folder in the browser |
| `release.mjs` | makes the next release |
| `concepts.mjs`, `nx/projects.cjs` | the list of all works, for the other tools and for Nx |

Nx finds the apps by their `concept.json`, so there are no project files to write. It rebuilds and tests only what a change touches.

## Work on it

You need Node 22.12 or newer.

```
npm ci --ignore-scripts
npx playwright-core install chromium --only-shell
npm run build
npm run preview        # http://127.0.0.1:4300/
npm run check          # the fast rules, then a browser test of what you changed
npm run check:full     # opens every app in a real browser
npm run test:site      # opens the whole site and tries every tag
```

To work on one app: `npx nx build kolmanskop`, `npx nx test kolmanskop`. If you have a browser already, its path can go in `CHROME`.

To change the street of palaces, change `apps/genoa-palaces/source`, never its `src`:

```
cd apps/genoa-palaces/source
npm ci --ignore-scripts
./build.sh             # builds and puts the page into ../src
```

Commit both together. `npm run check` stops when the page is not the one that the source gives.

## Add a work

1. Make `apps/<name>/src/index.html`. Use relative links, so that it works in any folder.
2. Add `cover.jpg` and `concept.json` next to `src`. The home page knows a work only by these two, and by nothing in its code. From them the work gets its page in the book, its seal, its place in the orbs, its answers in the search, its tab icon and the picture people see when they share it.

   This is a contract, and it is data too: [release/concept.schema.json](release/concept.schema.json). Keep the `$schema` line on top, and most editors show what each line is for while you write.

   | line | what it is for |
   | --- | --- |
   | `title`, `place`, `summary`, `length` | the words on its page |
   | `spell` | the line that is spoken on its page |
   | `sigil` | its rune, drawn on a field of 10 by 10: `1,1 9,9` is a line, `o 5,5,2` a ring, `. 5,5` a dot, `c 0,5 5,0 10,5` a curve through three points, with `; ` between them |
   | `light` | its colour. Bright enough for the dark, and its own |
   | `where` | its orb in “by place”, from `release/places.json`. Places with one work share the orb “Other places” |
   | `years` | `[first, last]`, its orb in “by time” and the years the search knows. Every true story needs it |
   | `tags` | the filters in the list, from `release/tags.json`. Exactly one of `true-story`, `fiction` and `making-of`, for “by truth” |
   | `words` | at least three more words that people may search for |
   | `start` | the button that begins it, if it waits for one: `#go` |
   | `ready` | what is true in the page when the story can be seen, for example `!document.querySelector('#w')`. Until then the visitor flies through the spell |
   | `focus`, `coverCredit`, `coverAlt` | about the picture, if needed: which part to keep, who made it, what it shows |
   | `shared`, `copy`, `eye` | if needed: files it borrows, and room for the eye that leads back |

   `cover.jpg` is at least 1000 by 560 points and at most 250 KB.

   Then build it and run `node tools/first.mjs <name>`. It writes `first.json`, the files the story needs first. The book downloads them while the spell runs.

   `npm run check` names every line that is missing, wrong or unknown, and says what it is for. It runs before every build and every release, here and on GitHub: a work that breaks the contract cannot go live. The ways to group are data too: `apps/portfolio/src/data/orbs.json`.
3. A new tag or a new place must be added to its list first, so the same thing never gets two names.
4. `npm run check:full`, then commit, on a branch of its own. It comes into `main` by a merge: [the rules for branches](RULES.md#1-branches).

It is now saved here, but it is not in the window yet.

## Release

Work that is merged into `main` and pushed runs the checks and never changes the live site. The site changes only when `release/site.json` does:

```
npm run release -- <name>   # put a new work in the window
npm run release             # update the works already there
git push origin main
```

GitHub then builds everything again, tests the whole site and puts it on Cloudflare. If a test fails, the old site stays. To go back, revert the commits you don't want and run `npm run release` again. `release.json` on the live site says which release and which commit it is.

The Cloudflare part is `wrangler.jsonc`: one Worker called `concepts` that only serves files. The release needs two repository secrets, `CLOUDFLARE_API_TOKEN` (Workers Scripts, Edit, one account) and `CLOUDFLARE_ACCOUNT_ID`. Without them it builds and tests but puts nothing live. You can also do it by hand: `npm run build`, then `npm run deploy`. The address is `url` in `release/site.json`: shared links, icons and the list for search engines use it.

## Credits

- [three.js](https://threejs.org/), Copyright 2010-2023 Three.js Authors, MIT licence.
- Map data in three of the Genoa walks: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL.
- The photographs in the walk building kit are from Wikimedia Commons, under CC BY 4.0 and CC BY-SA 4.0. Authors and links: [credits.csv](apps/walk-kit/src/story/credits.csv).
- The sounds and music in The Light Before were generated with ElevenLabs.
- The pictures in The Voyagers and The Council were made with an image model on ElevenLabs. Their sound is made live, by code. Both, and the words in Genoa: the street of palaces, use the typeface [Marcellus](shared/fonts/marcellus-LICENSE.txt), by Astigmatic, SIL Open Font License.
- Someone is still awake uses the typeface Grenze, by Omnibus-Type, SIL Open Font License.

Everything else: all rights reserved. You are welcome to read the code and learn from it. Please ask before using the works.
