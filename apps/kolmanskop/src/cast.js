/* Kolmanskop walk, part 8: who is there, when, and what they do.
   All of them are invented, except Zacharias Lewala, who is shown from behind, his face under his hat. */
'use strict';

const CAST = [];                               /* {from, to, make, act, g} */
const actor = (from, to, who, act, o = {}) => { CAST.push({ from, to, act, room: o.room, make: () => { const g = person({ ...who, grip: !!o.tool, ...(o.room ? { mat: inner } : {}) }); if (o.tool) hold(g, tool(o.tool)); return g; } }); };
const propOf = (from, to, make, act, o = {}) => CAST.push({ from, to, make, act, room: o.room });
const facing = (dx, ds) => Math.atan2(dx, -ds);
let STEP = 0;                                  /* how much walking shows: 1 while time moves, 0 while it rests */
function stand(g, x, s, ry, y) { g.position.set(x, y ?? standOn(x, s), -s); g.rotation.y = ry; }
/* go from a to b while time goes from t0 to t1; the legs follow the distance */
function goOn(g, T, t0, t1, a, b, o = {}) { const k = clamp((T - t0) / (t1 - t0)), x = lerp(a[0], b[0], k), s = lerp(a[1], b[1], k), d = Math.hypot(b[0] - a[0], b[1] - a[1]) * k; stand(g, x, s, facing(b[0] - a[0], b[1] - a[1])); stride(g, d * 4.3 / (g.o.size || 1), k > 0 && k < 1 ? STEP : 0); }
/* in a room: place by the room's own numbers; ry is measured in the room */
function inRoom(g, R, x, z, ry, lift = 0) { const p = R.out(x, z); g.position.set(p[0], R.y + R.floorAt(x, z) + lift, -p[1]); g.rotation.y = ry + R.g.rotation.y; }

const RAG = i => ({ top: 'rags', a: ['#8a7a62', '#7c7462', '#93866c', '#6f6a5c', '#85745c'][i % 5], b: ['#6e604c', '#5f574a', '#77684f'][i % 3], bare: 1, rag: 1, skin: [SKINS.brown, SKINS.dark, SKINS.tan, SKINS.brown][i % 4], hat: i % 3 == 0 ? 'wrap' : i % 3 == 1 ? 0 : 'felt', hc: '#5f5444', size: .95 + .02 * (i % 4), lod: i % 2 });
const GUARD = { top: 'tunic', a: '#b3a27c', b: '#a8966e', hat: 'slouch', boots: '#3a2a1e', rifle: 1, sash: 1 };
const MINE = i => ({ top: i % 2 ? 'shirt' : 'rags', a: ['#b8a98c', '#9a9280', '#c2b698', '#8f8a78'][i % 4], b: ['#5e5140', '#6a6252', '#54503f'][i % 3], hat: ['wrap', 'broad', 'wrap', 'felt'][i % 4], hc: ['#b9ab92', '#6d5a44', '#cfc4a8', '#5a4a3a'][i % 4], skin: [SKINS.dark, SKINS.deep, SKINS.brown][i % 3], braces: i % 4 == 1 ? '#4a3422' : 0, lod: i % 2 });
const LADY = [{ f: 1, top: 'dress', a: '#c9a49a', b: '#d8c0b2', hat: 'cloche', hc: '#8a5a52', beads: '#efe6d0' }, { f: 1, top: 'dress', a: '#7f9a9a', b: '#93aaa8', hat: 'sun', rib: '#3f5f66', sleeves: 1 }, { f: 1, top: 'dress', a: '#d9cba6', b: '#e4d8ba', hat: 'cloche', hc: '#6a6f4e' }];
const GENT = [{ top: 'jacket', a: '#d9ccb0', b: '#cfc2a6', hat: 'straw' }, { top: 'jacket', a: '#8f8a78', b: '#8a8472', hat: 'felt', hc: '#5a5246' }, { top: 'waistcoat', a: '#4a4640', b: '#5a5348', hat: 'cap' }];

/* ---------- 1906: prisoners lay the rails, under guard ----------
   Seen from behind, at a distance. Each time the sand blows thick the line is shorter. Nothing else is shown. */
const GUSTS = [.52, .98, 1.42];
(() => {
  const left = i => i < 5 ? 2.15 : i < 8 ? GUSTS[2] : i < 11 ? GUSTS[1] : GUSTS[0], W = lev0 => lev0;
  /* eight carry a rail, in step */
  propOf(-9, 2.1, () => { const K = new Kit(); K.always().box(0, 0, 0, 6.6, .10, .05, '#6c5a4e', 10).box(0, -.03, 0, 6.6, .025, .10, '#5c4a40', 10); const g = new THREE.Group(); g.add(K.mesh()); return g; }, (g, T) => { const h = railHead(T) + 3.5; g.position.set(h - 2.6, wide(h, 0) + .93, .95); });
  for (let i = 0; i < 8; i++) actor(-9, left([0, 5, 8, 2, 11, 6, 9, 12][i]), RAG(i), (g, T) => { const x = railHead(T) - 1.9 + i * .82, q = i % 2; stand(g, x, q ? -.56 : -1.34, PI / 2, wide(x, 0)); stride(g, x * 4.4 + i % 2, STEP * .7); g.chest.rotation.x = .16; reach(g, q ? 1 : 0, q ? .40 : -.40, .93, .10); reach(g, q ? 0 : 1, q ? .32 : -.32, .95, .22); });
  /* others level the sand, lay sleepers, drive spikes */
  const spots = [[9.5, 1.5, 2.6], [11.2, -1.2, .4], [13.4, .9, 1.2], [6.2, 1.7, 2.9], [15.4, -1.5, .9], [7.6, -2.2, .2]];
  spots.forEach(([dx, s, ry], i) => actor(-9, left([1, 3, 7, 10, 4, 13][i]), RAG(i + 3), (g, T, t) => { const x = railHead(T) + dx; stand(g, x, s, ry, nat(x, s)); dig(g, (t * .22 + i * .29) % 1); }, { tool: i % 3 == 1 ? 'pick' : 'shovel' }));
  for (const [dx, s, ry] of [[2, 6.5, PI * .9], [12, -6.2, .1], [-7, -5.4, .5]]) actor(-9, 2.1, { ...GUARD, lod: 1 }, (g, T, t) => { const x = railHead(T) + dx; stand(g, x, s, ry, nat(x, s)); stride(g, x * 4.2, STEP * .5); });
})();

/* ---------- 1908: one man with a shovel ---------- */
actor(2.38, 4.95, { top: 'shirt', a: '#b9ae94', b: '#5b5040', hat: 'broad', hc: '#6d5a44', skin: SKINS.dark, braces: '#4a3422', shoe: '#4a3a2c' }, (g, T, t) => {
  const d = [.74, .67], L = Math.hypot(...d); stand(g, FIND.x - .98 * d[0] / L, FIND.s - .98 * d[1] / L, facing(...d), ground(FIND.x - .98 * d[0] / L, FIND.s - .98 * d[1] / L) - .02); const stop = ss(3.55, 3.75, T); dig(g, stop > .99 ? .30 : lerp((t * .30) % 1, .30, stop)); if (stop > .5) g.head.rotation.x = .25;
}, { tool: 'shovel' });

/* ---------- 1909: claims and the camp ---------- */
actor(4.5, 5.6, { top: 'jacket', a: '#a89a7a', b: '#9a8c6e', hat: 'helmet' }, (g, T) => goOn(g, T, 4.5, 5.6, [6, 7], [-2.5, 27]));
actor(4.6, 5.9, { ...GENT[2], a: '#5a5040' }, (g, T) => goOn(g, T, 4.6, 5.7, [-4, 8], [-9.5, 30]));
for (const [x, s, ry, i] of [[-4.6, 17, .3, 0], [-6.3, 23, -.2, 1], [5.6, 21.5, 2.9, 2], [8.2, 27.5, .5, 3]]) for (const side of [0, 1]) actor(5.15 + i * .04, 6.38, MINE(i * 2 + side), (g, T, t) => {
  const a = ry + (side ? 0 : PI), sh = .07 * Math.sin(t * 5 + i), r = .82; stand(g, x + Math.sin(a) * r, s - Math.cos(a) * r, a + PI, nat(x, s)); g.hip.rotation.set(.08, 0, 0); g.chest.rotation.set(.18, sh, 0); g.head.rotation.x = .22; g.L[0].rotation.set(-.12, 0, -.04); g.L[1].rotation.set(.05, 0, .04); reach(g, 0, -.30 + sh, .80, .46); reach(g, 1, .30 + sh, .80, .46); });
for (const [x, s, ry, i] of [[7.2, 34, -.5, 0], [-7.4, 31, .7, 1]]) {
  actor(5.25, 6.45, MINE(i + 9), (g, T, t) => { const a = t * 2.4 + i, c = Math.cos(ry), q = Math.sin(ry), px = 1.9, pz = .62; stand(g, x + px * c + pz * q, s + px * q - pz * c, ry + PI, nat(x, s)); g.hip.rotation.set(.05, 0, 0); g.chest.rotation.set(.14 + .07 * Math.sin(a), 0, 0); reach(g, 0, -.05, 1.5 + .30 * Math.cos(a), .48 + .12 * Math.sin(a)); reach(g, 1, .16, 1.5 + .30 * Math.cos(a), .48 + .12 * Math.sin(a)); });
  actor(5.3, 6.45, MINE(i + 12), (g, T, t) => { const c = Math.cos(ry), q = Math.sin(ry), px = -1.3, pz = 1.35; stand(g, x + px * c + pz * q, s + px * q - pz * c, ry + PI - .5, nat(x, s)); dig(g, (t * .2 + i * .5) % 1); }, { tool: 'shovel' }); }
actor(5.2, 6.4, MINE(5), (g, T) => { goOn(g, T, 5.2, 6.4, [1.5, 15], [3.4, 29]); g.A[0].rotation.set(-.15, 0, -.05); g.A[1].rotation.set(-.15, 0, .05); });
actor(5.2, 6.45, { top: 'waistcoat', a: '#6a5f4a', b: '#5a5348', hat: 'helmet', roll: 0 }, (g, T, t) => { stand(g, -11.5, 21.5, 2.6, nat(-11, 21)); g.chest.rotation.x = .22; g.head.rotation.x = .3; reach(g, 0, -.14, .96, .40); reach(g, 1, .12 + .05 * Math.sin(t * 3), .97, .42); });
actor(5.2, 6.45, { ...GENT[1] }, (g, T, t) => { stand(g, 13.1, 23.6, -2.0, nat(13, 23)); stride(g, 0, 0); });

/* ---------- 1909 to 1912: the town goes up ---------- */
const BUILD = i => ({ top: i % 2 ? 'waistcoat' : 'shirt', a: ['#c9c0a8', '#4a4640', '#a8b0a4', '#5d5446'][i % 4], b: '#5e5748', hat: ['cap', 'felt', 'broad', 'cap'][i % 4], skin: [SKINS.pale, SKINS.tan, SKINS.dark, SKINS.pale, SKINS.deep][i % 5], braces: '#3a2a1e', lod: 1 });
[[-5.0, 32, -1.3], [5.6, 36, 1.2], [-4.6, 60, -1.6], [5.4, 57, 1.3], [5.0, 84, 1.7], [-5.1, 92, -1.2], [4.6, 117, 1.5], [-5.2, 140, -1.5], [5.2, 149, 1.4], [-4.7, 178, -1.7]].forEach(([x, s, ry], i) => { const b = birth(s); actor(b - .25, b + 1.0, BUILD(i), (g, T, t) => { stand(g, x, s, ry); const w = (t * .5 + i * .3) % 1, up = Math.sin(t * 5.5 + i); if (i % 3 == 0) { g.hip.rotation.set(.1, 0, 0); g.chest.rotation.set(.2, 0, 0); reach(g, 1, .15, 1.15 + .16 * up, .46); reach(g, 0, -.15, 1.05, .45); g.head.rotation.x = .1; } else { stride(g, 0, 0); reach(g, 0, -.2, 1.02, .34); reach(g, 1, .2, 1.02, .34); } }, {}); });
/* two carry a window frame across the street, one brings planks */
propOf(6.7, 8.1, () => { const K = new Kit(); K.always(); windowIn(K, { x: 0, y: 0, w: 1.1, h: 1.75 }, { nx: 2, ny: 3, t: -1, r: () => .9, back: false, sill: 0, z: 0, panes: K, broken: 0 }); const g = new THREE.Group(); g.add(K.mesh()); return g; }, (g, T) => { const k = clamp((T - 6.7) / 1.3), x = lerp(4.2, -4.6, k); g.position.set(x, lev(x, 64) + .55, -64); });
for (const u of [-1, 1]) actor(6.7, 8.1, BUILD(u + 3), (g, T) => { const k = clamp((T - 6.7) / 1.3), x = lerp(4.2, -4.6, k) + u * .85; stand(g, x, 64, -PI / 2); stride(g, x * 4, k < 1 ? STEP * .7 : 0); if (u > 0) { reach(g, 0, -.1, 1.15, .36); reach(g, 1, .1, 1.3, .36); } else { g.rotation.y = PI / 2; reach(g, 0, -.1, 1.15, .36); reach(g, 1, .1, 1.3, .36); } });
/* a mule brings crates from the railway */
const cartOf = (fill, col) => () => { const K = new Kit(); K.always(); cart(K); fill(K); const g = new THREE.Group(), m = mule(col); g.add(K.mesh()); m.position.z = 2.95; g.add(m); g.mule = m; return g; };
propOf(6.3, 9.3, cartOf(K => { for (let i = 0; i < 3; i++) { K.push(0, .8 + (i == 2 ? .62 : 0), i == 2 ? -.1 : -.75 + i * 1.15, 0); K.box(0, 0, 0, .98, .6, .95, '#b8935f', 9); for (const u of [-.4, .4]) K.box(u, 0, 0, .08, .61, .97, '#8f6d42', 9); K.pop(); } }), (g, T) => { const s = lerp(14, 176, clamp((T - 6.3) / 2.9)); g.position.set(-2.6, standOn(-2.6, s), -s); g.rotation.y = PI; plod(g.mule, s * 2.4, STEP); });
actor(6.3, 9.3, { ...MINE(1), hat: 'felt' }, (g, T) => { const s = lerp(14, 176, clamp((T - 6.3) / 2.9)) + 4.2; stand(g, -3.6, s, PI); stride(g, s * 4.2, STEP); reach(g, 1, .30, 1.15, .1); });
/* evening in 1912: a few people are out when the lamps come on */
actor(9.3, 10.55, { ...LADY[1], top: 'blouse', a: '#e8e0cc', b: '#5f6a70', hem: .1 }, (g, T) => goOn(g, T, 9.3, 10.5, [-3.2, 168], [-3.4, 186])); actor(9.3, 10.55, GENT[0], (g, T) => goOn(g, T, 9.3, 10.5, [-2.5, 168], [-2.6, 186])); actor(9.4, 10.55, { ...BUILD(2) }, (g, T) => goOn(g, T, 9.4, 10.5, [3.4, 190], [3.8, 165]));

/* ---------- one morning in the 1920s: the sweepers ---------- */
const sweepAt = T => lerp(128, 207.6, clamp((T - 10.75) / 1.45));
for (let i = 0; i < 7; i++) actor(10.6, 12.62, { ...MINE(i), top: 'shirt', hat: ['broad', 'felt', 'cap', 'broad', 'felt', 'broad', 'cap'][i], lod: 1 }, (g, T, t) => { const f = ss(12.18, 12.6, T), s = Math.min(206.4, sweepAt(T) - 1.0 - 1.1 * Math.abs(i - 3) * .5), x = -4.35 + i * 1.45 + f * (i < 3 ? -2.3 : 2.3); stand(g, x, s, PI); sweep(g, t * 2.5 + i * .8 + s * 1.3, STEP * .8); }, { tool: 'broom' });

/* ---------- the bright street, about 1925 ---------- */
const tramS = T => lerp(118, 190, clamp((T - 12.35) / 1.4));
propOf(12.3, 13.95, () => { const g = new THREE.Group(), m = mule('#7a6a58'); g.add(iceTram()); m.position.z = 3.5; g.add(m); g.mule = m; return g; }, (g, T) => { const s = tramS(T); g.position.set(TRAM_X, standOn(TRAM_X, s) + .035, -s); g.rotation.y = PI; plod(g.mule, s * 2.4, STEP); });
actor(12.3, 13.95, { ...MINE(1), hat: 'cap', apron: '#a58c62' }, (g, T) => { const s = tramS(T) + 3.9; stand(g, TRAM_X - 1.0, s, PI); stride(g, s * 4.2, STEP); reach(g, 1, .34, 1.2, .1); });
actor(12.3, 14.0, { top: 'apronman', a: '#efe9da', b: '#8a8472', apron: '#f4efe2', hat: 0 }, (g, T, t) => { stand(g, 7.0, 84.5, -PI / 2); stride(g, 0, 0); });
actor(12.3, 14.0, LADY[0], (g, T) => goOn(g, T, 12.3, 13.9, [-4.2, 176], [-4.4, 148])); actor(12.3, 14.0, GENT[0], (g, T) => goOn(g, T, 12.3, 13.9, [-3.5, 176.4], [-3.6, 148]));
actor(12.3, 14.0, LADY[2], (g, T) => goOn(g, T, 12.3, 13.9, [4.4, 138], [4.3, 163])); actor(12.3, 14.0, { f: 1, top: 'dress', a: '#a8bcc2', b: '#b4c6ca', kid: 1, size: .62, hem: .5, hat: 'sun' }, (g, T) => goOn(g, T, 12.3, 13.9, [5.1, 138.2], [4.9, 163]));
actor(12.2, 14.0, { top: 'shirt', a: '#e6dfcc', b: '#6a6f72', kid: 1, size: .7, cut: .62, hat: 0, hair: '#9a7a4e' }, (g, T) => goOn(g, T, 12.6, 13.9, [.6, 118], [.9, 172]));
actor(12.3, 14.0, { ...MINE(4), sack: 1 }, (g, T) => { goOn(g, T, 12.3, 13.9, [-5.0, 116], [-5.0, 152]); reach(g, 0, -.20, 1.66, .1, .9, .1, .1); });
actor(12.15, 13.6, { f: 1, top: 'blouse', a: '#eeeae0', b: '#eeeae0', hat: 'veil', apron: '#f6f3ea', hem: .3 }, (g, T, t) => { stand(g, -3.4, 207.5, -2.2); stride(g, 0, 0); });
actor(12.3, 14.0, { ...MINE(0), hat: 'broad', top: 'shirt' }, (g, T, t) => { stand(g, 5.6, 167, -1.2); g.hip.rotation.set(0, 0, .04); stride(g, 0, 0); lay(g, [.24, 1.30, .22], [.30, .02, .34], [.05, .22]); }, { tool: 'broom' });

/* ---------- night: the hall ---------- */
const HALL = (x, z, ry, pose, lift) => (g, T, t) => { inRoom(g, ROOMS.hall, x, z, ry, lift); pose(g, t); };
const sing = (g, t) => { stride(g, 0, 0); const a = Math.sin(t * .9); g.chest.rotation.set(-.07, .1 * a, 0); g.head.rotation.set(-.12 + .05 * Math.sin(t * 2.1), .16 * a, 0); g.A[0].rotation.set(-.75 - .2 * a, 0, -.45); g.F[0].rotation.set(-.5, 0, .1); g.A[1].rotation.set(-.55 + .2 * a, 0, .4); g.F[1].rotation.set(-.8, 0, -.1); };
const play = (g, t) => { seat(g, .50); g.L[0].rotation.x = g.L[1].rotation.x = -1.35; g.chest.rotation.set(.10, .05 * Math.sin(t), 0); reach(g, 0, -.16 + .10 * Math.sin(t * 1.7), .80 + .02 * Math.abs(Math.sin(t * 7)), .55); reach(g, 1, .16 + .10 * Math.sin(t * 1.3 + 1), .80 + .02 * Math.abs(Math.cos(t * 7)), .55); };
const SINGER = { f: 1, top: 'gown', a: '#8c2f3a', hairdo: 'bun', hem: 0 }, PIANIST = { top: 'jacket', a: '#22222a', b: '#22222a', tie: '#efe9dc', shirt: '#f2ede0', stache: 1 }, BARMAN = { top: 'waistcoat', a: '#2a2624', b: '#26241f', tie: '#1a1816', roll: 0, apron: 0 }, PLAYER = { ...GENT[2], hat: 0, a: '#6a5a3e' }, PINBOY = { ...MINE(1), hat: 0, size: .84, top: 'shirt', shoe: '#3a2c22' };
const barPose = (g, t) => { stride(g, 0, 0); reach(g, 0, -.14, 1.16, .34); reach(g, 1, .10 + .07 * Math.sin(t * 4), 1.16, .36); g.head.rotation.x = .18; };
const bowl = (g, t) => { const k = (t * .16) % 1, back = ss(.0, .25, k) * (1 - ss(.28, .40, k)), fw = ss(.3, .42, k) * (1 - ss(.7, .95, k)); stride(g, 0, 0); g.hip.rotation.set(.25 * fw, 0, 0); g.chest.rotation.set(.12 + .45 * fw, 0, 0); g.L[1].rotation.x = -.55 * fw; g.K[1].rotation.x = .7 * fw; g.L[0].rotation.x = .25 * fw; g.A[0].rotation.set(.9 * back - 1.0 * fw, 0, -.06); g.F[0].rotation.set(-.1, 0, 0); };
{ const R = { room: 'hall' }; actor(13.3, 15.7, SINGER, HALL(12.0, 2.4, -PI / 2, sing, .9), R); actor(13.3, 15.7, PIANIST, HALL(12.48, 4.33, PI / 2 - .35, play, .9), R); actor(13.3, 15.7, BARMAN, HALL(-10.2, -6.95, 0, barPose), R); actor(13.3, 15.7, PLAYER, HALL(4.5, -6.5, PI / 2, bowl), R); actor(13.3, 15.7, PINBOY, HALL(13.2, -5.35, -2.2, (g, t) => stride(g, 0, 0)), R);
  actor(13.3, 15.7, { ...LADY[0], hat: 0, hairdo: 'bob' }, HALL(-9.2, 2.0, -.5, (g, t) => stride(g, 0, 0)), R); actor(13.3, 15.7, { ...GENT[1], hat: 0, a: '#2a2a30', b: '#2a2a30' }, HALL(-9.9, 1.4, 1.0, (g, t) => stride(g, 0, 0)), R); }

/* ---------- the same night: the huts ---------- */
const byFire = (x, s, ry, i) => actor(15.5, 17.5, { ...MINE(i), hat: [0, 'cap', 0, 'felt'][i % 4], blanket: i % 3 == 1 ? '#6d5f52' : 0 }, (g, T, t) => { stand(g, x, s, ry, wide(x, s)); seat(g, .40); g.head.rotation.set(.15 + .05 * Math.sin(t * .6 + i), .3 * Math.sin(t * .23 + i * 2), 0); g.chest.rotation.x = .18; });
byFire(75.85, 100.5, -PI / 2, 0); byFire(75.85, 101.5, -PI / 2, 1); byFire(77.35, 115.5, -PI / 2, 2); byFire(77.35, 116.5, -PI / 2, 5); byFire(75.35, 130.6, -PI / 2, 4);
actor(15.5, 17.5, { ...MINE(3), hat: 0 }, (g, T, t) => { stand(g, 75.35, 115.05, 2.5, wide(75, 115)); g.hip.rotation.set(.12, 0, 0); g.chest.rotation.set(.3, 0, 0); g.head.rotation.x = .2; reach(g, 1, .10 + .05 * Math.sin(t * 2), .88, .46); reach(g, 0, -.2, .95, .2); });
actor(15.5, 17.5, { ...MINE(6), hat: 'cap' }, (g, T, t) => { stand(g, 69.4, 111.3, PI / 2, wide(69, 111)); stride(g, 0, 0); reach(g, 0, -.06, 1.50, .15); reach(g, 1, .06, 1.50, .15); g.head.rotation.set(.12, .1 * Math.sin(t * .8), 0); });
actor(15.5, 17.5, { ...MINE(7), hat: 0 }, (g, T) => goOn(g, T, 15.6, 17.3, [80.5, 126], [79.6, 107]));
actor(15.3, 17.5, { ...MINE(2), hat: 'broad', sack: 1 }, (g, T) => { goOn(g, T, 15.3, 17.2, [45, 116], [66, 119.5]); reach(g, 0, -.20, 1.66, .1, .9, .1, .1); });

/* ---------- 1928: packing ---------- */
const COAT = { f: 1, top: 'coat', a: '#8a6a5a', hat: 'cloche', hc: '#5a4038' };
actor(17.3, 19.1, { ...GENT[2], hat: 0, a: '#3f3a34' }, (g, T, t) => { stand(g, -4.2, 154.0, PI); g.chest.rotation.set(.2, 0, 0); reach(g, 0, -.2, 1.15 + .04 * Math.sin(t), .46); reach(g, 1, .2, 1.15 + .04 * Math.sin(t), .46); });
actor(17.3, 19.1, COAT, (g, T, t) => { stand(g, -6.3, 161.2, 1.9); stride(g, 0, 0); }); actor(17.3, 19.1, { f: 1, top: 'dress', a: '#7a8a80', b: '#87968c', kid: 1, size: .64, hem: .5, hairdo: 'bob', hat: 0 }, (g, T, t) => { const y = standOn(-6.0, 159.5); stand(g, -6.05, 159.4, 1.7, y); seat(g, .5); g.position.y = y + .04; g.head.rotation.set(.1, .3 * Math.sin(t * .3), 0); });
actor(17.3, 19.1, GENT[1], (g, T) => goOn(g, T, 17.5, 19.0, [3.4, 181], [3.2, 199])); actor(17.3, 19.1, { ...MINE(1), hat: 'felt' }, (g, T, t) => { stand(g, 5.3, 176.6, -1.5); g.chest.rotation.x = .15; reach(g, 0, -.2, 1.2, .42); reach(g, 1, .2, 1.2, .42); });
propOf(17.3, 19.1, () => mule('#5f5246'), (g, T) => { stand(g, -3.55, 152.9, PI + .12 - PI); g.rotation.y = .12 + 0; g.position.set(-3.9 + Math.sin(.12) * 2.95, standOn(-3.5, 153), -156 + Math.cos(.12) * 2.95); plod(g, 0, 0); });

/* ---------- 1956: the last to go ---------- */
actor(18.9, 20.75, { ...COAT, a: '#5f6a70', hem: .4 }, (g, T, t) => { const k = ss(20.15, 20.7, T); inRoom(g, ROOMS.ward, lerp(10.9, 16.5, k), 3.0, k > 0 ? PI / 2 : PI - .4); stride(g, k * 20, k > 0 && k < 1 ? STEP : 0); }, { room: 'ward', tool: 'bag' });
CAST[CAST.length - 1].pose = 1;
[[{ top: 'coat', a: '#5a5548', b: '#4a463c', hat: 'felt', hc: '#4a4238', modern: 1, stache: 0 }, -.9, 0], [{ f: 1, top: 'coat', a: '#8a7a62', hat: 'scarf', hem: .4 }, 0, .5], [{ top: 'coat', a: '#6a5a4a', b: '#4a463c', kid: 1, size: .7, modern: 1 }, .7, .1]].forEach(([w, x, d], i) => actor(19.0, 21.3, w, (g, T, t) => { goOn(g, T, 19.4, 21.3, [x - 1.5, 203 - d], [x - 1, 168 - d]); g.A[1].rotation.set(.02, 0, .10); g.F[1].rotation.set(0, 0, 0); if (g.tool) g.tool.position.set(.27, .80, .02); }, { tool: 'bag' }));

/* ---------- later: a brown hyena crosses; visitors ---------- */
propOf(24.2, 25.45, hyena, (g, T) => { const k = clamp((T - 24.25) / 1.1), x = lerp(8.5, -7.5, k), s = lerp(51, 47.5, k) - 1.5 * Math.sin(k * 3); stand(g, x, s, facing(-16, -3.5)); trot(g, x * 5, STEP); });
function trot(g, ph, amt) { const b = g.B; [[2, 0], [3, PI], [4, PI + .5], [5, .5]].forEach(([i, p]) => b[i].rotation.x = -Math.sin(ph + p) * .45 * amt); b[1].rotation.x = .18 + .06 * Math.sin(ph * 2) * amt; b[0].position.y = .58 + .012 * Math.sin(ph * 2) * amt; b[6].rotation.x = .1 * Math.sin(ph); }
const PHOTO = { top: 'tee', a: '#8a9a8a', b: '#4a4a42', modern: 1, hat: 'bill', hc: '#6a5a44', pack: '#39424a', hair: '#4a3626' }, snap = (g, t) => { stride(g, 0, 0); g.chest.rotation.x = .06; g.head.rotation.set(.08, 0, 0); reach(g, 0, -.07, 1.60, .24, .9, -.8, 0); reach(g, 1, .07, 1.60, .24, .9, -.8, 0); g.tool.position.set(0, 1.60, .22); };
TOOLS.phone = () => new Kit().box(0, -.05, 0, .15, .10, .06, '#17171a', 14).rod([0, 0, .03], [0, 0, .13], .034, '#232326', 14, 12);
actor(26.7, 28.9, PHOTO, (g, T, t) => { inRoom(g, ROOMS.house, -5.2, .75, -1.15); snap(g, t); }, { room: 'house', tool: 'phone' });
actor(28.2, 40, { f: 1, top: 'tee', a: '#c98a4a', b: '#3f4a5a', trousers: 1, modern: 1, hat: 'sun', rib: '#4a6a5a', hairdo: 'long' }, (g, T, t) => { stand(g, -15.5, 14, 2.6); stride(g, 0, 0); });
actor(28.2, 29.3, { top: 'shirt', a: '#9a9478', b: '#6a6248', modern: 1, hat: 'broad', hc: '#8a7a5a', skin: SKINS.dark }, (g, T, t) => { stand(g, 6.6, 11.2, -.9); stride(g, 0, 0); g.A[0].rotation.set(-1.0 + .1 * Math.sin(t * .8), 0, -.3); g.F[0].rotation.set(-.5, 0, 0); });

/* build the people we need soon, one in each frame, so that nothing stops */
function getActor(c) { if (!c.g) { c.g = c.make(); c.g.visible = false; scene.add(c.g); } return c.g; }
function runCast(T, t, room, off) {
  let next = null, near = 3.2; for (const c of CAST) { const on = !off && T >= c.from && T < c.to && (!c.room || c.room == room); if (on) { const g = getActor(c); g.visible = true; c.act(g, T, t); } else if (c.g) c.g.visible = false; if (!c.g) { const d = T < c.from ? c.from - T : T >= c.to ? T - c.to + .5 : 0; if (d < near) { near = d; next = c; } } }
  if (next && !off) getActor(next);
  /* what is long past or far ahead gives its memory back */
  for (const c of CAST) if (c.g && (T < c.from - 9 || T > c.to + 9)) { c.g.traverse(o => { if (o.geometry) o.geometry.dispose(); if (o.skeleton) o.skeleton.dispose(); }); scene.remove(c.g); c.g = null; }
}
