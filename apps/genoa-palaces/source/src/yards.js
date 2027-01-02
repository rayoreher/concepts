// The courts of the palaces: what stands there and who works there, for each year of a visit. The things are those of the market (life.js). All guesses: what stood in a court on one day is nowhere written down.
import {PAL,toWorld} from './plan.js';
const Y1=[3.3,4.05],Y2=[6.72,7.44],Y3=[8.5,99];
/** [house, years, x, depth, quarter turn of the front (0 street, 1 larger x, 2 into the house, 3 smaller x), thing, its kind] */
export const YARD=[
 [1,Y1,7.0,21.2,1,'barrels'],[1,Y1,17.8,18.6,3,'sacks'],[1,Y2,7.0,21.2,1,'crates','lemon'],[1,Y2,17.9,18.6,3,'plants'],[1,Y3,7.0,21.2,1,'bikes'],[1,Y3,17.9,18.6,3,'plants'],
 [2,Y1,7.4,18.6,1,'barrels'],[2,Y1,16.2,18.6,3,'sacks'],[2,Y2,7.2,18.6,1,'plants'],[2,Y2,16.3,18.6,3,'crates','green'],[2,Y3,7.2,18.6,1,'plants'],[2,Y3,16.2,18.6,3,'bikes'],
 [3,Y1,9.6,17.9,0,'trough'],[3,Y1,20.5,9.4,3,'sacks'],[3,Y1,20.3,15.8,3,'barrels'],[3,Y2,9.6,18.5,0,'plants'],[3,Y2,19.2,18.5,0,'plants'],[3,Y2,20.6,10.5,3,'crates','brown'],[3,Y3,9.6,18.5,0,'plants'],[3,Y3,19.2,18.5,0,'plants'],[3,Y3,20.3,10,3,'bikes'],
 [5,Y1,10.2,29,1,'barrels'],[5,Y1,20.4,33,3,'sacks'],[5,Y1,10.2,38.5,1,'hens'],[5,Y2,9.9,28.5,1,'plants'],[5,Y2,9.9,38.5,1,'plants'],[5,Y2,20.7,28.5,3,'plants'],[5,Y2,20.7,38.5,3,'plants'],[5,Y2,9.9,33.5,1,'seat'],[5,Y3,9.9,28.5,1,'plants'],[5,Y3,9.9,38.5,1,'plants'],[5,Y3,20.7,28.5,3,'plants'],[5,Y3,20.7,38.5,3,'plants'],[5,Y3,20.5,33.5,3,'bikes'],
 [6,Y1,20.9,16.2,3,'sacks'],[6,Y2,10.0,16.2,1,'plants'],[6,Y3,10.0,16.2,1,'plants'],
 [9,Y1,9.4,34,1,'sacks'],[9,Y1,9.5,41,1,'barrels'],[9,Y2,24.9,36,3,'plants'],[9,Y2,24.9,42,3,'plants'],[9,Y2,13.5,38,1,'seat'],[9,Y3,24.9,36,3,'plants'],[9,Y3,24.9,42,3,'plants'],[9,Y3,13.5,38,1,'seat'],[9,Y3,13.5,33,1,'seat'],
 [11,Y2,9.6,29.5,1,'plants'],[11,Y2,17.0,29.5,3,'plants'],[11,Y2,9.5,25,1,'seat'],[11,Y3,9.6,29.5,1,'plants'],[11,Y3,17.0,29.5,3,'plants'],[11,Y3,9.5,25,1,'seat'],
 [18,Y2,9.3,21.8,1,'plants'],[18,Y2,17.0,21.8,3,'plants'],[18,Y2,6.2,18,1,'crates','brown'],[18,Y3,9.3,21.8,1,'seat'],[18,Y3,17.0,21.8,3,'plants']];
export const yard=(g,n,u,KIT,yOf)=>{for(const [p,[a,b],x,d,q,k,...o] of YARD)if(p===n&&u>=a&&u<b)g.at(x,yOf(x,d),-d,q,()=>KIT[k](...o))};
/** The ground they take, in the numbers of the world: [x, z, along the front, half width, half depth]. */
export const yardGround=(u,SIZE)=>YARD.filter(e=>u>=e[1][0]&&u<e[1][1]).map(([n,,x,d,q,k])=>{const p=PAL.find(p=>p.n===n),[X,Z]=toWorld(p,x,d),[w,h]=SIZE[k];return q%2?[X,Z,h,w]:[X,Z,w,h]});
/** Who is in the courts: [who, colour, x, depth, looks, more], as in guests.js. */
const T=(k,c,x,d,l,o={})=>[k,c,x,d,l,o],two=(x,d,a,b,o={})=>[T(a[0],a[1],x-.42,d,1,{talk:1,c:.2,...o}),T(b[0],b[1],x+.42,d,3,{talk:1,c:.2,...o})];
export const YARDFOLK=[[Y1,{
 1:[T('bearer','#b0a898',8.3,20.6,3,{w:1,c:.4}),T('maid','#b8b0a8',16.6,19.6,1,{w:1,c:.35})],2:[T('servant','#a8b0b8',8.8,17.9,3,{w:1,c:.35}),...two(13,16,['seller','#b0a890'],['porter','#b0b0a8'])],
 3:[T('porter','#b0b0a8',9.0,16.6,2,{w:1,c:.35}),T('bearer','#b8a890',19.1,10.2,1,{w:1,c:.4}),T('maid','#a8b0b8',18.8,15.2,1,{w:1,c:.4}),...two(12.2,9.5,['noble','#a8a8b8'],['owner','#b0a8a0'])],
 5:[T('bearer','#a8b0a8',11.6,28.3,3,{w:1,c:.4}),T('maid','#b8b0b0',11.5,38.9,3,{w:1,c:.3}),T('porter','#b0a8a0',19.0,33.6,1,{w:1,c:.35}),...two(15.6,36,['noble','#b0a8a8'],['priest','#b0b0b0'])],
 6:[T('maid','#b8a8a0',13.9,15.4,1.2,{w:1,c:.35}),T('porter','#a8a8b0',19.5,16.6,1,{w:1,c:.35})],9:[T('bearer','',10.8,33.4,3,{w:1,c:.4}),T('servant','#b0a8b8',10.9,41.6,3,{w:1,c:.35}),...two(18,34,['owner','#a8a8b0'],['noble','#b0a8a0']),T('maid','#a8b0b0',22.8,39,2.6)],
 8:[T('maid','#b0b0a8',7,20,2)]}],
[Y2,{
 1:[T('boy','#a8a8b0',8.3,20.6,3,{w:1,c:.35}),T('nurse','#b0b8b8',16.5,18.2,1,{w:1,c:.35})],2:[T('nurse','#b8b0a8',8.5,18.2,3,{w:1,c:.35}),T('boy','',14.9,18.2,1,{w:1,c:.3})],
 3:[T('porter','#a8a8b0',9.0,17.2,2,{w:1,c:.35}),...two(13.2,11,['gent','#a8b0a8'],['clerk93','#b0a8a0']),T('boy','#b0a8a0',19.1,10.1,1,{w:1,c:.35}),T('lady','#b8c0c0',16.4,6.6,.4)],
 5:[T('porter','#a8b0a8',11.3,28.2,3,{w:1,c:.35}),...two(15,34.5,['lady','#b8b0c0'],['gent','#a8a8b0']),T('girl93','#c0b8a8',17.6,31.5,1.4,{c:.3}),T('nurse','#b0b0b8',17.0,30.6,1.9)],
 6:[T('nurse','#b0b8b0',11.5,15.9,3,{w:1,c:.35}),T('gent','#b0a8a0',17.6,15,3.2)],9:[...two(17.2,33,['gent','#a8a8b8'],['gentv','#b0a8a0']),...two(21.5,41,['clerk93','#a8b0b0'],['curate','']),T('usher','#b0b0b8',23.4,35.2,1,{w:1,c:.35}),T('clerk93','#b8b0a0',15.6,43.5,.3)],
 11:[...two(13.4,27.5,['gent','#a8b0a8'],['lady','#b8b0b8']),T('usher','#a8a8b8',15.5,31,1,{w:1,c:.35})],18:[...two(13.2,20.6,['lady','#b0b8c0'],['gent','#b0a8a8']),T('porter','#a8a8b0',10.7,22.3,3,{w:1,c:.35})]}],
[Y3,{
 1:[T('clerk','#a8a8b0',10.4,20.2,.4)],3:[...two(13,11,['now1','#b0c0c0'],['now2','#a8b0a8']),T('nonno','',16.6,8.4,2)],5:[...two(15,34,['clerk','#a8a8b0'],['clerk','#b8b0a8']),T('now1','#c0b0a8',17.5,30,2)],
 9:[...two(17.2,33,['now1','#b8c0b8'],['now2','#a8a8b8']),T('nonna','#b8b0b8',20.6,38,2),T('nonno','#b0b0a8',21.5,38.2,2),T('kid','',19.5,36,2.3),T('girl','#c0b8a8',22.6,31,.2,{c:.4,w:1})],11:[...two(13.3,27,['now2','#b0b0a8'],['now1','#b8b8c8']),T('nonna','',14.9,24.6,2)],18:[...two(13.2,20.4,['now1','#c0b8b0'],['now2','']),T('nonno','#a8b0b0',12.0,24.2,2,{n:-.15})]}]];
