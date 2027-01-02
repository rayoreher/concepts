// The year 1893, in which one can stay: what one can look at closely. The same form as 2026.js. What the same thing is called in both years (its id) is the same, so what one has seen stays seen.
// The lines told in the rooms of 1625 and 1893 are still in words.js; they move here when these years become museums too.
import Y from './2026.js';
const of=id=>Y.houses.flatMap(h=>h.rooms).flatMap(r=>r.exhibits??[]).find(e=>e.id===id);
export default {year:1893,houses:[{house:18,rooms:[{room:'a2',exhibits:[of('rosso.a2.rider'),of('rosso.a2.paolina')]}]}]};
