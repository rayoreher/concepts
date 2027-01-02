// How much a device can carry. The levels are in data/device.json, from light to best:
// sharp: share of the screen's own points that are painted, most: never more points for one point of the page, smooth: how often every edge is looked at, shadow: size of the shadows, every: they are drawn anew in every so many pictures.
// The book starts with a guess, then watches itself: too slow, and it takes one level less; enough room for long enough, and it takes one more.
const KEY = 'concepts.level', middle = a => [...a].sort((x, y) => x - y)[a.length >> 1]
export const points = (L, screen) => Math.min(screen * L.sharp, L.most)

/** Where to start: what this device did well last time, or a guess. memory: in GB, where the browser tells. */
export function first(D, { touch, memory, saved }) {
  const n = id => D.levels.findIndex(l => l.id === id), had = n(saved); return had >= 0 ? had : n(memory && memory <= D.start.memory ? D.start.small : touch ? D.start.touch : D.start.mouse)
}
/** The judge. screen: points of the screen for one point of the page; set(n): takes level n. */
export function judge(D, n, screen, set) {
  const W = D.watch, all = D.levels, top = all.length - 1, size = i => points(all[i], screen) ** 2
  let times = [], works = [], skip = W.skip, sum = 0, since = 0, rose = Infinity, lid = top, still = 9
  const go = k => { if (k === n) return; if (k > n) rose = 0; else if (rose < W.again) lid = Math.max(0, n - 1); n = k; clear(); since = 0; set(n) }, clear = () => { times = []; works = []; sum = 0; skip = W.skip }
  return {
    get level() { return n },
    /** How long the device really worked on a picture, where that can be measured. */
    work(ms) { works.push(ms) },
    /** ms: from the last picture to this one. quiet: nothing is going on that a small stop would spoil. */
    frame(ms, quiet) {
      if (ms > 2000) return clear() // the page was away
      since += ms / 1000; rose += ms / 1000; still = quiet ? still + ms / 1000 : 0; if (skip > 0) { skip -= ms / 1000; return } times.push(ms); sum += ms / 1000; if (times.length < W.frames && (sum < W.most || times.length < 5)) return // a very slow device is not kept waiting
      const t = middle(times), w = works.length > 2 ? middle(works) : null; times = []; works = []; sum = 0
      // a phone that saves its battery shows few pictures and has little to do: fewer points would not help it
      if (t > W.slow && (w === null || w > t * W.busy)) { if (n > 0 && (quiet || t > W.awful)) go(Math.max(0, n - (t > W.awful ? 2 : 1))); return }
      if (w !== null && n < lid && still > .8 && since > W.wait && w * size(n + 1) / size(n) < W.room) go(n + 1)
    }
  }
}
export const saved = () => { try { return localStorage.getItem(KEY) } catch { return null } }
export const save = id => { try { localStorage.setItem(KEY, id) } catch {} }

/** Measures how long the graphics card works on a picture. start() before it is drawn, stop() right after; not every time, asking costs a little too. */
export function watch(gl, tell, each = 7) {
  let n = 0, from = 0, busy = false
  return { start() { from = performance.now() }, stop() {
    if (busy || n++ % each) return; const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!f) return; gl.flush(); busy = true; const at = from
    const ask = () => { const s = gl.clientWaitSync(f, 0, 0), ms = performance.now() - at; if (s === gl.TIMEOUT_EXPIRED && ms < 500) return setTimeout(ask, 1); gl.deleteSync(f); busy = false; if (s !== gl.WAIT_FAILED) tell(ms) }; setTimeout(ask)
  } }
}
