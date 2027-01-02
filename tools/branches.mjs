// The rule for branches: work never goes straight onto main. It is made on a branch, and a merge brings it in.
//   node tools/branches.mjs    names every commit since the last release that broke this
import { execFileSync as run } from 'node:child_process'
const git = (...a) => run('git', a, { encoding: 'utf8' }).trim()
/** Commits made straight on main since the last release. Only the release itself may be one. */
export function straight(tip = 'HEAD') {
  const last = git('log', '-1', '--first-parent', '--format=%H', '--extended-regexp', '--grep=^Release [0-9]+:', tip)
  return git('log', '--first-parent', '--no-merges', '--format=%h %s', last ? `${last}..${tip}` : tip).split('\n').filter(Boolean)
}
export const words = L => `These were made straight on main:\n  ${L.join('\n  ')}\nWork belongs on a branch, and comes in with: git merge --no-ff <branch>. See RULES.md, “Branches”`
if (process.argv[1]?.endsWith('branches.mjs')) { const L = straight(process.argv[2]); if (L.length) { console.error(words(L)); process.exit(1) } console.log('Everything on main since the last release came in by a merge') }
