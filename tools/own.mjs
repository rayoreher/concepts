// The tests that a work brings along: apps/<name>/source/package.json with a "test" in its scripts. They need no browser.
//   node tools/own.mjs            runs those of every work. Before every release, here and on GitHub
//   node tools/own.mjs <name>     runs those of one
import { execSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { all, json } from './concepts.mjs'
export function own(id) {
  const cwd = `apps/${id}/source`; if (!existsSync(cwd + '/package.json') || !json(cwd + '/package.json').scripts?.test) return false
  if (!existsSync(cwd + '/node_modules')) execSync('npm ci --ignore-scripts --no-audit --no-fund', { cwd, stdio: 'inherit' })
  execSync('npm test', { cwd, stdio: 'inherit' }); console.log('own tests passed:', id); return true
}
if (process.argv[1]?.endsWith('own.mjs')) for (const { id } of process.argv[2] ? [{ id: process.argv[2] }] : all()) own(id)
