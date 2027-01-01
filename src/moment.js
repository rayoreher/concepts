// What is known to have happened, on its own day. Everything here depends only on the hour, so the day can be turned back and forth.
import {clamp,mix,ease} from './base.js';import {GARLAND} from './paint7.js';import {toWorld,byN} from './plan.js';
/** 24 November 1625, number 7. He paints from G0 to G1 and then stops: of 72 pieces of the white garland these are there. */
export const G0=7.5,G1=11.5,AT=18,N0=8,N1=27;
export const pieces=h=>{h=((h%24)+24)%24;return N0+(N1-N0)*clamp((h<5?24:h-G0)/(G1-G0))};
/** Where the painter stands on the boards: a step inside the piece that he is at, looking at it. */
const X1=5.2,D1=5.5,stand=h=>{const q=AT+pieces(h),i=Math.min(71,q|0),f=q-i,a=mix(GARLAND[i][0],GARLAND[i+1][0],f),b=mix(GARLAND[i][1],GARLAND[i+1][1],f),x=X1-a*4.4,d=D1-b*4.6,l=Math.hypot(3-x,3.2-d)||1,px=clamp(x+(3-x)/l*.5,1.75,4.3),pd=clamp(d+(3.2-d)/l*.5,1.6,2.8);return [px,pd,x,d]};
export const paintAt=h=>{const [x,d,tx,td]=stand(h),[X,Z]=toWorld(byN(7),x,d);return [X,Z,Math.atan2(-(tx-x),td-d),1,2]};
/** Quiet lines for the day itself, room by room. One after the other while one stands there. */
export function says(id,f,h){const on=h>=7&&h<G1,late=h>=G1&&h<24||h<5;
  if(f===2)return on?['Lines snapped with a cord. Drawing in black chalk. He paints the white garland over them.','He is a priest of forty-four, and keeps his mother, a sister and her children with this work.']:['Here he stopped. The garland was never finished.','The event is recorded. The gestures are imagined.'];
  return ({atr:['24 November 1625. Luigi Centurione owns this house. Painters have had his best rooms for two years.'],crt:['Lime, water and boards. All that the painters need goes up these stairs.'],por:['Lime, water and boards. All that the painters need goes up these stairs.'],stair:['This stair was to be painted too. Nobody has begun it.'],
    ante:['Soldiers, in seven half-moons, painted in the 1590s. The new work is in the rooms on the street.'],hall:['The New World. Faith comes ashore with a cup in her hand. This vault is done.','The agreement: three rooms, two small ones and the stair, in eighteen months, for 1,000 lire. That was in August 1623.','The owner has paid 1,372 lire, and the rooms are still full of boards.'],
    r1:['A woman at the helm of a ship, and tritons with the flag of Genoa.','Two vaults were scraped off and whitened on the owner\'s order. Strozzi painted them again, at his own cost.'],l1:on?['Astrology, and half a garland. The plank goes up to the painter.']:['The brushes are lying where he put them down. The plank still goes up.'],cab:['The small room. Here the drawings are kept.'],ter:['A terrace beside the court. Here at least there are no boards.'],upg:['The garden on the hill, a storey above the street.']})[id]??(late?null:null)}
export const LAST='The event is recorded. The gestures are imagined.';
/** For those who are still in the street. */
export const call=(h,x,z)=>h>7.6&&h<G1+.4&&Math.hypot(x-106.85,z-5)<34?(h<G1?'Number 7 is full of painters. Boards go up the stairs, and there is a quarrel about the work.':'The painters in number 7 have stopped. There is a quarrel about the work.'):null;
