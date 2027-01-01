// Puts the portfolio and only the released concepts together in dist/.
import { cpSync, rmSync, writeFileSync } from 'node:fs'
import { released, site } from './concepts.mjs'
rmSync('dist', { recursive: true, force: true }); cpSync('build/portfolio', 'dist', { recursive: true })
for (const c of released()) cpSync(`build/${c.id}`, `dist/${c.id}`, { recursive: true })
writeFileSync('dist/.nojekyll', ''); writeFileSync('dist/release.json', JSON.stringify({ release: site().release, apps: site().apps, commit: process.env.GITHUB_SHA ?? 'local' }))
console.log('dist/ holds release', site().release, 'with', site().apps.join(', '))
