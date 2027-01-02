// Puts the years together: from one file for each year (2026.js, 1893.js) come the lists the rest of the walk asks for. What is the same for every exhibit is filled in here, so the years only say what is special.
import Y1893 from './1893.js';import Y2026 from './2026.js';
export const YEARS={1893:Y1893,2026:Y2026};
/** What follows a click, unless the data says more: walk there, open the page, light it, remember it. */
const usual=(e,y)=>[{do:'walk.to'},{do:'panel.open',text:`${e.id}@${y}`},...(e.what.vault?[]:[{do:'light.to',target:'self',level:1.6,over:.8}]),...(e.sound?[{do:'sound.play',clip:e.sound,if:{unseen:'self'}}]:[]),...(e.more??[]),{do:'remember',fact:'seen'}];
/** MUSEUM: every exhibit, in the order of the tour. TEXTS: their pages. ROOMS: what is told in a room, by year.house.room. HOUSES: by year.house. STANDS: reading stands, by house.room, as furniture of 2026. TODAY: what the doors say. */
export const MUSEUM=[],TEXTS={},ROOMS={},HOUSES={},STANDS={},TODAY={};
for(const [y,Y] of Object.entries(YEARS))for(const h of Y.houses){HOUSES[y+'.'+h.house]=h;if(+y===2026&&h.today)TODAY[h.house]=h.today;
  for(const r of h.rooms){if(r.lines)ROOMS[`${y}.${h.house}.${r.room}`]=r;
    for(const e of r.exhibits??[]){TEXTS[`${e.id}@${y}`]=e.text;if(+y===2026&&e.what.vault)(STANDS[h.house+'.'+r.room]??=[]).push(['lectern',...e.what.vault,.62,.46]);
      MUSEUM.push({id:e.id,house:h.house,room:r.room,what:e.what,years:[+y],call:e.call,...(e.rest?{rest:e.rest}:{}),on:{press:usual(e,y)}})}}}
