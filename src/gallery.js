// Pictures for the walls of the private houses. What really hung there is not known for these rooms: portraits of nobody in particular, a coast, a hunt, a saint. Every house gets its own choice.
import {sitter} from './port.js';import {coast,hunt,still,saint,shepherd} from './paint18.js';
const K={
 g1:[.8,sitter('ruff',{s:1,hair:'#6a5a4a',beard:2,old:1,sk:'#d8a684'})],g2:[.8,sitter('band',{s:-1,hair:'#3a2418',beard:1,style:'long',sk:'#d09a78',bg:'#4a4438'})],g3:[.8,sitter('lady',{s:1,female:1,hair:'#8a5a30',style:'lady',col:'#5a1f2a',pearls:1,sk:'#e8c0a0',bg:'#3f4438'})],
 g4:[.8,sitter('wig',{s:1,style:'wig',hair:'#b0a490',col:'#2f3f5a',sk:'#dcaa8a',bg:'#5a5040',drape:'#6a2a24'})],g5:[.8,sitter('gown',{s:-1,female:1,style:'lady',hair:'#5a4434',col:'#7a8a9a',sk:'#ecc8ac',bg:'#4f5a50',drape:'#4a5a6a'})],g6:[.8,sitter('armour',{s:1,style:'long',hair:'#4a3020',beard:.6,sk:'#cf9874',bg:'#4a4a48'})],
 g7:[.8,sitter('senator',{s:-1,hair:'#8a8074',old:1,beard:2,col:'#6a1f20',sk:'#d8a684'})],g8:[.8,sitter('coat',{s:1,hair:'#3a2c20',beard:.7,col:'#22262a',sk:'#d8a888',bg:'#6a6250'})],g9:[.8,sitter('coat',{s:-1,hair:'#a8a094',old:1,beard:1,col:'#2c2622',sk:'#dcae90',bg:'#58503f'})],
 gC:[1.34,coast],gH:[1.52,hunt],gS:[2.4,still],gN:[.76,saint],gP:[.80,shepherd]};
export const ARG=Object.fromEntries(Object.entries(K).map(([k,v])=>[k,v[0]]));
/** Places for the pictures in the free corner of a sheet: rows of height h, from x,y, W wide. */
export function cells(x,y,W,h,names){const o={};let X=x,Y=y;for(const n of names){const w=Math.round(K[n][0]*h);if(X+w>x+W){X=x;Y+=h+10}o[n]=[X,Y,w,h,K[n][1]];X+=w+10}return o}
/** What hangs in a house: from seventeen hundred on all of it, before that only what was painted by then. */
export const choice=(sh,late)=>Object.keys(sh).filter(k=>k in K&&(late||!'g4g5g8g9gC'.includes(k)));
