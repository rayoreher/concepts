// A line for what one stands in front of: single pictures, carvings, things. And what the door says in 2026. Sources: study/sources-2.md, round three.
const M='Ours is painted anew.',NO='Made up for this room. What hung here is not known.';
/** By house and by the name of the picture on its sheet: [line in 1893, line in 2026], or one line for both. */
const PICT={
 18:{rider:`Anton Giulio Brignole Sale on horseback, by Anthony van Dyck. ${M}`,lady1:`Paolina Adorno, by Anthony van Dyck, 1627. Fifty years later the picture moved into this new house. ${M}`,lady2:`Geronima Brignole Sale with her daughter Aurelia, by Anthony van Dyck, 1627. ${M}`,cook:`The cook, by Bernardo Strozzi, the painter of number 7. ${M}`,judith:`Judith, after the subject of Paolo Veronese. ${M}`,cleo:`The death of Cleopatra, after the subject of Guercino. ${M}`,shep:`A shepherd with his pipe. Strozzi painted one that hangs in this house. ${M}`,gent:`A gentleman. ${NO}`,man2:`A gentleman in a wig. ${NO}`,dame:`A lady with pearls. ${NO}`,coast:`A coast. ${NO}`,still:`Fruit on a table. ${NO}`,hunt:`A hunt. ${NO}`,saint:`A saint. ${NO}`},
 11:{party:['','The garden party in Albaro, by Alessandro Magnasco, about 1745. '+M],poly:['','The altarpiece of the Cervara, by Gerard David, 1506. '+M],ecce:['','Ecce Homo. Nobody knows how it came to Genoa. '+M],cecilia:['','Saint Cecilia. '+M],spit:['','A cook with her spit. '+M],cato:['','The death of Cato. '+M],mars:['','Venus and Mars, after the subject of Peter Paul Rubens. '+M],annun:['','The angel comes to Mary. '+M],night:['','A landscape at night. '+M],harvest:['','Silenus at the harvest. '+M]}};
export const ofPicture=(n,name,y)=>{const t=PICT[n]?.[name];if(t)return Array.isArray(t)?t[y===2026?1:0]:t;return /^g[1-9A-Z]$/.test(name)?'A picture made up for this room. What hung here is not known.':''};
/** Things that stand in one place: [house, floor, x, depth, how near, from year, to year, line]. */
export const THINGS=[
 [9,1,5.9,8.35,1.9,1851,1900,'The violin of Nicolò Paganini. He left it to the city where he was born.'],
 [9,1,4.5,5.2,1.7,2000,2100,'The violin of Nicolò Paganini, made by Giuseppe Guarneri. He called it his cannon.'],
 [9,1,7.5,5.2,1.7,2000,2100,'The violin of Camillo Sivori, the only pupil of Paganini.'],
 [9,1,13.1,17.25,1.6,2000,2100,'Jars from a pharmacy.'],[9,1,15.9,17.25,1.6,2000,2100,'The measures of the Republic: with these, oil and grain were sold.'],[9,1,25.5,17.25,1.6,2000,2100,'Coins struck in Genoa.'],
 [9,1,36.7,5.2,1.9,1600,1700,'A galley. The model is our guess.'],
 [4,1,3.7,30.4,1.8,1745,2100,'The top of this table is a mirror. Look down, and you see the ceiling.'],
 [4,0,2.0,9.8,1.8,1500,2100,'A door that leads nowhere.'],
 [18,1,2.1,24.2,1.8,1800,1900,'A harpsichord. It is our guess.'],[18,2,1.3,17.4,1.7,1700,2100,'The great mirror. Stand before it, and the painted autumn stands behind you.'],
 [3,1,21.2,22.4,1.7,1600,1700,'A strongbox. The Lercari lent money; the box itself is our guess.'],[3,1,15.3,25.4,2.3,1800,1900,'A billiard table. It is our guess.'],
 [5,0,9.25,6.4,1.8,1600,1700,'Halberds and pikes. In the year of the war every great house kept some. These are our guess.'],[5,1,17.4,12.4,1.7,1800,1900,'A harp. It is our guess.'],[5,1,12.2,12.6,2.1,1800,1900,'A piano. It is our guess.']];
/** What a visitor of today can really see: by house. Without hours and prices; they change. */
export const TODAY={
 1:'The guided walks of the Rolli Days stopped here in 2026.',3:'It was opened to visitors for the Rolli Days of 2026.',
 4:'The Chamber of Commerce works here. The house can be seen on working days, and with a guide the golden gallery.',
 7:'Private, but open on some days of the year: the painted rooms and the garden.',
 9:'The town hall. The violins and the coins belong to the museum, which one enters through number 11.',
 11:'A museum, open to all. From here one goes on to number 9.',18:'A museum, open to all, up to a terrace on the roof.',
 14:'Only the gate and the court are built here. The inside is not known to us.'};
/** Names for the plan, where a room has something to be called after. */
export const NAMES={1:{l1:'Sabines'},2:{l1:'Coriolanus'},3:{r1:'Bible',r2:'Solomon',r3:'David',r4:'Moses',hall1:'Niobe',hall2:'Trebizond',log:'Busts'},4:{daph:'Ovid',w1:'Cupid',sal:'Parnassus',log:'Musicians',ante:'Ante-room'},5:{sof:'Caesar',lep:'Antony',hall:'Amazons',gal:'Darius',crt:'Court',nym:'Grotto',por:'Portico'},6:{l1:'Phaethon',hall:'Barbarossa'},7:{l1:'Astrology',r1:'The ship',ante:'Soldiers',hall:'New World',por:'Portico',crt:'Court',cab:'Drawings',r2:'Back room'},9:{ante:'Ante-room',r1:'The mayor',hall:'Great hall'},11:{l1:'Pictures',r1:'Pictures'},12:{},18:{a1:'Pictures',b1:'Pictures',c1:'Pictures',d1:'Pictures',e1:'Sitting room',f1:'Pictures',f2:'Liberal arts',hall2:'Phaethon'}};
