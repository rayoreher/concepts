// npm run release            releases the apps already listed in release/site.json again, with their newest code
// npm run release -- <id>    also puts apps/<id> on the site
// It only changes and commits the list. The push to main, which you do, starts the release on GitHub.
import { execFileSync as run } from 'node:child_process'
import { writeFileSync } from 'node:fs'
import { straight, words } from './branches.mjs'
import { all, site } from './concepts.mjs'
import { own } from './own.mjs'
const git = (...a) => run('git', a, { encoding: 'utf8' }).trim(), s = site()
if (git('status', '--porcelain')) throw Error('Commit or put away your changes first')
if (git('branch', '--show-current') !== 'main') throw Error('Releases start from main')
if (straight().length) throw Error(words(straight()))
for (const id of process.argv.slice(2)) { if (id === 'portfolio' || !all().some(c => c.id === id)) throw Error('No concept called ' + id); if (!s.apps.includes(id)) s.apps.push(id) }
s.release++; writeFileSync('release/site.json', JSON.stringify(s, null, 2) + '\n')
run('node', ['tools/check.mjs'], { stdio: 'inherit' }); for (const id of s.apps) own(id)
git('commit', '-m', `Release ${s.release}: ${s.apps.join(', ')}`, '--', 'release/site.json'); console.log(`Release ${s.release} is ready. Put it live with: git push origin main`)
