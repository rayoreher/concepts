# Cybernomicon

This is a **vetrina**, a shop window. I use it to publish experiments in **interactive storytelling for the web**: stories you walk through, zoom into, or put together by hand.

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

The four Genoa works are kept as finished pages: each is one `index.html` with everything packed inside, not the files it was built from.

## How it is arranged

One Nx workspace. Every work is an app, and so is the shop window.

```
apps/<name>/concept.json   what the work tells the home page: see “Add a work”
apps/<name>/cover.jpg      its picture in the window
apps/<name>/src/           the page itself: plain HTML and JavaScript
apps/portfolio/            the shop window, with the tags to filter by
shared/                    files used by more than one app
release/site.json          which works are live, and the release number
release/tags.json          the tags that exist
tools/                     build, checks, tests, release; head.mjs writes title, icons and share pictures into every page
```

The room around the book is data: `apps/portfolio/src/data/room.json` says what stands where, how strong each light is, and how the crowd of stones grows. Code only knows how a thing looks (`book/things.js`) and which numbers it needs (`book/room.js`). To move a candle or add a web, change a line there. `npm run check` names every thing that hangs over the table, stands in the book or is not known.

The eye you see while the page loads is the book's own eye. `book/machine.js` makes it first, and it sleeps alone in the dark while the rest is built around it in small steps (`book/steps.js`). Before it can be drawn there are only runes of light, which the build puts inside `index.html` (`data/dawn.json`). `rise` in `data/book.json` holds the rest: how the eye sleeps, how the runes come apart into sparks, how the world comes out of the eye, and when the eye follows the mouse. A page that is loaded always starts with the closed book.

How much a device has to do is data too: `data/device.json` holds four levels, from `light` to `best` (points, smooth edges, shadows), and the numbers of the judge that picks one. `book/quality.js` starts with a guess, or with what the device did well last time, and then goes up or down by what it measures. `npm run check` tries the judge on made-up phones. Pieces that never move and share a material are joined (`book/join.js`); a piece that moves must have something in its `userData`. To see how fast the book is on a device, open it with `?speed` at the end of the address.

Nx finds the apps by their `concept.json`, so there are no project files to write. It rebuilds and tests only what a change touches.

## Work on it

You need Node 22.12 or newer.

```
npm ci --ignore-scripts
npx playwright-core install chromium --only-shell
npm run build
npm run preview        # http://127.0.0.1:4300/
npm run check:full     # opens every app in a real browser
npm run test:site      # opens the whole site and tries every tag
```

To work on one app: `npx nx build kolmanskop`, `npx nx test kolmanskop`.

## Add a work

1. Make `apps/<name>/src/index.html`. Use relative links, so that it works in any folder.
2. Add `cover.jpg` and `concept.json` next to `src`. Copy one from another app. `focus` says which part of the cover to keep in a narrow pane.
   The home page knows a work only by its `concept.json`. From it the work gets its page in the book, its seal, its place in the orbs and its answers in the search, with no code to write:

   | line | what it is for |
   | --- | --- |
   | `title`, `place`, `summary`, `length` | the words on its page (title up to 40 letters, summary up to 180) |
   | `spell` | the line that is spoken on its page |
   | `where` | the orb it joins in “by place”. A place with one work waits in “Other places” until a second one comes |
   | `years` | `[first, last]`, for “by time” and for searching a year. Leave it out if there is no date |
   | `tags` | the orb in “by truth”, and the filters in the list |
   | `words` | more words that people may search for. Optional |
   | `light` | its colour |
   | `sigil` | its sign, drawn on a field of 10 by 10: `1,1 9,9` is a line, `o 5,5,2` a ring, `. 5,5` a dot, `c 0,5 5,0 10,5` a curve through three points, with `; ` between them. Optional: without it, one is made from the title |
   | `ready` | what is true in the page when the story can be seen, for example `!document.querySelector('#w')`. Until then the visitor flies through the spell |

   Then build it and run `node tools/first.mjs <name>`. It writes `first.json`, the files the story needs first. The book downloads them while the spell runs.

   `npm run check` says which line is missing or wrong. The groupings themselves are data too: `apps/portfolio/src/data/orbs.json`.
3. Choose tags from `release/tags.json`. A new tag must be added there first, so the same thing never gets two names.
4. `npm run check:full`, then commit and push.

It is now saved here, but it is not in the window yet.

## Release

Pushing ordinary work runs the checks and never changes the live site. The site changes only when `release/site.json` does:

```
npm run release -- <name>   # put a new work in the window
npm run release             # update the works already there
git push origin main
```

GitHub then builds everything again, tests the whole site and puts it on Cloudflare. If a test fails, the old site stays. To go back, revert the commits you don't want and run `npm run release` again. `release.json` on the live site says which release and which commit it is.

The Cloudflare part is `wrangler.jsonc`: one Worker called `concepts` that only serves files. The release needs two repository secrets, `CLOUDFLARE_API_TOKEN` (Workers Scripts, Edit, one account) and `CLOUDFLARE_ACCOUNT_ID`. Without them it builds and tests but puts nothing live. You can also do it by hand: `npm run build`, then `npm run deploy`. When the address is known, write it as `url` in `release/site.json`, so shared links show their picture.

## Credits

- [three.js](https://threejs.org/), Copyright 2010-2023 Three.js Authors, MIT licence.
- Map data in three of the Genoa walks: © [OpenStreetMap](https://www.openstreetmap.org/copyright) contributors, ODbL.
- The photographs in the walk building kit are from Wikimedia Commons, under CC BY 4.0 and CC BY-SA 4.0. Authors and links: [credits.csv](apps/walk-kit/src/story/credits.csv).
- The sounds and music in The Light Before were generated with ElevenLabs.
- The pictures in The Voyagers and The Council were made with an image model on ElevenLabs. Their sound is made live, by code. Both use the typeface [Marcellus](shared/fonts/marcellus-LICENSE.txt), by Astigmatic, SIL Open Font License.
- Someone is still awake uses the typeface Grenze, by Omnibus-Type, SIL Open Font License.

Everything else: all rights reserved. You are welcome to read the code and learn from it. Please ask before using the works.
