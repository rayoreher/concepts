// Puts the portfolio and only the released concepts together in dist/.
import { cpSync, rmSync, writeFileSync, statSync } from 'node:fs'
import { json, released, site } from './concepts.mjs'
import { sitemap } from './head.mjs'
rmSync('dist', { recursive: true, force: true }); cpSync('build/portfolio', 'dist', { recursive: true })
for (const c of released()) cpSync(`build/${c.id}`, `dist/${c.id}`, { recursive: true })
// what each story needs before it can start, and how heavy that is: the book fetches it while the spell runs
writeFileSync('dist/data/first.json', JSON.stringify(Object.fromEntries(released().map(c => [c.id, ['index.html', ...json(`apps/${c.id}/first.json`).filter(f => f !== 'index.html')].map(f => [f, statSync(`dist/${c.id}/${f}`).size])]))))
// a story that was fetched a moment ago is not asked for again
writeFileSync('dist/_headers', '/*\n  Cache-Control: public, max-age=120, stale-while-revalidate=600\n')
if (site().url) { writeFileSync('dist/sitemap.xml', sitemap()); writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site().url}sitemap.xml\n`) }
writeFileSync('dist/.nojekyll', ''); writeFileSync('dist/release.json', JSON.stringify({ release: site().release, apps: site().apps, commit: process.env.GITHUB_SHA ?? 'local' }))
console.log('dist/ holds release', site().release, 'with', site().apps.join(', '))
