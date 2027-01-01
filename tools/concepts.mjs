import { readFileSync, readdirSync, existsSync } from 'node:fs'
export const json = p => JSON.parse(readFileSync(p, 'utf8'))
export const all = () => readdirSync('apps').filter(d => existsSync(`apps/${d}/concept.json`)).map(id => ({ id, ...json(`apps/${id}/concept.json`) }))
export const site = () => json('release/site.json')
/** The concepts on the live site, in the order of release/site.json. */
export const released = () => { const m = new Map(all().map(c => [c.id, c])); return site().apps.map(id => m.get(id) ?? (() => { throw Error(`release/site.json names "${id}", but apps/${id} does not exist`) })()) }
