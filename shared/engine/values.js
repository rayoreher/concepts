// How numbers in the data change with the time of the story.
export const between = (a, b, v) => Math.max(a, Math.min(b, v))
const WAYS = { line: u => u, soft: u => u * u * (3 - 2 * u), step: () => 0, slow: u => u * u, fast: u => Math.pow(u, .55) }
/**
 * A number, or keys on the clock: [[time, value], [time, value, way]]. The way says how it gets there: line, soft, step, slow, fast.
 * { "by": "hold", "keys": [...] } follows how long the visitor has held the button, from 0 to 1.
 */
export function value(v, t, S) {
  if (v === undefined) return 1
  if (typeof v === 'number') return v
  if (!Array.isArray(v)) return value(v.keys, S[v.by])
  if (t <= v[0][0]) return v[0][1]
  for (let i = 1; i < v.length; i++) if (t < v[i][0]) { const [a, x] = v[i - 1], [b, y, way = 'soft'] = v[i]; if (!WAYS[way]) throw Error(`no way is called "${way}"`); return x + (y - x) * WAYS[way]((t - a) / (b - a)) }
  return v[v.length - 1][1]
}
/** Chance that is the same for everybody. */
export const seeded = seed => () => (seed = seed * 16807 % 2147483647) / 2147483647
export const hex = c => { if (!/^#[0-9a-f]{6}$/i.test(c)) throw Error(`"${c}" is not a colour like #rrggbb`); return c }
export const rgb = c => { const n = parseInt(hex(c).slice(1), 16); return `${n >> 16},${n >> 8 & 255},${n & 255}` }
