// Does the finished page in ../src come from this source? build.sh writes the stamp, tools/check.mjs of the workspace compares it.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs'
const here = new URL('./', import.meta.url), walk = d => readdirSync(new URL(d, here), { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(d + f.name + '/') : [d + f.name]).sort()
const sum = L => { const h = createHash('sha256'); for (const f of L) h.update(f + '\0').update(readFileSync(new URL(f, here))); return h.digest('hex').slice(0, 16) }
/** What the page is made from, and the page itself. */
export const now = () => ({ source: sum(['src/', 'base/', 'data/'].flatMap(walk).filter(f => !/\.raw$|main_[ft]\.js$/.test(f))), page: sum(walk('../src/')) })
const file = new URL('stamp.json', here)
/** Nothing, or what is wrong, in words. */
export const fault = () => { const was = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {}, is = now(); return was.source !== is.source ? 'the source has changed since the page was built. Run apps/genoa-palaces/source/build.sh' : was.page !== is.page ? 'src/ was changed by hand. Change source/ and run its build.sh' : null }
if (process.argv[2] === '--write') writeFileSync(file, JSON.stringify(now(), null, 2) + '\n')
