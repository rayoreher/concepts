Files used by more than one app. An app asks for them with `"shared": ["three.min.js"]` in its `concept.json`, and the build copies them in.

## three.min.js


three.js, Copyright 2010-2023 Three.js Authors, MIT licence: https://github.com/mrdoob/three.js/blob/dev/LICENSE

## engine/

Runs works that are made of painted pictures. The work itself is only data, in `src/data/`:

```
story.json      how it moves ("scroll" or "press"), how long it is, what happens when, the text at the end
pictures.json   the pictures, and their size
shots.json      which picture from when to when, how the camera moves, and the light on top of it
words.json      the lines on the screen, and the buttons
sound.json      the voices that follow the story, and the single sounds
```

Values that change are keys on the clock: `[[time, value], [time, value, "slow"]]`. The engine has the one frame loop, the one place for events, and it stops with a message when a name in the data is wrong. Open a work with `?events` to see the last 50 events. Used by `apps/voyagers` and `apps/council`. The book uses `values.js` and `sound.js` too.

## spell/

| file | what it is |
| --- | --- |
| `gate.js` | the dark with an ember, between the book and a story |
| `arrive.js`, `arrive.json` | the flight that hides a story until it is ready. The build writes it into every story |
| `return.js` | the eye in the corner that leads back to the book. The build puts it into every story |
| `runes.js`, `sign.js` | the alphabet of the book, and how a line of text becomes a rune or a seal |

A story does nothing for this: `tools/build.mjs` adds it.

## fonts/

`marcellus.woff2` is Marcellus, Copyright 2012 Brian J. Bonislawsky DBA Astigmatic, SIL Open Font License 1.1: see `fonts/marcellus-LICENSE.txt`.
