// Which stories belong together, and which ones answer to a word. Only the contract in concept.json is read, so a new story finds its place alone.
const plain = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), split = s => plain(s).split(/[^a-z0-9]+/).filter(Boolean)
/** The orbs of one way of grouping: [{ name, of: [numbers of the stories] }]. */
export function groups(works, way) {
  const m = new Map(), rest = [], put = (k, i) => m.has(k) ? m.get(k).push(i) : m.set(k, [i])
  works.forEach((w, i) => {
    if (way.from === 'years') w.years ? put(`The ${Math.floor(w.years[0] / 100) * 100}s`, i) : rest.push(i)
    else if (way.from === 'tags') { const t = Object.keys(way.of).find(t => w.tags.includes(t)); t ? put(way.of[t], i) : rest.push(i) }
    else w[way.from] ? put(w[way.from], i) : rest.push(i)
  })
  let out = [...m].map(([name, of]) => ({ name, of }))
  // places with a single story share one orb, until a second story from there comes
  if (way.from === 'where') { const one = out.filter(g => g.of.length === 1); if (one.length > 1) { out = out.filter(g => g.of.length > 1); rest.push(...one.flatMap(g => g.of)) } }
  out.sort(way.from === 'years' ? (a, b) => a.name.localeCompare(b.name) : (a, b) => b.of.length - a.of.length)
  return rest.length ? [...out, { name: way.rest, of: rest.sort((a, b) => a - b) }] : out
}
/** One letter wrong, missing, too many or changed with its neighbour. */
function close(a, b) { if (Math.abs(a.length - b.length) > 1) return false; let i = 0; while (i < a.length && a[i] === b[i]) i++; const x = a.slice(i), y = b.slice(i); return x.slice(1) === y.slice(1) || x === y.slice(1) || x.slice(1) === y || (x[0] === y[1] && x[1] === y[0] && x.slice(2) === y.slice(2)) }
/** Gives a function that takes what was typed and returns the numbers of the stories that answer, the best first. */
export function finder(works, tags, weight) {
  const index = works.map(w => Object.entries(weight).flatMap(([k, n]) => split(k === 'tags' ? w.tags.map(t => tags[t]).join(' ') : [w[k] ?? ''].flat().join(' ')).map(word => [word, n])))
  const score = (i, q, wrong) => {
    let s = 0; const y = works[i].years, n = q.match(/^(\d{4})(s?)$/); if (n && y && +n[1] + (n[2] && n[1].endsWith('00') ? 99 : n[1].endsWith('0') ? 9 : 0) >= y[0] && +n[1] <= y[1]) s = 3 + 3 * (Math.floor(y[0] / 100) === Math.floor(n[1] / 100))
    for (const [word, k] of index[i]) s = Math.max(s, word === q ? k + 1 : word.startsWith(q) ? k : q.length > 3 && word.includes(q) ? k * .6 : wrong && k > 2 && q.length > 3 && (close(q, word) || close(q, word.slice(0, q.length))) ? k * .4 : 0)
    return s
  }
  const small = new Set(['the', 'a', 'an', 'of', 'in', 'to', 'and', 'with', 'for', 'about', 'story', 'stories'])
  return text => {
    const typed = split(text), long = typed.filter(q => !small.has(q)), all = long.length ? long : typed; if (!all.length) return null
    const known = all.map(q => works.some((w, i) => score(i, q))) // a word that nobody has may be written wrong
    const found = works.map((w, i) => ({ i, s: all.map((q, j) => score(i, q, !known[j])) })), every = found.filter(f => f.s.every(Boolean)), some = every.length ? every : found.filter(f => f.s.some(Boolean))
    return some.map(f => ({ i: f.i, s: f.s.reduce((a, b) => a + b, 0) })).sort((a, b) => b.s - a.s || a.i - b.i).map(f => f.i)
  }
}
