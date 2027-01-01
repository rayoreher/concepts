// The lie of the land. The street and Piazza Fontane Marose are level; the ground climbs to Portello and the hill of Castelletto, and sinks towards Largo della Zecca and the lanes of the Maddalena.
import {clamp,mix} from './base.js';
const S=(v,a,b)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
/** Where the foot of the hill lies. */
export const foot=x=>x<92.4?93:x<97?mix(93,65,S(x,92.4,97)):x<250?67:x<352?67+(x-250)*.74:143+75*S(x,354,366);
export const land=(x,z)=>{let y=-5*S(x,325,425);y+=4*S(z,mix(16,30,S(x,0,20)),52)*(1-S(x,262,300));y-=6*S(-z,36,95)*S(x,5,45);
  const d=z-foot(x);if(d>0)y+=52*(1-Math.exp(-d/(x<90?40:x<250?60:46)));if(x<-22&&z>38)y+=24*S(-x,24,85)*S(z,40,84)*(1-S(z-foot(x),0,40));return y};
/** Ground one may walk on out of doors, as outlines; the houses are cut out of it. from, to: when it is open. */
export const WALKS=[
  {p:[[2,5],[-9,6],[-12,24],[-62,-24],[-64,-13],[-84,-23],[-88,-48],[-79,-66],[-62,-67],[-58,-60],[-40,-52],[-38,-48],[-20,-28],[-12,-18],[-2,-27],[2,-27]]},
  {a:6.69,p:[[-10,6],[2,5],[4,26],[29,50],[60,55],[62,62],[92,66],[92,80],[62,84],[44,91],[14,91],[-20,92],[-20,83],[0,80],[23,69],[15,50],[1,37],[-13,27]]},
  {p:[[26.3,4],[29.2,4],[29.4,54],[26.2,50]],a:6.69},
  {p:[[255,-34],[259.5,-34],[259,-3],[300,2],[312,8],[320,19],[316,30],[311,18],[258,20],[258,46],[254.9,46]]},
  {a:6.42,p:[[311,8],[320,18],[335,26],[384,44],[392,62],[412,80],[424,112],[436,126],[438,138],[470,141],[470,160],[438,162],[434,172],[412,174],[352,154],[354,139],[405,138],[426,142],[420,124],[406,98],[394,80],[366,56],[316,29]]}];
export const inPoly=(x,z,r)=>{let c=false;for(let i=0,j=r.length-1;i<r.length;j=i++){const a=r[i],b=r[j];if((a[1]>z)!==(b[1]>z)&&x<(b[0]-a[0])*(z-a[1])/(b[1]-a[1])+a[0])c=!c}return c};
