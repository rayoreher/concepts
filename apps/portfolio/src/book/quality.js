// How much a device can carry. The levels are in data/device.json, from light to best:
// sharp: share of the screen's own points that are painted, most: never more points for one point of the page, smooth: how often every edge is looked at, shadow: size of the shadows, every: they are drawn anew in every so many pictures.
// The book starts with a guess, then watches itself: too slow, and it takes one level less; enough room for long enough, and it takes one more.
const KEY = 'concepts.level', middle = a => [...a].sort((x, y) => x - y)[a.length >> 1]
export const points = (L, screen) => Math.min(screen * L.sharp, L.most)

const today = () => Math.floor(Date.now() / 864e5)
/** Where to start: what this device did well last time, or a guess. memory: in GB, where the browser tells. saved: what notes() gave. lid: no higher than this, because it was tried not long ago and was too slow. */
export function first(D, { touch, memory, saved, day = today() }) {
  const n = id => D.levels.findIndex(l => l.id === id), [id, tried] = (saved ?? '').split(' '), had = n(id), top = D.levels.length - 1
  return { n: had >= 0 ? had : n(memory && memory <= D.start.memory ? D.start.small : touch ? D.start.touch : D.start.mouse), lid: had >= 0 && tried && day - tried < D.watch.days ? had : top }
}
/** The judge. start: what first() gave; set(n, lid): takes level n. The only thing it trusts is how many pictures come: how long a card works cannot be seen, because many phones work on several pictures at once. */
export function judge(D, { n, lid }, set) {
  const W = D.watch; let times = [], works = [], skip = W.skip, sum = 0, since = 0, rose = Infinity, still = 9, slow = W.slow, fell = null
  const clear = () => { times = []; works = []; sum = 0; skip = W.skip }, go = k => { rose = k > n ? 0 : Infinity; n = k; clear(); since = 0; set(n, lid) }
  return {
    get level() { return n },
    /** How long after its start a picture was done, where that can be measured. */
    work(ms) { works.push(ms) },
    /** ms: from the last picture to this one. quiet: nothing is going on that a small stop would spoil. */
    frame(ms, quiet) {
      if (ms > 2000) return clear() // the page was away
      since += ms / 1000; rose += ms / 1000; still = quiet ? still + ms / 1000 : 0; if (skip > 0) { skip -= ms / 1000; return }
      const trying = rose < W.again; times.push(ms); sum += ms / 1000; if (times.length < (trying ? W.frames / 2 : W.frames) && (sum < W.most || times.length < 5)) return // a very slow device is not kept waiting
      const t = middle(times), mean = sum * 1000 / times.length, late = times.filter(q => q > slow).length / times.length, w = works.length > 2 ? middle(works) : null; times = []; works = []; sum = 0
      if (trying && (t > slow || late > W.late)) { lid = n - 1; return go(lid) } // one more was too much: back, and not again
      if (t <= slow) { fell = null; if (n < lid && still > .8 && since > W.wait) go(n + 1); return }
      // a phone that saves its battery shows few pictures, whatever there is to do. Either it is done early, or nothing gets better on the way down: then it gets its points back
      if (w !== null && w < t * W.busy) { slow = t * 1.3; return }
      if (n === 0) { if (fell && mean > fell.mean * .94) { slow = t * 1.3; const k = fell.n; fell = null; go(k); rose = Infinity } return }
      if (quiet || t > W.awful) { fell ??= { n, mean }; go(Math.max(0, n - (t > W.awful ? 2 : 1))) }
    }
  }
}
export const saved = () => { try { return localStorage.getItem(KEY) } catch { return null } }
/** What to remember: the level, and the day, if one more was too much. */
export const notes = (D, n, lid) => D.levels[n].id + (lid === n && n < D.levels.length - 1 ? ' ' + today() : '')
export const save = text => { try { localStorage.setItem(KEY, text) } catch {} }

/** Measures how long after its start a picture is done. On many phones that is two or three pictures later, and still every picture comes in time. start() before it is drawn, stop() right after; not every time, asking costs a little too. */
export function watch(gl, tell, each = 7) {
  let n = 0, from = 0, busy = false
  return { start() { from = performance.now() }, stop() {
    if (busy || n++ % each) return; const f = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); if (!f) return; gl.flush(); busy = true; const at = from
    const ask = () => { const s = gl.clientWaitSync(f, 0, 0), ms = performance.now() - at; if (s === gl.TIMEOUT_EXPIRED && ms < 500) return setTimeout(ask, 1); gl.deleteSync(f); busy = false; if (s !== gl.WAIT_FAILED) tell(ms) }; setTimeout(ask)
  } }
}
