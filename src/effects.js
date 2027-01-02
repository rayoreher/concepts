// Everything a thing in the palaces can be asked to do. A new effect is added here once; then the data of every thing may use it.
import {TEXTS} from './genoa/museum.js';
export const CLIPS=['hooves'],WHENS=['press'];
export const EFFECTS={
 'panel.open':{life:'focus',lives:['focus'],prop:'panel',target:'page',value:a=>a.text,needs:{text:Object.keys(TEXTS)}},
 'light.to':{life:'focus',prop:'light',value:a=>a.level,needs:{level:v=>v>=0&&v<=3}},
 'sound.play':{once:true,needs:{clip:CLIPS}},
 'walk.to':{once:true},
 'remember':{fact:true,needs:{fact:['seen']}}};
