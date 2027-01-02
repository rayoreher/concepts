// What a room may hold, and how to find mistakes in data/room.json. tools/check.mjs uses this before every build.
// at: [right, away from you, up]. Things on the table need no "up". All angles are in degrees.
/** Every kind of thing with the numbers it needs. Its shape is made in things.js. */
export const KINDS = {
  candle: { at: 2, high: 1 }, // burns
  stump: { at: 2, high: 1, smoke: 1 }, // burned down; smoke: 0 if that was long ago, up to 1 if it has just gone out
  web: { at: 3, size: 1, turn: 1, tip: 1, look: 1 }, // at: the corner it grows from; look: 0, 1 or 2
  cable: { from: 2, to: 2, over: 1, thick: 1 } // from: [right, share of the book's height], and left of -1 it hangs on the cover; to: the way it runs, over the edge of the table and along the floor into the dark
}
const FOOT = { candle: .1, stump: .12 }
/** The mistakes in a room, in words. parts and tops: the names that the crowd of stones may use. */
export function roomFaults(room, { parts, tops } = {}) {
  const bad = [], count = v => Array.isArray(v) ? v.every(Number.isFinite) ? v.length : 0 : Number.isFinite(v) ? 1 : 0
  // how far a cable on the table stays away from a place. It runs straight from the book to the edge
  const away = ([X, Y], [x, y], [w, d]) => { const n = Math.hypot(X, Y), a = X / n, b = Y / n, k = Math.min(w / 2 / Math.abs(a), d / 2 / Math.abs(b)), t = Math.max(k * .5, Math.min(k + .2, x * a + y * b)); return Math.hypot(x - a * t, y - b * t) }
  const look = (things, where, table) => { const seen = new Set()
    for (const t of things) { const name = `${where}: "${t.id ?? '(no id)'}"`, kind = KINDS[t.is]
      if (!t.id || seen.has(t.id)) bad.push(`${name} needs its own "id"`); seen.add(t.id)
      if (!kind) { bad.push(`${name} is a "${t.is}". Known: ${Object.keys(KINDS).join(', ')}`); continue }
      for (const k in kind) if (count(t[k]) !== kind[k]) bad.push(`${name} needs "${k}" with ${kind[k]} number${kind[k] > 1 ? 's' : ''}`)
      for (const k in t) if (!(k in kind) && k !== 'id' && k !== 'is') bad.push(`${name}: a ${t.is} knows no "${k}"`)
      const r = FOOT[t.is]; if (!r || count(t.at) !== 2) continue
      if (!table) { bad.push(`${name} must stand on a table`); continue }
      const [x, y] = t.at.map(Math.abs), [w, d] = table.size, b = table.book
      if (x + r > w / 2 + .01 || y + r > d / 2 + .01) bad.push(`${name} hangs over the edge of the table`)
      if (x - r < b.half && y - r < b.high[1] / 2) bad.push(`${name} stands in the book`)
      for (const c of things) if (c.is === 'cable' && count(c.to) === 2 && away(c.to, t.at, table.size) < r + c.thick + .05) bad.push(`${name} stands in the way of "${c.id}"`) } }
  look(room.things, 'room'); for (const n of ['wide', 'tall']) if (room.tables[n]) look(room.tables[n].things, n, room.tables[n]); else bad.push(`the table "${n}" is missing`)
  const c = room.crowd; if (parts) for (const p of c.parts) if (!parts.includes(p)) bad.push(`crowd: no part is called "${p}"`)
  if (tops) for (const p of c.tops) if (!tops.includes(p)) bad.push(`crowd: no top is called "${p}"`)
  const colours = (v, at) => { if (typeof v === 'string') { if (v.startsWith('#') && !/^#[0-9a-f]{6}$/i.test(v)) bad.push(`${at}: "${v}" is not a colour like #rrggbb`) } else if (v && typeof v === 'object') for (const k in v) colours(v[k], at + '.' + k) }; colours(room, 'room')
  return bad
}
