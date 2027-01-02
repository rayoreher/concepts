// The contract between a story and the book. What a story must tell is data: release/concept.schema.json. Here every concept.json is held to it, and every mistake is said in words.
import { existsSync, statSync } from 'node:fs'
import { all, json } from './concepts.mjs'
import { jpgSize } from './head.mjs'
import { sigilFault } from '../shared/spell/sign.js'
const S = json('release/concept.schema.json'), COVER = { wide: 1000, high: 560, kb: 250 }, DARK = .3
/** The lines of concept.json that the home page gets. */
export const HOME = Object.keys(S.properties).filter(k => S.properties[k].home)
const lists = {}, allowed = f => lists[f] ??= (l => Array.isArray(l) ? l : Object.keys(l))(json(f)), is = { string: v => typeof v === 'string', integer: Number.isInteger, array: Array.isArray, object: v => !!v && typeof v === 'object' && !Array.isArray(v) }
/** What is wrong with one value: a list of sentences. */
function wrong(v, rule) {
  if (!is[rule.type](v)) return [`must be ${rule.type === 'array' ? 'a list' : rule.type === 'integer' ? 'a whole number' : rule.type === 'object' ? 'a group of lines' : 'a text'}`]
  const out = [], n = rule.type === 'string' ? v.trim().length : v.length, [least, most, what] = rule.type === 'string' ? [rule.minLength, rule.maxLength, 'letters'] : [rule.minItems, rule.maxItems, 'entries']
  if (n < least) out.push(`has ${n} ${what}, at least ${least} are needed`); if (n > most) out.push(`has ${n} ${what}, ${most} is the most`)
  if (rule.pattern && !RegExp(rule.pattern, 'i').test(v)) out.push(`cannot be “${v}”`)
  if (rule.from && !allowed(rule.from).includes(v)) out.push(`does not know “${v}”. Use one from ${rule.from}, or add it there first`)
  if (rule.items) for (const x of v) out.push(...wrong(x, rule.items)); return out
}
const bright = hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).reduce((s, v, i) => s + v * [.3, .59, .11][i], 0)
/** Every mistake in every story. */
export function faults(stories = all().filter(c => c.id !== 'portfolio'), D = json('apps/portfolio/src/data/orbs.json')) {
  const bad = [], seen = {}
  for (const { id, ...c } of stories) {
    const say = (k, m) => bad.push(`${id}: "${k}" ${m}${S.properties[k] ? `\n    ${k}: ${S.properties[k].description}` : ''}`), ok = {}
    for (const k of S.required) if (!(k in c)) say(k, 'is missing')
    for (const [k, v] of Object.entries(c)) { if (!S.properties[k]) { say(k, `is not a line of the contract. It knows: ${Object.keys(S.properties).slice(1).join(', ')}`); continue } const m = wrong(v, S.properties[k]); ok[k] = !m.length; for (const q of m) say(k, q) }
    for (const k of ['title', 'light', 'sigil']) if (ok[k]) { const v = k + c[k].toLowerCase(); if (seen[v]) say(k, `is the same as in ${seen[v]}`); seen[v] = id }
    if (ok.sigil) { const m = sigilFault(c.sigil); if (m) say('sigil', m) }
    if (ok.light && bright(c.light) < DARK) say('light', 'is too dark to be seen in the book')
    if (ok.years && c.years[0] > c.years[1]) say('years', 'must be [first, last]')
    if (ok.tags) { if (c.tags.includes('true-story') && !c.years) say('years', 'is missing, and this is a true story')
      for (const w of D.ways) if (w.from === 'tags') { const n = Object.keys(w.of).filter(t => c.tags.includes(t)); if (n.length !== 1) say('tags', `must hold exactly one of ${Object.keys(w.of).join(', ')}, for the orbs “${w.name}”. There ${n.length ? 'are ' + n.length : 'is none'}`) } }
    const pic = `apps/${id}/cover.jpg`; if (!existsSync(pic)) bad.push(`${id}: cover.jpg is missing. It is the picture of the story in the book`)
    else try { const [w, h] = jpgSize(pic), kb = Math.round(statSync(pic).size / 1024); if (w < COVER.wide || h < COVER.high) bad.push(`${id}: cover.jpg is ${w} by ${h}. At least ${COVER.wide} by ${COVER.high} is needed`); if (kb > COVER.kb) bad.push(`${id}: cover.jpg has ${kb} KB, ${COVER.kb} is the most`) } catch (e) { bad.push(`${id}: ${e.message}`) }
    if (!existsSync(`apps/${id}/first.json`)) bad.push(`${id}: first.json is missing. Build the story and run: node tools/first.mjs ${id}`)
  }
  return bad
}
