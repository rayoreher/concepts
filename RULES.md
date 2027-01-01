# Rules for every work

**Data says what. The engine does it.** A work is a folder of data: places, years, light, people, words. One shared engine reads the data, builds the scene and runs it. If you can write it as data, don't write it as code.

Each rule says who checks it:

- **[machine]** `npm run check` stops you today.
- **[engine]** the shared engine will check it when it reads the data. A first small engine exists for works made of painted pictures: [shared/engine](shared/README.md), used by The Voyagers and The Council. The one for the 3D walks is not built yet: see [Order of work](#order-of-work).
- **[person]** somebody has to look.

The limits are in [release/limits.json](release/limits.json). Why these rules: [STUDY.md](STUDY.md).

## 1. Data first

1. Every work keeps its content in `src/data/*.json`. JSON cannot hold code, so content and code cannot mix. **[machine]**
2. A work has at most 40 KB of its own code. More than that is engine work, or data written as code. **[machine]**
3. Each thing has a name (`id`). Other data uses the name, never a position in a list. **[engine]**
4. The engine checks all data before it draws. A wrong name, a missing field or an unknown word stops the page and says which file and which line of data. **[engine]**
5. Units are always the same: metres, seconds, degrees, hours from 0 to 24, colours as `#rrggbb`. **[engine]**
6. No formulas, no `if`, no loops inside data. When data is not enough, write a named part in `src/parts/` and let the data call it by name. **[engine]**
7. When a second work needs the same part, it moves to the engine. Never copy it. **[person]**

```
apps/<name>/src/
  index.html            loads the engine, nothing else
  data/story.json       years, words, sources, what is invented
  data/path.json        the camera: where, when, looking where
  data/light.json       sun, sky, fog, through the time of the story
  data/things.json      what stands where, from when to when
  data/cast.json        who is there, when, doing which behaviour
  data/events.json      when this happens, do that
  data/sound.json       which sound, where, when
  parts/                only what data cannot say
shared/engine/          everything else
```

## 2. One clock

1. There is one frame loop, and it belongs to the engine. **[machine]**
2. What you see is worked out from the time of the story. Go back, and everything goes back. Nothing depends on what was drawn before. **[person]**
3. People who live on their own, in a day you can stay in, move with real seconds. The engine never hands out a step longer than 0.1 s, so a slow phone makes no jumps. **[engine]**
4. Chance comes from a seed in the data, never from `Math.random`. The same work looks the same for everyone, and in every test. **[machine]**
5. Waiting is a time in the data, never a `setTimeout`. A hidden page stops everything, sound too. **[machine]** for the timers

## 3. One place for events

```
finger, mouse, key, scroll  ->  action  ->  event  ->  what the data says
```

1. Only the engine listens to the browser. **[machine]**
2. The engine turns each input into an **action**: `go`, `look`, `press`, `hold`, `enter`, `leave`, `help`, `sound`. A work knows actions, never keys or fingers. So mouse, touch and keyboard always work, in every work. **[engine]**
3. Things that happen are **events** with a name from one list: `time.reached`, `place.entered`, `thing.pressed`, `hold.done`, `day.started`. A new name is added to the list first. **[engine]**
4. Events are collected and handed out once per frame, in order. An event that is made while another is handled waits for the next frame, so events cannot run in circles. **[engine]**
5. An event carries what it needs to know (who, where, when). Whoever receives it does not go looking. **[engine]**
6. With `?events` in the address, the page shows the last 50 events. **[engine]**

```json
{ "when": "thing.pressed", "id": "hospital-door", "do": "enter", "room": "ward" }
{ "when": "time.reached", "at": 13.9, "do": "say", "text": "opera" }
```

## 4. Movement and behaviour

1. Animation is data: keys on the clock, `[time, value]`, with a named way between them (`line`, `soft`, `step`). **[engine]**
2. Behaviours have names and the engine owns them: `stand`, `walk`, `sit`, `carry`, `sweep`, `talk`, `wait`, `look-at`. Data gives who, where, when and how fast. **[engine]**
3. Who is out of sight does not move. Who is far away moves less often. **[engine]**
4. `prefers-reduced-motion` is always respected: no drifting, no shaking, cuts in place of camera flights. **[machine]** that the work looks at it, **[person]** that it is good
5. Anything that moves by itself for more than 5 seconds next to something to read can be paused. **[engine]**

```json
{ "id": "sweeper", "looks": "worker-1925", "from": 10.7, "to": 12.4, "behaviour": "sweep", "along": "main-street", "speed": 0.4 }
```

## 5. Camera

1. One camera, moved only by the engine, along keys in `path.json`. **[engine]**
2. The visitor moves it. It never goes forward by itself, except for a short answer to something they did. **[person]**
3. It always stands on the ground of the scene, at the height of a person's eyes, and never rolls. Another height is written in the data with the reason. **[engine]**
4. It cannot go through walls, and turns at most 90 degrees in one screen of scrolling. **[engine]**
5. Every key must work on a tall phone and on a wide screen. **[person]**

## 6. What you can touch

1. Everything you can do works with a finger, a mouse and a keyboard. **[engine]**
2. Buttons are at least 44 points high, are real buttons, and say what they do. **[engine]**
3. The story never stops for someone who finds nothing to press. After a few seconds the engine shows the way. **[engine]**
4. Each action gets an answer within 0.1 s, seen or heard. **[person]**

## 7. Weight and speed

Measured at the size of a phone, each time a work is tested:

| What | Limit | |
| --- | --- | --- |
| Download before it can start, compressed | 2000 KB | **[machine]** |
| Largest single file | 1500 KB | **[machine]** |
| `cover.jpg` | 250 KB | **[machine]** |
| Draw calls in one frame | 200 | **[machine]** |
| Triangles in one frame | 1 million | **[machine]** |
| Shader programs | 20 | **[machine]** |
| Memory on the graphics card | 250 MB | **[machine]** |
| Canvas pixels for each screen point | 1.75 | **[machine]** |
| Other websites contacted | none | **[machine]** |

1. The first picture comes first. Sound, rooms and later years are fetched when they are near. **[engine]**
2. Sounds and pictures are files, not text inside code. Packed inside code, they must all arrive before the work can start. **[person]**
3. The engine lowers the quality by itself when frames are slow: first pixels, then shadows, then far things. **[engine]**
4. What is left behind is given back to the graphics card. **[engine]**
5. If the graphics card stops, the page says so and can start again. **[engine]**
6. Before a work goes in the window, somebody opens it on a real, cheap phone. Counts cannot tell how it feels. **[person]**

## 8. True and invented

1. Each true story says on its own page what is known, what is not certain and what is made up, with sources. **[person]**
2. Every sound, picture, map and typeface has its author and licence in the work's data. **[engine]**

## Works older than the rules

They are allowed to stay as they are, but not to get worse. Their numbers of today are under `older` in `release/limits.json`.

- A number there can only go down. When you improve a work, `npm run check` asks you to run `node tools/rules.mjs --lower`.
- A new work gets no line there.
- The four Genoa walks are finished pages without their sources. Only weight and speed are checked.

## See the numbers

```
node tools/rules.mjs                          # every work: code, files, events
npx nx build galveston
node tools/measure.mjs galveston              # one work, opened at the size of a phone
```

## Order of work

1. **The engine's core**: clock, events, camera, quality, words and sound. Start from Kolmanskop: it is the newest walk, it draws with the fewest calls, and its years, words, path and light are already lists.
2. **Kolmanskop** becomes the first work made of data.
3. **Galveston** on the same engine. If that needs a change in the engine for Galveston alone, the engine is wrong.
4. **The story works**: Someone is still awake, The Light Before, Holes in the Sky.
5. The Genoa walks, if their sources are found.
