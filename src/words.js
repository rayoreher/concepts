// What one is told in the rooms, by house, room and year: one line at a time. Each rests on a source in study/sources-2.md; what is guessed is said to be so.
/** 1625 and 1893. What is told in 2026 is in genoa/2026.js. */
export const WORDS={
7:{hall:{1893:['A plain white ceiling of reeds and plaster. Above it, out of sight, is the New World that Strozzi painted.']},l1:{1893:['Another plain ceiling. Above it is the vault that Strozzi never finished.']},r1:{1893:['A plain ceiling here too. Above it a woman still stands at the helm of a ship.']}},
9:{atr:{1625:['A dark hall. The light waits at the top of the steps.','Nicolò Grimaldi, banker to the king of Spain, began this house in 1565. It is the largest in the street.'],1893:['This is the town hall now. Anybody with a paper to be stamped may come in.']},
 court:{1625:['The street lies below. The house climbs the hill, and the court stands a storey higher than the door.'],1893:['The clock and the back of the house are new, from the years of the kings of Savoy.']},
 stair:{1625:['One flight goes up and parts in two.'],1893:['One flight goes up and parts in two.']},
 ante:{1625:['White walls. There was never a painter in this house.'],1893:['Here people wait to be called in.']},
 hall:{1625:['A bare white vault. In 1575 the king of Spain stopped paying his bankers, and the work stopped too.','The hangings can be rolled up and taken to another house. Which ones hung here is not recorded: these are ours.'],1893:['After 1820 the kings of Savoy had these rooms painted in grey and gold. The subjects you see are ours.']},
 pag:{1625:['The best bed of the house. A guest of the Republic will sleep in it.','No record says how this room was furnished.'],1893:['Clerks. And in a glass case a violin, left to the city by Nicolò Paganini.']},
 r1:{1625:['The house of Carlo Doria, duke of Tursi, who commands galleys for the king of Spain.','In this year of war his galleys helped to relieve the city. The model on the table is our guess.'],1893:['The mayor\'s room. Where it lay in those years is our guess.']}}};
WORDS[18]={
 atr:{1893:['Two brothers Brignole Sale built this house in the 1670s, with a great floor for each of them.','In 1874 Maria Brignole Sale gave it to the city, with its pictures.']},
 court:{1893:['Here the town comes to see what one family owned.']},
 hall1:{1893:['How the pictures hung on this floor in 1893 we do not know. The red silk is our guess.']},
 a1:{1893:['A hall of pictures, hung close together. The order is ours.']},
 b1:{1893:['Green, yellow, red: the colour of the silk tells you which room you are in.']},
 c1:{1893:['A shepherd plays his pipe.']},
 d1:{1893:['A harpsichord that nobody plays. It is our guess.']},
 e1:{1893:['A sitting room. No record of its furniture was found.']},
 f1:{1893:['The last room on this side of the house.']},
 hall2:{1893:['Phaethon asks for the chariot of the sun: that is what Gregorio De Ferrari painted here.','No photograph was copied here. In our own picture he is already falling.']},
 a2:{1893:['Spring, by Gregorio De Ferrari, 1686 and 1687: Venus disarms Mars.']},
 b2:{1893:['Summer, by the same hand: Apollo and the lion, and Ceres with the corn. The cold winds are driven out.']},
 c2:{1893:['Autumn, by Domenico Piola, 1687 and 1688: Bacchus finds Ariadne. Goats and panthers look over the edge.']},
 d2:{1893:['Winter, by Domenico Piola: a fire in a bowl, knotted winds, and people who lean on a painted rail.']},
 e2:{1893:['A room that pretends to be a ruin. Diana comes down to Endymion, by Paolo Gerolamo Piola.']},
 f2:{1893:['The liberal arts, by Giovanni Andrea Carlone, 1691 and 1692. The bed is our guess.']}};
WORDS[4]={
 atr:{1625:['Leda and the swan, Juno and her peacocks, and a thousand small painted things on white, by Bergamasco.'],1893:['Leda and the swan, Juno and her peacocks, and a thousand small painted things on white, by Bergamasco.']},
 mid:{1625:['Two stairs, left and right. Only one of them goes anywhere.'],1893:['Two stairs, left and right. Only one of them goes anywhere.']},
 dummy:{1625:['A false door. The stair is here because the other side has one.'],1893:['A false door. The stair is here because the other side has one.']},
 sal:{1625:['Parnassus: Apollo, the Muses and the winged horse. The real one is painted; ours is stucco.','The walls wear leather, pressed and gilded. That part is our guess.'],1893:['Parnassus, over a drawing room. The furniture is our guess.']},
 daph:{1625:['Three stories from Ovid: Daphne, Mercury and Argus, Apollo and Coronis.'],1893:['Three stories from Ovid, over a desk.']},
 log:{1625:['Apollo, three Muses, and six players with lutes, pipes and viols.'],1893:['Apollo, three Muses, and six players with lutes, pipes and viols.']},
 hall:{1625:['We found no record of this ceiling in these years. The frames are ours.'],1893:['We found no record of this ceiling. The frames are ours.']},
 w1:{1625:['Cupid and Psyche dine, under a tent that is only paint.'],1893:['Cupid and Psyche dine, under a tent that is only paint.']},
 gold:{1893:['The golden gallery, by Lorenzo De Ferrari, 1743 and 1744. Venus pleads for Aeneas before the gods.','Look into the table: its top is a mirror, and the ceiling lies in it.','Four round pictures: the flight from Troy, Dido, the arms of Venus, and the death of Turnus.']}};
WORDS[11]={
 atr:{1893:['The city opened this museum again in 1893, with more things than walls.']},
 hall:{1893:['Statues, coins, jars, gravestones and pictures, all together, as visitors then liked it.','Which picture hung where in this year, we do not know.']},
 l1:{1893:['A room so full that one has to walk sideways.']},
 r1:{1893:['A room so full that one has to walk sideways.']}};
const both=(...a)=>({1625:a,1893:a});
WORDS[3]={
 log:{1625:['Franco Lercari and his wife Antonia De Marini, Charles the Fifth and Philip the Second, in marble, by Taddeo Carlone.','Romans on the vault: Horatii and Curiatii, Curtius, Horatius at the bridge.'],1893:['This loggia was open to the court once. The busts stayed.','Romans on the vault: Horatii and Curiatii, Curtius, Horatius at the bridge.']},
 hall1:both('Apollo and Diana shoot the children of Niobe, because their mother had boasted.','Yellow walls, white ribs and a floor of squares within squares: so the photographs show this house. In which room is our guess.'),
 stl2:both('The giants wanted to climb into heaven. Jupiter says no.'),
 hall2:both('The Genoese build their warehouse at Trebizond, on the Black Sea. Luca Cambiaso painted it.','Round it sit the forefathers of the Lercari.'),
 r1:both('A story from the Bible. The Calvi brothers painted such rooms here; which story was where is our guess.'),r2:both('The judgement of Solomon. The Calvi painted stories from the Bible here; this one is our guess.'),r3:both('David plays the harp. He had his stories in this house.'),r4:both('Moses strikes the rock. The Calvi painted stories from the Bible here; this one is our guess.')};
WORDS[5]={
 atr:both('Gherardo Spinola fights the Florentines, inside a ring of stars: the twelve signs, by the Calvi family.','The eagles on green stand for the Spinola.'),
 gal:both('The family of Darius kneels before Alexander. Bernardo Castello painted it in 1592.'),
 hall:both('Alexander the Great meets the queen of the Amazons, by Andrea Semino.','The garden and its columns are painted on a flat wall. The red fireplace is our guess.'),
 sof:both('Lazzaro Tavarone painted this room. It is named after Sophonisba, a queen of Numidia.','Look for this house in the little ovals, with its garden climbing the hill.'),
 lep:both('One of the rooms of Antony and Octavian, by Bernardo Castello. The sea battle is our guess.')};
WORDS[1]={atr:both('Alexander and his horse. Scipio, who gives a prisoner back. By the brothers Semino.'),hall:{1625:['Cupid marries Psyche, and all the gods have come to dinner. By the brothers Semino. On each wall one half-moon tells what went before.','What hung on the walls in this year we do not know. The green silk is ours.'],1893:['Cupid marries Psyche, and all the gods have come to dinner. By the brothers Semino.','The grey columns and the landscapes are painted on a flat wall. Photographs show them; the year is not known to us.','A learned club, the Academy of the Sleeping, used to meet here.']},l1:both('The Sabine women, told in five pictures, with Love in the middle. By the brothers Semino.','The villas by the sea were painted later.'),r1:both('We found no record of this room. It stays plain.'),g1:both('We found no record of this room. It stays plain.'),g2:both('We found no record of this room. It stays plain.')};
WORDS[2]={atr:both('Horatius holds the bridge. Curtius rides into the burning pit. The subjects are recorded in this house; the place is our guess.'),hall:{1625:['Curtius rides into the burning pit, so that Rome may live. Recorded in this house; the place is our guess.'],1893:['Peace burns the weapons, and a new Augustus looks on. Domenico Piola painted the sky, Paolo Brozzi the stone.','The white figures on the walls are stucco. What they show is our guess.']},l1:{1625:['The Sabine women, before the Carlone came to paint them. Our guess.'],1893:['The mother of Coriolanus begs him to spare Rome. After the subject of Giovanni Battista Carlone.']},r1:{1625:['Horatius holds the bridge. Recorded in this house; the place is our guess.'],1893:['The Sibyl shows Augustus a greater king. After the subject of Domenico Piola.']}};
WORDS[6]={atr:both('The Genoese take Acre, under Guido Spinola. Recorded upstairs; the place is our guess.'),hall:{1625:['Oberto Spinola and Caffaro stand before the emperor Barbarossa. Andrea Semino painted it.','Old hangings are known in this house. What these show is ours.'],1893:['Oberto Spinola and Caffaro stand before the emperor Barbarossa. Andrea Semino painted it.','The fireplace is old. The white flags and drums above it were added in the 1700s.','Brown hangings are known in this house. What these show is ours.']},l1:{1625:['Phaethon falls with the horses of the sun. Luca Cambiaso painted it in this house.'],1893:['Phaethon falls with the horses of the sun. Luca Cambiaso painted it in this house.','The gold and white round him came in the 1700s.']},r1:both('Five love stories of the gods. They are recorded for a small room of this house; which one is our guess.')};
{const A=both('Guglielmo Embriaco brings a tower to the walls of Jerusalem. The Genoese in the Holy Land, by Lazzaro Tavarone.'),B='A doge of the Adorno frees the Pope at Nocera, in 1385. Lazzaro Tavarone painted it in 1624.',B2='More deeds of the same doge go round it. Which ones is our guess.',R='The ships bring home the ashes of John the Baptist and a green bowl. Recorded on this floor; the room is our guess.',C=both('Ships and a shore. We found no record of this room.'),D=both('We found no record of this room.');
 WORDS[8]={atr:A,atrm:A,hall:both(B,B2),hallm:{1625:[B,B2],1893:['This half was done anew in a later century. The pattern is our guess.']},sal:C,salm:both(R),sal1:D,sal1m:{1625:D[1625],1893:['This half was done anew in a later century. The pattern is our guess.']}}}
WORDS[12]={atr:{1625:['Aeneas leaves Troy on fire. The stories of Aeneas are recorded in this house; the place is our guess.'],1893:['An oval hall, of the years 1771 to 1773, by Charles de Wailly and Emanuele Andrea Tagliafichi.']},hall:{1625:['Queen Dido gives Aeneas a feast. Round it he hunts with her, and then he sails away. By Giovanni Battista Castello, the Bergamasco.','The gilt leather on the walls is our guess.'],1893:['The Hall of the Sun. Charles de Wailly drew it, and Emanuele Andrea Tagliafichi built it, in the 1770s.','We followed his drawing of the long wall. The picture of the sun and the colours are our guess.']},l1:{1625:['We found no record of this room.'],1893:['We found no record of this room.']}};
