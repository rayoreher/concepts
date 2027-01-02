// The playhead: where the story is now. Scroll, a button, a tour or a test may ask it to go somewhere; it goes there softly, never too fast, and never into a place that is not ready.
// Pure numbers: no browser, no three.js, no story.
/** ease: how eagerly it follows; most: the greatest speed, in parts of the story a second; wait: the shortest stop, so that it can be read; late: after how long a stop counts as trouble. */
export const PACE={ease:5,most:1.2,snap:1e-4,wait:.9,late:25};
export const playhead=(at=0,pace={})=>({at,aim:at,lock:null,pace:{...PACE,...pace}});
/** The first closed edge between here and there. A gate is {id, from, to, open}: a stretch that must be ready before one goes in, from either side. */
const edge=(at,q,gates,asks)=>{for(const g of gates){if(g.open)continue;if(at<=g.from+.001&&q>g.from){q=g.from;asks.add(g)}else if(at>=g.to-.001&&q<g.to){q=g.to;asks.add(g)}}return q};
/**
 * One step. want: where the visitor would like to be; limit: how far the story exists so far; busy: something else holds the visitor, no new stop now;
 * calm: no gliding; seek: be there at once, without stopping anywhere.
 * Gives back: asks, the gates that are needed now; pin, where the page has to stand; began and freed, when a stop begins and ends; late, when it takes too long.
 */
export function step(h,{dt,want,end,limit=end,gates=[],busy=false,calm=false,seek=null}){
  const P=h.pace,asks=new Set(),out={asks,pin:null,began:false,freed:false,late:false};
  if(seek!==null){h.at=h.aim=seek;return out}
  let aim=edge(h.at,Math.min(limit,want),gates,asks);
  if(!h.lock&&!busy&&Math.abs(want-aim)>.04&&Math.abs(h.at-aim)<.05){h.lock={at:aim,limit:aim===limit&&want>limit,dir:Math.sign(want-aim),t:0};out.began=true}
  const L=h.lock;if(L){L.t+=dt;aim=out.pin=L.at;const on=L.at+L.dir*.06,free=L.limit?limit>=Math.min(end,on):edge(h.at,on,gates,asks)===on;
    if(free&&L.t>P.wait){h.lock=null;out.freed=true;out.pin=L.at+L.dir*.05}else out.late=!free&&L.t>P.late}
  const g=(aim-h.at)*(1-Math.exp(-dt*P.ease));h.at=calm?aim:h.at+Math.max(-P.most*dt,Math.min(P.most*dt,g));if(Math.abs(aim-h.at)<P.snap)h.at=aim;h.aim=aim;return out}
/** Past a stretch that cannot be had, to its other side. Gives the new place, or nothing if one does not stand before one. */
export const past=(h,gates)=>{const L=h.lock;if(!L||L.limit)return null;const g=gates.find(g=>!g.open&&(L.dir>0?g.from:g.to)===L.at);if(!g)return null;h.lock=null;return h.at=h.aim=L.dir>0?g.to:g.from};
