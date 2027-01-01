// The alphabet of the book. The stories use it too, when they begin inside the spell.
// Each rune is drawn on a field 4 wide and 6 high, in the language of engine/sign.js.
import { drawSign, signSvg } from './sign.js'
export const RUNES = [
  '2,0 2,6; c 0,1 2,3 4,1', '1,0 1,6; o 2.9,1.6,1.1', '2,1.5 2,6; o 2,.9,.9; 0,4 4,4', '0,6 2,0 4,6; . 2,4.2', 'c 0,0 4,3 0,6; . 3.6,.6', '1,0 1,6; 1,1 4,0; 1,3.4 3.4,2.5',
  'o 2,2,2; 2,4 2,6; 1,5 3,5', '0,0 4,0; 2,0 2,6; c .2,5 2,3.4 3.8,5', 'c 4,0 0,3 4,6; 0,3 2.6,3', '0,0 0,6; 4,0 4,6; c 0,2 2,4 4,2', '2,0 2,6; . .5,1.5; . 3.5,4.5; 1,3 3,3', '0,1 2,3 4,1; 2,3 2,6; . 2,.6',
  'o 2,4.3,1.7; 2,0 2,2.6; 1,1 3,1', '0,0 4,6; o 3.1,1.1,1; . .7,5', '1,0 1,6; c 1,1 4.6,3 1,5', '0,6 0,2; c 0,2 2,-1.4 4,2; 4,2 4,6', '0,3 4,3; o 2,3,1.5; 2,0 2,1.5', '3,0 3,6; 3,1 0,3 3,5',
  'c 0,0 2,4 4,0; c 0,6 2,2 4,6', '2,0 0,3 2,6 4,3 2,0; . 2,3', '0,0 4,0 1,3 4,6', '1,0 1,4; c 1,4 2.6,7.4 4,4; . 3.6,1.4', '2,0 2,6; 0,5 2,3.4 4,5; . .6,1; . 3.4,1', 'o 1.5,1.5,1.4; c 1.5,3 2,6 4,6', '0,2 4,0; 0,4.4 4,2.4; 2,1 2,6', '4,0 0,2 4,4 0,6'
]
export const runeOf = ch => (ch.toLowerCase().charCodeAt(0) * 11 + 5) % RUNES.length
/** Draws rune n in a box: x,y is its top left, s the size of one field. */
export const drawRune = (g, n, x, y, s) => drawSign(g, RUNES[n], x, y, s)
/** The words of a spell as runes around a ring of 200 by 200, for an svg. */
export const runeRing = text => { const r = [...text.replace(/[^\p{L} ]/gu, '')].map(c => c === ' ' ? null : runeOf(c)), all = []; while (all.length < 30) all.push(...r, null); const s = Math.min(3.4, 84 / all.length); return '<circle r="96"/><circle r="66" stroke-width=".8"/>' + all.map((n, i) => n === null ? '' : `<g transform="rotate(${(i * 360 / all.length).toFixed(1)})translate(${(-2 * s).toFixed(1)} ${(-81 - 3 * s).toFixed(1)})scale(${s.toFixed(2)})" stroke-width=".55">${signSvg(RUNES[n], 4, 6).replace(/^<svg[^>]*>|<\/svg>$/g, '')}</g>`).join('') }
/** A sigil for a story that brought none: three runes of its name, one on the other. */
export const ownSigil = title => { const r = [...title.replace(/[^a-z]/gi, '')].map(runeOf), pick = [r[0], r[r.length >> 1], r.at(-1)]; return pick.map((n, i) => RUNES[n].replace(/(-?[\d.]+),(-?[\d.]+)(,([\d.]+))?/g, (_, x, y, r, q) => `${+x * .8 + [1, 3.4, 5.8][i]},${+y * .8 + [2.4, 1.2, 2.4][i]}${r ? ',' + q * .8 : ''}`)).join('; ') }
