// Fast rules for every concept. Runs before any build, here and on GitHub.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { all, json, released, site } from './concepts.mjs'
import { check as rules } from './rules.mjs'
const bad = [], tags = json('release/tags.json'), say = (id, m) => bad.push(`${id}: ${m}`)
for (const c of all()) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) say(c.id, 'folder names are lower case words with hyphens')
  for (const k of ['title', 'summary']) if (!c[k]) say(c.id, `concept.json needs "${k}"`)
  if (!existsSync(`apps/${c.id}/src/index.html`)) say(c.id, 'src/index.html is missing')
  if (c.id === 'portfolio') continue
  if (!c.tags?.length) say(c.id, 'needs at least one tag')
  for (const t of c.tags ?? []) if (!tags[t]) say(c.id, `unknown tag "${t}". Add it to release/tags.json or use one from there`)
  if (!existsSync(`apps/${c.id}/cover.jpg`)) say(c.id, 'cover.jpg is missing')
  for (const f of c.shared ?? []) if (!existsSync(`shared/${f}`)) say(c.id, `shared/${f} is missing`)
  for (const f of Object.values(c.copy ?? {})) { const [a, ...r] = f.split('/'); if (!existsSync(`apps/${a}/src/${r.join('/')}`)) say(c.id, `apps/${a}/src/${r.join('/')} is missing`) }
}
// This repository is public: no keys, private addresses or home folders.
const secret = /gh[pousr]_[A-Za-z0-9]{30}|github_pat_|sk-[A-Za-z0-9_-]{24}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|[A-Za-z]:\\\\?Users\\|\/mnt\/c\/Users|\.ts\.net|\b100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+\b|[\w.]+@gmail\.com/
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(`${d}/${f.name}`) : [`${d}/${f.name}`])
for (const f of ['apps', 'release', 'shared', 'tools', '.github'].flatMap(walk).concat('README.md')) {
  if (statSync(f).size > 20e6) say(f, 'is over 20 MB')
  if (/\.(js|mjs|cjs|html|css|json|md|txt|csv|yml|glsl|sh)$/.test(f) && f !== 'tools/check.mjs') { const m = readFileSync(f, 'utf8').match(secret); if (m) say(f, 'looks private: ' + m[0].slice(0, 12) + '…') }
}
bad.push(...rules()) // the rules of RULES.md, with the limits in release/limits.json
if (site().url && !/^https:\/\/[^ ]+\/$/.test(site().url)) say('release/site.json', '"url" must start with https:// and end with /')
if (!Number.isInteger(site().release)) say('release/site.json', '"release" must be a whole number')
try { released() } catch (e) { say('release', e.message) }
if (bad.length) { console.error(bad.join('\n')); process.exit(1) }
console.log('Checked', all().length, 'apps')
