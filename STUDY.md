# What we have, and what others do

The reasons behind [RULES.md](RULES.md). Measured on 2 January 2027.

## What we have

Opened at the size of a phone (390 × 844, 3 pixels per point), at up to six places along the scroll. Bold is over the limit.

| Work | Own code | Listeners | Download | Draw calls | Triangles | Graphics memory |
| --- | --- | --- | --- | --- | --- | --- |
| The book | its own engine | – | 1959 KB | 16 | 0.08 M | 98 MB |
| The Council | 1 KB | 0 | 602 KB | – | – | – |
| The Voyagers | 1 KB | 0 | 1042 KB | – | – | – |
| Walk building kit | **108 KB** | **23** | 1270 KB | – | – | – |
| Kolmanskop | **295 KB** | **22** | 290 KB | 65 | **1.03 M** | 191 MB |
| Galveston | **208 KB** | **23** | 266 KB | **291** | **1.10 M** | 156 MB |
| Someone is still awake | 27 KB | **13** | **4383 KB**, it loads pictures ahead | 4 | – | 110 MB |
| The Light Before | **56 KB** | **14** | **2261 KB** | 17 | – | 48 MB |
| Holes in the Sky | **94 KB** | **13** | **2533 KB** | 20 | 0.07 M | 39 MB |
| Genoa: the river | packed page | – | **3354 KB** | 154 | **1.04 M** | 188 MB |
| Genoa: the harbour | packed page | – | **4824 KB** | **288** | **1.75 M** | 196 MB |
| Genoa: the lost street | packed page | – | **7862 KB** | **264** | **1.26 M** | **354 MB** |
| Genoa: the palaces | packed page | – | **4316 KB** | **459** | 0.98 M | **267 MB** |

The palaces were only measured at two places and the lost street at three, because they are slow to draw without a graphics card. Their real peak may be higher: with a graphics card the palaces reached 1.3 million triangles.

**Good, and worth keeping**

- In both walks everything is worked out from one time value, so scrolling back undoes it.
- Years, words, camera path and light are already lists of numbers. *Someone is still awake* has its places and words in one small file.
- The walks build their shapes from code, so they download very little: about 270 KB with three.js.

**What the rules are for**

- **The engine is copied, not shared.** 90% of the walk kit's engine is also inside Galveston. About 30% of Kolmanskop's `walk.js` is the same code as Galveston's. A mistake has to be fixed in each copy.
- **Each work listens to the browser by itself**, 13 to 23 times, with its own keys and its own drag.
- **Content sits inside code.** Houses, people and days are functions with the numbers inside. To move a house you must read a program.
- **Pictures and sound inside code.** The sounds of two works are text inside a script of about 3 MB. Everybody waits for them, also with the sound off.
- **Someone is still awake** gets its typeface from Google, so each visit also contacts Google. The file could live here.
- **The Light Before and Holes in the Sky** do not look at `prefers-reduced-motion`.
- **Only Someone is still awake** has a button that stops its own movement.

## What others do

**Data and engine.** Game makers keep the engine apart from the content: [Cornell's game course](https://www.cs.cornell.edu/courses/cs3152/2026sp/lectures/lecture11/slides-11.pdf) teaches that the engine sets what is possible and the content is data. [Game Programming Patterns](https://gameprogrammingpatterns.com/type-object.html) names the price: it gets harder to define *behaviour* in data. Its answer is a fixed set of behaviours that the data picks from. That is our rule 4.2.

**Don't invent a language.** The [same book](https://gameprogrammingpatterns.com/bytecode.html) warns about small languages inside data: "these things tend to grow like vines". That is why our rules forbid formulas in data. The makers of 3D file formats go further, with [behaviour graphs in glTF](https://www.khronos.org/news/press/gltf-interactivity-extension-submitted-for-ratification). That is too much for us today.

**Animation as data.** [Theatre.js](https://www.theatrejs.com/docs/latest/getting-started/with-html-svg) keeps all keys in a JSON file, and the tool that edits them stays out of the finished page. We do the same without the library.

**Events.** Unity and Unreal both put a layer between devices and meaning: the game knows [actions](https://docs.unity3d.com/Packages/com.unity.inputsystem@1.19/manual/Actions.html), not keys. On central events, [Game Programming Patterns](https://gameprogrammingpatterns.com/event-queue.html) is careful: a central queue is still "a global variable", the world may have changed when the event arrives, and events can run in circles. Its advice is to let events carry their details, to not send events while handling one, and to keep a log. Those are our rules 3.4 to 3.6.

**Clock.** [Its chapter on the game loop](https://gameprogrammingpatterns.com/game-loop.html) shows how steps of different length make a game behave differently on each computer. Our scroll part is safe, because it is worked out from one value. Only the days you can stay in need care.

**Drawing.** [PlayCanvas](https://developer.playcanvas.com/user-manual/optimization/guidelines/) gives 100 to 200 draw calls as a rough target for cheap phones, and says not to animate people nobody sees. [Mozilla](https://developer.mozilla.org/en-US/docs/Web/API/WebGL_API/WebGL_best_practices) says to draw in few calls, to free things yourself and to be ready for the graphics card to stop. [three.js](https://threejs.org/manual/en/how-to-dispose-of-objects.html) does not free memory by itself.

**Weight.** [Alex Russell's numbers for 2026](https://infrequently.org/2025/11/performance-inequality-gap-2026/), for a cheap phone on a normal connection, allow about 2 MB in total for a page that starts in 3 seconds, and less when much of it is code.

**Making rules hold.** [web.dev](https://web.dev/articles/incorporate-performance-budgets-into-your-build-tools): put the limits in the build, so that a page over its budget is not merged. A rule that nobody checks is a wish.

**Movement.** The [web accessibility guidelines](https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide.html) ask for a way to pause what moves by itself for more than five seconds next to other content. [web.dev](https://web.dev/articles/prefers-reduced-motion) explains that for some people less movement is a medical need.

## Which numbers are ours

200 draw calls and 2000 KB come from the sources above. **These are our own choice**, set near the best works we have: 1 million triangles, 250 MB of graphics memory, 20 shaders, 1.75 pixels, 40 KB of code, 1500 KB for a file. Test them on a real cheap phone and change them if they are wrong.

The pages of PlayCanvas, web.dev and Game Programming Patterns were read in the authors' own copies on GitHub. Cornell, Unity, Khronos, Theatre.js and three.js were read only through search summaries.
