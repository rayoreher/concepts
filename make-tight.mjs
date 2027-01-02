// Writes src/tight.js: the places where the eye would be inside something or so near that one sees through it. Run through check-wall.sh --write after walls, pillars or furniture were moved.
import fs from 'fs';const Y={};for(const f of fs.readdirSync('out/wall').filter(f=>/^\d+-\d{4}\.txt$/.test(f)))for(const l of fs.readFileSync('out/wall/'+f,'utf8').split('\n')){const a=l.split(' ');if(!/^\d{4}$/.test(a[0])||+a[3]>.09)continue;((Y[a[0]]??=[[],[],[]])[a[1]]).push(+a[2])}
const old=fs.existsSync('src/tight.js')?(await import('./src/tight.js')).TIGHT:{};
/* what was closed before is no longer looked at, so it is kept unless a fresh list is asked for */
const o={};for(const y of [1625,1893,2026])o[y]=[0,1,2].map(f=>{const L=[...new Set([...(Y[y]?.[f]??[]),...(process.argv[2]==='more'?unpack(old[y]?.[f]??''):[])])].sort((a,b)=>a-b);let p=0;return L.map(k=>{const d=k-p;p=k;return d.toString(36)}).join(' ')});
function unpack(s){let p=0;return s?s.split(' ').map(d=>p+=parseInt(d,36)):[]}
fs.writeFileSync('src/tight.js',`// Made by make-tight.mjs, not by hand: cells of the walking ground that lie too near to something solid, by year and floor; each number is the step from the one before, in base 36.\nexport const TIGHT=${JSON.stringify(o)};\nexport const tight=y=>(TIGHT[y]??['','','']).map(s=>{let p=0;return s?s.split(' ').map(d=>p+=parseInt(d,36)):[]});\n`);
console.log(fs.statSync('src/tight.js').size,'bytes');
