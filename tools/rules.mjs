// The rules of RULES.md that a machine can read in the files. check.mjs runs it before every build.
//   node tools/rules.mjs          says what each work has, next to its limit
//   node tools/rules.mjs --lower  after an improvement, writes the new lower numbers into release/limits.json
import { createHash } from 'node:crypto'
import { existsSync, readFileSync, readdirSync, statSync, writeFileSync } from 'node:fs'
import { all, json } from './concepts.mjs'

const files = d => existsSync(d) ? readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? files(`${d}/${f.name}`) : [`${d}/${f.name}`]) : []
const count = (t, r) => (t.match(r) ?? []).length
const LISTEN = /addEventListener\(|\.on(?:click|dblclick|input|change|scroll|resize|wheel|blur|focus|pointer\w+|mouse\w+|touch\w+|key\w+)\s*=(?!=)|\son(?:click|input|change|pointer\w+|key\w+)=["']/g

/** What one work has: its own code, and how often it does by hand what belongs to the engine. */
export function read(id) {
  const src = `apps/${id}/src`, mine = files(src), data = mine.filter(f => f.startsWith(src + '/data/'))
  const code = mine.filter(f => /\.(js|mjs|html)$/.test(f) && !data.includes(f))
  // Packed sound and pictures inside code are weighed as files, not as code. Comments don't count.
  const text = code.map(f => readFileSync(f, 'utf8').replace(/[A-Za-z0-9+/=]{300,5000}/g, '').replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, '').replace(/^\s*\/\/.*$/gm, '')).join('\n')
  return {
    bad: data.filter(f => f.endsWith('.json')).flatMap(f => { try { json(f); return [] } catch (e) { return [`${f} is not valid JSON: ${e.message}`] } }),
    noData: data.some(f => f.endsWith('.json')) ? 0 : 1,
    codeKB: Math.ceil(text.length / 1000),
    fileKB: Math.ceil(Math.max(0, ...mine.map(f => statSync(f).size)) / 1000),
    listeners: count(text, LISTEN), frameLoops: count(text, /requestAnimationFrame\(/g), timers: count(text, /set(?:Timeout|Interval)\(/g),
    random: count(text, /Math\.random\b/g), noReducedMotion: /prefers-reduced-motion/.test(text) ? 0 : 1
  }
}
/** The limit for one thing in one work. Works older than the rules have their own number, which may only go down. */
export const limit = (id, k, L = json('release/limits.json')) => L.older[id]?.[k] ?? L.limits[k]

/** The same file in two places: what two works use belongs in shared/. */
export function twice(L = json('release/limits.json')) {
  const seen = {}, out = []
  for (const f of ['shared', ...all().filter(c => !L.older[c.id]?.onlyWeight || c.id === 'portfolio').map(c => `apps/${c.id}/src`)].flatMap(files)) {
    if (!/\.(js|mjs|css|woff2|glsl)$/.test(f) || statSync(f).size < L.sameFileKB * 1000) continue
    const k = createHash('sha256').update(readFileSync(f)).digest('hex'); if (seen[k]) out.push(`${f} is the same file as ${seen[k]}. What two works use belongs in shared/, and concept.json asks for it under "shared"`); else seen[k] = f
  }
  return out
}
/** What breaks a rule (bad), and what became better than its old number (better). */
export function check() {
  const L = json('release/limits.json'), bad = twice(L), better = []
  for (const id of Object.keys(L.older)) if (!existsSync(`apps/${id}`)) bad.push(`release/limits.json names "${id}", which does not exist`)
  for (const { id } of all()) {
    const r = read(id), own = L.older[id] ?? {}; bad.push(...r.bad)
    for (const k of Object.keys(L.inFiles)) {
      if (own.onlyWeight && L.notForOnlyWeight.includes(k)) continue
      if (r[k] > limit(id, k, L) * (k in own && k === 'codeKB' ? 1.05 : 1)) bad.push(`${id}: ${L.inFiles[k]}: ${r[k]}, the limit is ${limit(id, k, L)}`)
      else if (k in own && r[k] < own[k]) better.push(`${id}: ${L.inFiles[k]}: now ${r[k]}, better than ${own[k]}. Keep it: node tools/rules.mjs --lower`)
    }
  }
  return { bad, better }
}
/* one line for each work, so that a change is easy to see in git */
const row = o => JSON.stringify(o).replace(/":/g, '": ').replace(/,"/g, ', "').replace(/^\{/, '{ ').replace(/\}$/, ' }')
const block = o => '{\n' + Object.entries(o).map(([k, v]) => `    "${k}": ${typeof v === 'object' ? row(v) : JSON.stringify(v)}`).join(',\n') + '\n  }'
const write = L => '{\n' + Object.entries(L).map(([k, v]) => `  "${k}": ${Array.isArray(v) ? JSON.stringify(v).replace(/,/g, ', ') : block(v)}`).join(',\n') + '\n}\n'

if (process.argv[1]?.endsWith('rules.mjs')) {
  const L = json('release/limits.json')
  if (process.argv.includes('--lower')) {
    for (const id of Object.keys(L.older)) { const r = read(id), o = L.older[id]; for (const k of Object.keys(L.inFiles)) if (k in o && r[k] < o[k]) { console.log(id, k, o[k], '->', r[k]); if (r[k] <= L.limits[k]) delete o[k]; else o[k] = r[k] } }
    writeFileSync('release/limits.json', write(L))
  } else console.table(Object.fromEntries(all().map(({ id }) => { const { bad, ...r } = read(id); return [id, r] })))
}
