# The rules

The one place for our rules. They hold for every work and for the book. Why they are as they are: [STUDY.md](STUDY.md).

Each rule says who checks it today:

- **[machine]** a program stops you, here and on GitHub.
- **[walk]** a program checks it, but only for *Genoa: the street of palaces*. “By hand” means that somebody has to start that check.
- **[person]** somebody has to look.
- **[not yet]** nothing checks it, or it waits for the shared engine for 3D walks, which is not built.

When a fault is found, it gets a check if a check is possible. Then change the mark here. **[person]**

## 1. Branches

```
git switch main && git pull               start from the newest main
git switch -c <what-it-does>              one branch for one piece of work
   ... work, commit, npm run check ...
git fetch && git merge origin/main        bring in what is new, and test again
git switch main && git merge --no-ff <what-it-does>
```

1. Every piece of work has its own branch, made from the newest `main`. Nothing is made straight on `main`. Only the release commit is. **[machine]** `tools/branches.mjs`: a release refuses to start, and the checks on GitHub turn red.
2. A branch is named after what it does: `palaces-doors`, not `test2`. One piece of work, one branch. **[person]**
3. The source of a work lives here, under `apps/<name>/`. No second copy in another folder or repository. **[person]**
4. Before the merge: bring the newest `main` into the branch, and run the checks there. **[person]**
5. The owner says when a branch goes into `main`. Being finished is not a yes. **[person]**
6. Going live is a second, separate yes: see [Release](README.md#release). **[person]**
7. Merge with `--no-ff`, so that one can see what came in together, and take it out together. **[machine]** as rule 1
8. After the merge, delete the branch. Do not go on working in it. **[person]**
9. Two people, or two chats, never work in the same folder on two branches. Each gets its own: `git worktree add ../concepts-<name> <branch>`. **[person]**
10. This repository is public: no passwords, keys, private addresses or home folders, on any branch. **[machine]** for the common kinds, before a build. What was pushed once stays public, so look before you push. **[person]**

## 2. The contract with the book

1. Each work tells the book about itself in `concept.json`, as [release/concept.schema.json](release/concept.schema.json) says. The book knows nothing else about it. **[machine]**
2. Tags and places come from their lists. A new one is added to the list first. **[machine]**
3. `first.json` names the files that the work needs before it can start. **[machine]**
4. Every page opens without an error and without a missing file, and is not wider than the screen. **[machine]**

## 3. Data over code

1. What is in a work is written as plain data. How things are made and drawn is code. A new work keeps its content in `src/data/*.json`. **[machine]** that the files are there, **[person]** that the content is in them
2. A new work has at most 40 KB of its own code. More is work for the shared engine, or data written as code. **[machine]**
3. Each fact is written once. Everything else reads it there. **[person]**
4. Each thing has a name. A name that does not exist stops the work and says where. **[machine]** in works on the shared engine, **[walk]** for the museum
5. No formulas, no `if` and no loops inside data. **[machine]** JSON cannot hold them
6. A list made from the scene is made again when the scene changes. **[walk]** for what can be seen from where, by hand for the narrow places
7. A thing says itself what it is. Code never guesses it from a number or a name. **[person]**

## 4. The shared library

What it holds: [shared/README.md](shared/README.md).

1. Look there first. What a second work needs moves to `shared/`. It is never copied. **[machine]** for the same file in two works, **[person]** for code that is only alike
2. A work made of painted pictures runs on `shared/engine/` and is only data, like The Voyagers and The Council. **[person]**
3. A new work has no frame loop, no listeners and no timers of its own. The engine has the one loop, the one clock and the one place for events. **[machine]**
4. The base knows nothing of three.js, the browser or any one story, so that its tests run without them. **[walk]**
5. What happens after a click is a list of named effects in the data, and each has an end. **[walk]**
6. What you see follows from the place in the story: go back, and everything goes back. What the visitor did is remembered apart. **[walk]**
7. Chance comes from a seed, never from `Math.random`. **[machine]** for new works

## 5. Speed

The limits are in [release/limits.json](release/limits.json). `npx nx test <name>` opens the work at the size of a phone and measures it.

| What | Limit | |
| --- | --- | --- |
| Download before it can start, compressed | 2000 KB | **[machine]** |
| Largest single file | 1500 KB | **[machine]** |
| Cover picture | 250 KB | **[machine]** |
| Draw calls in one frame | 200 | **[machine]** |
| Triangles in one frame | 1 million | **[machine]** |
| Shader programs | 20 | **[machine]** |
| Memory on the graphics card | 250 MB | **[machine]** |
| Canvas pixels for each screen point | 1.75 | **[machine]** |
| Other websites contacted | none | **[machine]** |
| 95% of frames on a phone | under 33 ms (*a guess*) | **[not yet]** needs a real phone |
| No frame outside a wait | over 100 ms (*a guess*) | **[not yet]** needs a real phone |

1. **A walk never lowers its resolution, detail or paint to gain speed.** Only the book may adapt itself to a weak device, with the levels in `apps/portfolio/src/data/device.json`. **[machine]** for the levels of the book, **[person]** for the walks. Kolmanskop, Galveston and the walk kit are older and still break this rule: `quality` in their `walk.js`
2. Speed comes from not drawing what cannot be seen. A thing that can be seen is never left out. **[walk]** by hand
3. The opening comes first, then what is near. Heavy work is done beside the picture, in workers, and handed over in small pieces. **[person]**
4. Sounds and pictures are files, not text inside code. **[person]**
5. What is left behind is given back to the graphics card. **[person]**
6. Before a work goes live, somebody opens it on a real phone. If nobody did, we say so. **[person]**

**Works older than the rules** may stay as they are, but may not get worse. Their numbers are under `older` in `limits.json`, and those only go down: after an improvement, run `node tools/rules.mjs --lower`. A new work gets no line there. Pages that come packed from their own build, and the book, which has its own engine, are held to weight and speed only.

## 6. Scrolling and roaming

1. The visitor moves the story. It never goes faster than it may, however hard one pushes, and never overshoots. **[walk]**
2. After looking aside, scrolling on brings the view back gently. **[person]**
3. Each text can be read for at least 1.5 seconds (*a guess*), and nothing stands in front of it. **[person]**
4. While one roams, the story waits, and one comes back to the same place. **[person]**
5. If the walk must wait, a sign shows at once and **all** input is blocked. Nothing is saved up for later. **[person]**
6. It goes on only when all is ready. After 25 seconds, or a failure, it offers a way out. **[walk]** for the waiting
7. Everything works with a finger, a mouse and a keyboard. **[person]**
8. `prefers-reduced-motion` is respected. **[machine]** that a new work looks at it, **[person]** that it is good

## 7. A solid world

The checks are in `apps/genoa-palaces/source`. Its README says how to run them.

1. Everything rests on something, for as long as it is there. **[walk]** `check-float.sh`, by hand
2. Nothing stands in another thing or goes through it, also in the moment it appears. **[walk]** the routes and the town houses; people and carts with `check-people.sh`, by hand
3. One can reach every room, and never sees through a wall. **[walk]** `reach.mjs` and `check-wall.sh`, by hand
4. No hole between two houses, in any year. **[walk]**
5. One system knows where everybody and every cart is, and decides who may go where. **[not yet]** designed, not built
6. Who stands, stands beside the way of the carts. **[walk]**
7. Nobody waits for ever: who waits has a reason and a limit. **[walk]** for carts, by hand

## 8. True and invented

1. Each text stands in its right place and year, and its facts are checked against a source. **[walk]** that place and year exist, **[person]** for the facts
2. What is not certain, or made up, is said so. **[person]**
3. Each sound, picture, map and typeface has its author and licence in the [credits](README.md#credits). **[person]**

## See where a work stands

```
npm run check                     the fast rules, then the tests of what changed
npm run test:own                  the tests that a work brings along
node tools/rules.mjs              every work: code, files, events
node tools/measure.mjs <name>     one built work, measured at the size of a phone
node tools/branches.mjs           did all work come in by a merge?
```
