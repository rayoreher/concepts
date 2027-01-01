// The places, from the outside in. n = paintings of each, one per doubling of zoom; go = doublings until the next place begins. The last one opens onto the first.
const PLACES=[
 {name:'The plain',look:[0,0,0],n:6,go:4.9,air:[.55,.24,.08],warm:[1,.55,.22]},
 {name:'The nave',look:[0,0,0],n:5,go:3.9,air:[.42,.15,.08],warm:[1,.5,.2]},
 {name:'The one at the end',look:[0,0,0],n:5,go:3.4,air:[.34,.36,.52],warm:[1,.62,.3]},
 {name:'The two',look:[0,.16,3.2],n:5,go:3.9,air:[.26,.22,.30],warm:[1,.55,.22]},
 {name:'What they kept',look:[0,0,0],n:4,go:3.1,air:[.16,.08,.05],warm:[1,.45,.14]}];
// look = what is seen first while a place is still small in its opening, and how strongly
// place, from, to (in doublings inside that place), where on the screen (x,y in %), words, style, only if the window was lit / left dark
const FIRST=[
 [0,-.9,.85,6,10,'Someone is still awake','h1'],[0,-.9,.7,6,'b13','Scroll. Go in.','small'],
 [0,1.0,2.15,6,'b15','It was evening when we set out. It was evening when we arrived.'],
 [0,3.75,4.85,6,'b13','Up close, the house was made of those who had reached it.'],
 [1,.35,1.6,6,'b14','Inside, each had hung up a small light and climbed in with it.'],
 [1,2.0,3.15,55,'b14','Whenever one of the lights went out, the others grew brighter.'],
 [2,.15,1.05,6,'b13','The steps were worn hollow in the middle.'],
 [2,1.2,2.05,56,'b13','We went up in single file.'],
 [2,2.2,3.2,6,'b11','Behind its eye, someone had left a lamp on.'],
 [3,1.15,2.75,6,'b12','They had held on for so long that neither knew which one was cold.'],
 [4,1.6,3.0,6,'b12','It was evening there.']];
const SECOND=[
 [0,-.2,.8,6,'b15','This time, no one has lit the window.','','dark'],[0,.9,2.6,6,'b15','You have a light.','','dark'],
 [0,.0,1.7,55,'b14','Far out on the plain, something small has seen you.','','lit'],
 [0,2.7,4.3,6,'b13','They will be a long time walking.','','lit'],
 [1,.5,2.2,55,'b14','Out on the plain, someone is still holding up a lamp.','','dark'],
 [2,.4,1.9,6,'b13','No one is on the stairs but you.','','dark'],[2,.4,1.9,6,'b13','You can hear them on the stairs.','','lit'],
 [3,.4,2.0,6,'b12','Someone sits down beside you. You had forgotten that weight.'],
 [4,.9,2.7,6,'b12','Open your hands.']];
