// Fast rules for every concept. Runs before any build, here and on GitHub.
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs'
import { sigilFault } from '../shared/engine/sign.js'
import { roomFaults } from '../apps/portfolio/src/book/room.js'
import { judge, points } from '../apps/portfolio/src/book/quality.js'
import { all, json, released, site } from './concepts.mjs'
const bad = [], tags = json('release/tags.json'), say = (id, m) => bad.push(`${id}: ${m}`)
for (const c of all()) {
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(c.id)) say(c.id, 'folder names are lower case words with hyphens')
  for (const k of ['title', 'summary']) if (!c[k]) say(c.id, `concept.json needs "${k}"`)
  if (!existsSync(`apps/${c.id}/src/index.html`)) say(c.id, 'src/index.html is missing')
  if (c.id === 'portfolio') continue
  // the contract with the home page: with these, a new story gets its page in the book, its place in the orbs and in the search by itself
  for (const k of ['place', 'where', 'spell', 'length']) if (typeof c[k] !== 'string' || !c[k]) say(c.id, `concept.json needs "${k}"`)
  if (c.title?.length > 40) say(c.id, 'the title is longer than 40 letters'); if (c.summary?.length > 180) say(c.id, 'the summary is longer than 180 letters')
  if (!/^#[0-9a-f]{6}$/i.test(c.light ?? '')) say(c.id, '"light" must be a colour like #ffb04f')
  if (c.years && !(c.years.length === 2 && c.years.every(Number.isInteger) && c.years[0] <= c.years[1])) say(c.id, '"years" must be [first, last]. Leave it out if the story has no date')
  if (c.words && !c.words.every(w => typeof w === 'string')) say(c.id, '"words" must be a list of words to search for')
  if (c.sigil) { const m = sigilFault(c.sigil); if (m) say(c.id, '"sigil" ' + m) }
  if (!c.tags?.length) say(c.id, 'needs at least one tag')
  for (const t of c.tags ?? []) if (!tags[t]) say(c.id, `unknown tag "${t}". Add it to release/tags.json or use one from there`)
  if (!existsSync(`apps/${c.id}/first.json`)) say(c.id, `first.json is missing. Build the story and run: node tools/first.mjs ${c.id}`)
  if (!c.ready) say(c.id, 'needs "ready": what is true in the page when the story can be seen')
  if (!existsSync(`apps/${c.id}/cover.jpg`)) say(c.id, 'cover.jpg is missing')
  for (const f of c.shared ?? []) if (!existsSync(`shared/${f}`)) say(c.id, `shared/${f} is missing`)
  for (const f of Object.values(c.copy ?? {})) { const [a, ...r] = f.split('/'); if (!existsSync(`apps/${a}/src/${r.join('/')}`)) say(c.id, `apps/${a}/src/${r.join('/')} is missing`) }
}
// the room around the book: every mistake in it is said in words
// the levels for strong and weak devices, tried on made-up phones: each ends where it should, and does not go up and down for ever
{ const V = json('apps/portfolio/src/data/device.json'), at = id => V.levels.findIndex(l => l.id === id); for (const id of [V.start.mouse, V.start.touch, V.start.small]) if (at(id) < 0) bad.push(`device.json: no level is called "${id}"`)
  // cost: ms for a million points; lag: how much later a picture is done, because the card works on several at once
  const phone = (name, screen, cost, base, tick, ends, lag = 25, most = 4) => { let n = at(V.start.touch), moves = 0, t = 0; const J = judge(V, { n, lid: V.levels.length - 1 }, k => { n = k; moves++ }); for (let i = 0; t < 120 && i < 2e4; i++) { const w = (base + cost * points(V.levels[n], screen) ** 2) * (1 + .08 * Math.sin(i * 1.7)), ms = Math.ceil(w / tick - .02) * tick; t += ms / 1000; if (i % 7 === 0) J.work(w + lag); J.frame(ms, t % 20 > 3) } if (n !== at(ends) || moves > most) bad.push(`device.json: a ${name} ends at "${V.levels[n].id}" after ${moves} changes, not at "${ends}"`) }
  phone('strong phone', 2.6, 1.5, 2, 16.7, 'best'); phone('middle phone', 2.6, 5, 5, 16.7, 'good'); phone('phone that saves its battery', 3, 1.5, 2, 33.3, 'best'); phone('same, done early', 3, 1.5, 2, 33.3, 'best', 0); phone('fast screen', 3, 1, 2, 8.3, 'best'); phone('weak phone', 2, 40, 12, 16.7, 'light'); phone('laptop that gains nothing by less', 1, 25, 8, 16.7, 'good', 25, 5); phone('hopeless phone', 2, 300, 200, 16.7, 'light') }
const code = readFileSync('apps/portfolio/src/book/stones.js', 'utf8'); for (const m of roomFaults(json('apps/portfolio/src/data/room.json'), { parts: [...code.matchAll(/^  (\w+)\(.*\{/gm)].map(m => m[1]), tops: [...code.matchAll(/top === '(\w+)'/g)].map(m => m[1]) })) say('room.json', m)
// This repository is public: no keys, private addresses or home folders.
const secret = /gh[pousr]_[A-Za-z0-9]{30}|github_pat_|sk-[A-Za-z0-9_-]{24}|AKIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|[A-Za-z]:\\\\?Users\\|\/mnt\/c\/Users|\.ts\.net|\b100\.(6[4-9]|[7-9]\d|1[01]\d|12[0-7])\.\d+\.\d+\b|[\w.]+@gmail\.com/
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(`${d}/${f.name}`) : [`${d}/${f.name}`])
for (const f of ['apps', 'release', 'shared', 'tools', '.github'].flatMap(walk).concat('README.md')) {
  if (statSync(f).size > 20e6) say(f, 'is over 20 MB')
  if (/\.(js|mjs|cjs|html|css|json|md|txt|csv|yml|glsl|sh)$/.test(f) && f !== 'tools/check.mjs') { const m = readFileSync(f, 'utf8').match(secret); if (m) say(f, 'looks private: ' + m[0].slice(0, 12) + '…') }
}
if (site().url && !/^https:\/\/[^ ]+\/$/.test(site().url)) say('release/site.json', '"url" must start with https:// and end with /')
if (!Number.isInteger(site().release)) say('release/site.json', '"release" must be a whole number')
try { released() } catch (e) { say('release', e.message) }
if (bad.length) { console.error(bad.join('\n')); process.exit(1) }
console.log('Checked', all().length, 'apps')
