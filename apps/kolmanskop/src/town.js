/* Kolmanskop walk, part 4: the buildings of the street, one by one.
   Shapes follow photographs of the real houses (see the notes in the page); their order along this street is ours. */
'use strict';

const TOWN = {};                               /* name -> {kit, shut: glass that is shown while the room behind is not drawn} */
const birth = s => 6.35 + s / 200 * 1.35;      /* the town rises from the railway up the street */
const mid = k => { const l = LOT[k]; return { x: (l[0] + l[1]) / 2, s: (l[2] + l[3]) / 2, w: l[3] - l[2], d: l[1] - l[0], y: streetY((l[2] + l[3]) / 2) }; };
function onStreet(name, build) {               /* local x runs along the street, local z points to it */
  const m = mid(name), left = m.x < 0, K = new Kit(40000); K.push(m.x, m.y, -m.s, left ? PI / 2 : -PI / 2);
  const t = { kit: K, m }; TOWN[name] = t; build(K, m.w, m.d, birth(m.s), rng(m.s * 31 | 0), t); K.pop(); return t;
}
const WIN = (x, y = 1.9, w = 1.05, h = 1.75, more = {}) => ({ x, y, w, h, ...more });
const row = (n, gap, x0, f) => Array.from({ length: n }, (_, i) => f(x0 + i * gap, i));

/* ---------- the openings of the rooms one can enter; the rooms use the same list ---------- */
const OPEN = {
  house: { f: [WIN(-9.0, 1.75, 1.15, 1.8), WIN(-6.1, 1.75, 1.15, 1.8), WIN(-2.3, 1.75, 1.15, 1.8), WIN(.9, 1.75, 1.15, 1.8), WIN(4.7, 1.75, 1.0, 1.8), { x: 7.6, y: HOUSE_FLOOR, w: 1.15, h: 2.35, type: 'hole' }],
    /* the south end, towards the railway: local x there runs along the depth of the house */
    l: [{ x: 2.9, y: HOUSE_FLOOR + .1, w: 2.0, h: 2.65, arch: .5, type: 'hole' }, WIN(-3.2, 1.75, 1.05, 1.8), WIN(-1.5, 5.5, .8, 1.2), WIN(1.5, 5.5, .8, 1.2)] },
  ice: { f: [WIN(-6.2, 1.9, 1.4, 2.1, { arch: .5 }), WIN(-3.6, 1.9, 1.4, 2.1, { arch: .5 }), { x: 0, y: 1.0, w: 2.4, h: 2.9, arch: .7, type: 'hole' }, WIN(3.6, 1.9, 1.4, 2.1, { arch: .5 }), WIN(6.2, 1.9, 1.4, 2.1, { arch: .5 })] },
  hall: { f: [WIN(-12.6, 2.2, 1.5, 3.1, { arch: .75 }), WIN(-9.6, 2.2, 1.5, 3.1, { arch: .75 }), { x: -6.4, y: .6, w: 1.9, h: 3.6, arch: .95, type: 'hole' }, WIN(-3.2, 2.2, 1.5, 3.1, { arch: .75 }), WIN(0, 2.2, 1.5, 3.1, { arch: .75 }), WIN(3.2, 2.2, 1.5, 3.1, { arch: .75 }), WIN(6.4, 2.2, 1.5, 3.1, { arch: .75 }), WIN(9.6, 2.2, 1.5, 3.1, { arch: .75 }), WIN(12.6, 2.2, 1.5, 3.1, { arch: .75 })],
    b: [{ x: -4, y: .6, w: 1.7, h: 2.6, type: 'hole' }, WIN(-11, 1.9, 1.2, 1.5), WIN(-8, 1.9, 1.2, 1.5), WIN(1.5, 1.9, 1.2, 1.5), WIN(5, 1.9, 1.2, 1.5), WIN(9, 1.9, 1.2, 1.5)] },
  wing: { f: [...row(12, 3.05, -19.8, x => WIN(x, WARD_Y + .85, 1.25, 2.15, { arch: .62 })), { x: 19.8, y: WARD_Y, w: 1.5, h: 3.1, arch: .75, type: 'hole' }] }
};
for (const k in OPEN) for (const f in OPEN[k]) for (const q of OPEN[k][f]) if (q.type == 'hole') q.trim = 'band';

/* ---------- the left side ---------- */
function buildHouse() { /* the house that the sand will take */
  onStreet('house', (K, w, d, t, r, me) => {
    me.shut = new Kit(); me.shut.M = K.M; const base = HOUSE_FLOOR - .05, h = 4.75, win = { nx: 2, ny: 2, transom: .62, nyTop: 1, broken: .8 }, g = gableLine(d, base, h, 4.1);
    shell(K, { w, d, h, base, t0: t, dt: 1.3, r_: r, col: CREAM, trim: 'key', f: OPEN.house.f, l: OPEN.house.l, r: [WIN(-3, 1.75), WIN(3, 1.75), WIN(-1.5, 5.5, .8, 1.2), WIN(1.5, 5.5, .8, 1.2)], b: row(5, 4.2, -8.4, x => WIN(x, 1.75)), gl: g, gr: g, top: 4.1, win, panes: me.shut, back: false });
    const T = t + .9; gableRoof(K, w, d, h, 4.1, { t: T, along: 'x', r, col: REDIRON, ruin: .35, ruinF: .8, from: 23.3, to: 25.2, over: .55 }); chimney(K, 2, -1.2, h + 2.6, 2.1, T); chimney(K, -7, -1.2, h + 2.6, 2.1, T);
    /* porch: stone piers, a red tin roof and a wooden rail */
    const z = d / 2, px = 7.6, c = '#c9b58e'; K.drop(t + .3, FOREVER, .6).box(px, -1.4, z + 1.05, 2.9, 1.4 + base, 2.0, STONE, 6).box(px, base - .02, z + 1.05, 3.0, .08, 2.1, '#b7a27a', 5);
    steps(K, px, z + 2.05, 1.7, 6, base, t + .4); for (const u of [-1, 1]) { K.drop(t + .5, FOREVER, .8).box(px + u * 1.35, base, z + 1.95, .16, 2.55, .16, c, 9).box(px + u * 1.35, base, z + .1, .12, 2.55, .12, c, 9).box(px + u * 1.35, base + 2.35, z + 1.95, .5, .1, .14, c, 9); railing(K, [px + u * 1.35, z + .1], [px + u * 1.35, z + 1.95], base, .95, t + .6, c); }
    K.drop(t + .5, FOREVER, .8).beam([px - 1.5, base + 2.6, z + 1.95], [px + 1.5, base + 2.6, z + 1.95], .12, .14, c, 9); slope(K, [px - 1.7, base + 2.55, z + 2.3], [px + 1.7, base + 2.55, z + 2.3], [px + 1.7, base + 3.25, z], [px - 1.7, base + 3.25, z], { t: t + .7, r, col: REDIRON, ruin: .5, dt: .1 });
    /* the front door, which will jam */
    K.drop(t + .8, FOREVER, .8); for (const u of [-1, 1]) K.box(px + u * .55, HOUSE_FLOOR, z - .16, .08, 2.3, .14, SASH, 7); K.box(px, HOUSE_FLOOR + 2.27, z - .16, 1.15, .08, .14, SASH, 7);
    downpipe(K, -w / 2 + .3, z + .12, h, T); downpipe(K, w / 2 - .3, z + .12, h, T); scaffold(K, w - 2, h, z + .1, t + .12, t + 1.15);
    K.push(-w / 2, 0, 0, -PI / 2); scaffold(K, d, h + 2, .1, t + .2, t + 1.2); K.pop();
    crate(K, -4, z + 3.0, 1.5, 1.1, .9, .3, t - .3, t + .8, 1); crate(K, -1.6, z + 2.6, 1.0, .8, .8, -.2, t - .2, t + .9); crate(K, -2.3, z + 3.6, 1.3, .6, .9, .7, t - .25, t + .6, 1);
    /* window frames lean on the crates until they are lifted in */
    for (let i = 0; i < 3; i++) { K.push(.2 + i * .25, 0, z + 2.3 + i * .12, .1, -.28); windowIn(K, { x: 0, y: 0, w: 1.0, h: 1.7 }, { nx: 2, ny: 3, t: t - .1, gone: t + .55 + i * .05, r: () => .9, back: false, sill: 0, z: 0, panes: new Kit(50) }); K.pop(); }
  });
}
function buildIce() {
  onStreet('ice', (K, w, d, t, r, me) => {
    me.shut = new Kit(); me.shut.M = K.M; const h = 5.0, top = curvedGable(w, .95, h, 2.0, .34), win = { nx: 4, ny: 3, broken: .7 };
    shell(K, { w, d, h, base: .95, t0: t, dt: 1.3, r_: r, col: LIME, trim: 'band', trimCol: '#d9c49c', f: OPEN.ice.f, gf: top, l: row(3, 3.6, -3.6, x => WIN(x, 2.2, 1.2, 1.5)), r: row(3, 3.6, -3.6, x => WIN(x, 2.2, 1.2, 1.5)), win, panes: me.shut, back: false, quoin: BRICKY, top: 1.4 });
    coping(K, top, 0 + d / 2, t + .8); const T = t + .85; K.push(0, 0, -.25); gableRoof(K, w, d - .5, h - .1, 1.7, { t: T, along: 'z', r, col: ZINC, ruin: .35, over: .35 }); K.pop();
    sign(K.drop(t + 1.05, FOREVER, .5), 'EISFABRIK', 0, h + .28, d / 2 + .03, .52, '#3c5a66');
    /* loading platform for the ice tram */
    K.drop(t + .4, FOREVER, .6).box(0, -1.4, d / 2 + .75, 7.5, 2.32, 1.5, STONE, 6).box(0, .9, d / 2 + .78, 7.7, .12, 1.62, '#bfae8a', 5); steps(K, 4.5, d / 2 + .1, 1.3, 5, .92, t + .5); K.push(-3.75, 0, d / 2 + .75, -PI / 2); steps(K, 0, 0, 1.2, 5, .92, t + .5); K.pop();
    for (const u of [-3.4, 0, 3.4]) K.drop(t + .7, FOREVER, .8).beam([u, 4.05, d / 2 + .02], [u, 4.35, d / 2 + 1.9], .08, .1, TIMBER); slope(K, [-3.9, 4.1, d / 2 + 2.05], [3.9, 4.1, d / 2 + 2.05], [3.9, 4.6, d / 2 + .02], [-3.9, 4.6, d / 2 + .02], { t: t + .8, r, col: ZINC, ruin: .5, dt: .1 });
    /* chimney, and a cooling tower of wooden slats on the roof */
    K.drop(t + .7, FOREVER, 1).tube(-5.5, 5.0, -4.5, .60, .42, 8.5, '#b06a48', 22, 14).tube(-5.5, 13.1, -4.5, .5, .52, .4, '#9c5a3c', 22, 14); const cx = 4, cz = -3.2; for (const a of [-1, 1]) for (const b of [-1, 1]) K.drop(t + 1, FOREVER, 1).box(cx + a * 1.3, h + .2, cz + b * 1.1, .14, 4.2, .14, TIMBER, 9); for (let i = 0; i < 11; i++) for (const q of [-1, 1]) { const gone = r() < .5 ? lerp(21, 24, r()) : FOREVER; K.drop(t + 1 + i * .01, gone, 1).box(cx, h + 1.5 + i * .26, cz + q * 1.17, 2.8, .18, .03, '#9a7c56', 9, 0, q * .35).box(cx + q * 1.37, h + 1.5 + i * .26, cz, .03, .18, 2.3, '#9a7c56', 9, 0, 0, -q * .35); }
    K.drop(t + 1, 23, .8).rod([3.1, h + .5, 1], [3.1, h + 1.7, 1], .06, '#8a8f8a').rod([3.1, h + 1.7, 1], [3.1, h + 1.7, -2.2], .06, '#8a8f8a'); scaffold(K, w, h, d / 2 + 1.6, t + .12, t + 1.15); crate(K, 6.6, d / 2 + 2.6, 1.6, 1.3, 1.1, .2, t - .2, t + .9, 1);
  });
}
function buildShops() { /* butcher, and the store with its big windows */
  onStreet('shops', (K, w, d, t, r) => {
    const h = 4.5, base = .55, a = curvedGable(8, base, h, 2.2, .3).map(p => [p[0] - 4.2, p[1]]), b = [[.1, base], [w / 2, base], [w / 2, h + .9], [.1, h + .9]], out = [...a.slice(0, 1), [w / 2, base], [w / 2, h + 1], [-.2, h + 1], ...a.slice(2)];
    const big = (x, ww) => WIN(x, 1.2, ww, 2.35, { win: { nx: 3, ny: 1, transom: .72, nyTop: 1, lit: true, broken: .9 } }), door = (x, col) => ({ x, y: base, w: 1.15, h: 2.95, type: 'door', door: { fan: 1, col } });
    shell(K, { w, d, h, base, t0: t, dt: 1.3, r_: r, col: ROSE, trim: 'band', gf: out, f: [big(-6.4, 2.1), door(-4.2, '#6a4433'), big(-2, 2.1), big(2.4, 2.5), door(4.5, '#3f5f5a'), big(6.7, 2.3)], l: row(3, 3, -3, x => WIN(x, 1.8)), r: row(3, 3, -3, x => WIN(x, 1.8)), b: row(4, 4, -6, x => WIN(x, 1.8)), top: 2, win: { nx: 2, ny: 3, broken: .6 } });
    coping(K, a, d / 2, t + .85); K.drop(t + .85, FOREVER, .5).box(4.2, h + .98, d / 2 - .1, 8.6, .12, .45, TRIM, 5); K.push(0, 0, -.4); gableRoof(K, w, d - .8, h - .2, 1.5, { t: t + .8, along: 'z', r, ruin: .45, over: .3 }); K.pop();
    sign(K.drop(t + 1.1, FOREVER, .4), 'FLEISCHEREI', -4.2, h - .15, d / 2 + .03, .42, '#6b2e24'); sign(K, 'KAUFHAUS', 4.4, h + .05, d / 2 + .03, .5, '#2f4b4a');
    for (const [x, n, c] of [[-4.2, 7.2, '#e7dcc0'], [4.5, 7.4, '#dfd6bf']]) { /* striped awnings of the good years */
      for (let i = 0; i < 12; i++) { const u0 = x - n / 2 + i * n / 12, u1 = u0 + n / 12, k = i % 2 ? c : x < 0 ? '#9a4a3a' : '#4f7470'; K.drop(t + 1.2, lerp(17.3, 18.2, r()), .6).quad([u0, 2.95, d / 2 + 1.55], [u1, 2.95, d / 2 + 1.55], [u1, 3.7, d / 2 + .05], [u0, 3.7, d / 2 + .05], k, 11).quad([u0, 2.72, d / 2 + 1.55], [u1, 2.72, d / 2 + 1.55], [u1, 2.95, d / 2 + 1.55], [u0, 2.95, d / 2 + 1.55], k, 11); } for (const u of [-1, 1]) K.drop(t + 1.2, 23, .6).rod([x + u * n / 2, 2.95, d / 2 + 1.5], [x + u * n / 2, 2.6, d / 2 + .03], .02, '#55504a'); }
    steps(K, -4.2, d / 2, 1.5, 3, base, t + .5); steps(K, 4.5, d / 2, 1.5, 3, base, t + .5);
    /* butcher's hooks and goods in the windows */
    K.drop(t + 1.1, 17.9, .3); for (const x of [-7, -6.4, -5.8, -2.5, -1.9, -1.4]) K.rod([x, 3.1, d / 2 - .5], [x, 2.85, d / 2 - .5], .01, '#77736a').ball(x, 2.5, d / 2 - .5, .09, .36, .08, '#a8664e', 14, 1); for (let i = 0; i < 9; i++) K.tube(1.5 + i * .23, 1.25, d / 2 - .55, .07, .06, .26 + .1 * (i % 3), ['#54704f', '#a5763a', '#7a3c34', '#c9b98d'][i % 4], 14, 8).box(5.9 + i * .2, 1.25, d / 2 - .55, .16, .2 + .1 * ((i * 7) % 3), .16, ['#3f5f6a', '#b08a4a', '#8a4436'][i % 3], 24);
    scaffold(K, w, h, d / 2 + .1, t + .12, t + 1.15); crate(K, 2.5, d / 2 + 2.2, 1.4, 1, 1, .2, t - .2, t + 1); crate(K, .6, d / 2 + 2.6, 1.1, .8, .8, -.3, t - .2, t + .8, 1); chimney(K, -6, -3, h + .6, 1.8, t + 1);
  });
}
function buildTower(name, col, roofCol, mirror = 1) { /* after the house in photograph 04: a hipped roof and a tall front with a round top */
  onStreet(name, (K, w, d, t, r) => {
    const base = 1.0, h = 7.4, m = mirror, bx = -m * w * .24, bw = w * .46, lim = { nx: 2, ny: 3, broken: .7 }, big = { nx: 2, ny: 2, transom: .62, nyTop: 2, broken: .8 };
    const f = [WIN(m * w * .27, 1.7, 1.5, 2.0, { arch: .45, win: { nx: 4, ny: 3 } }), WIN(m * w * .18, 5.0, .9, 1.55), WIN(m * w * .36, 5.0, .9, 1.55)];
    shell(K, { w, d, h, base, t0: t, dt: 1.35, r_: r, col, trim: 'band', win: lim, f, l: [WIN(-2.6, 1.7), WIN(2.6, 1.7), WIN(-2.6, 5), WIN(2.6, 5)], r: [WIN(-2.6, 1.7), WIN(2.6, 1.7), WIN(-2.6, 5), WIN(2.6, 5)], b: row(3, 3.6, -3.6, x => WIN(x, 1.7)) });
    hipRoof(K, w, d, h, 2.9, { t: t + .9, r, col: roofCol, ruin: .28 });
    /* the front bay */
    const top = curvedGable(bw, base, h + .5, 1.9, .3); K.push(bx, 0, d / 2 - .4); shell(K, { w: bw, d: 2.6, h: h + .5, base, t0: t + .05, dt: 1.3, r_: r, col, trim: 'key', gf: top, quoin: BRICKY, top: 1.6, win: big, f: [WIN(-bw * .2, 1.7, .95, 2.0, { arch: .4 }), WIN(bw * .2, 1.7, .95, 2.0, { arch: .4 }), WIN(-bw * .2, 5.0, .95, 1.7), WIN(bw * .2, 5.0, .95, 1.7), WIN(0, 7.75, .6, .75, { trim: 'band', win: { nx: 2, ny: 2 } })] });
    coping(K, top, 1.3, t + .95, BRICKY); K.drop(t + 1, FOREVER, .5).ball(0, h + .5 + 1.9 + .22, 1.2, .17, .17, .17, BRICKY, 5, 1); K.box(0, h - 2.55, 1.33, bw + .1, .12, .1, BRICKY, 22); gableRoof(K, bw - .2, 2.8, h + .3, 1.1, { t: t + .9, along: 'z', r, col: roofCol, over: .02 }); K.pop();
    /* balcony on two posts over the door */
    const px = m * w * .27, pz = d / 2; K.drop(t + .5, FOREVER, .7).box(px, 3.95, pz + 1.0, 5.0, .16, 2.0, '#c9b58e', 9); for (const u of [-2.35, 0, 2.35]) K.drop(t + .45, FOREVER, .8).box(px + u, base - .1, pz + 1.85, .15, 3.1, .15, TRIM, 9).box(px + u, 3.7, pz + 1.85, .6, .1, .12, TRIM, 9); railing(K, [px - 2.4, pz + 1.9], [px + 2.4, pz + 1.9], 4.1, .95, t + .8); for (const u of [-2.4, 2.4]) railing(K, [px + u, pz + .05], [px + u, pz + 1.9], 4.1, .95, t + .8);
    K.drop(t + .35, FOREVER, .6).box(px, -1.5, pz + 1.0, 5.1, 1.5 + base - .12, 2.1, STONE, 6).box(px, base - .14, pz + 1.0, 5.2, .1, 2.2, '#c0ad86', 5); steps(K, px, pz + 2.05, 1.9, 6, base - .06, t + .5); chimney(K, w * .2, -1, h + 1.9, 2.4, t + 1);
    /* low wall with a rail of pierced stone */
    for (let i = 0; i < 9; i++) { const x = bx - bw / 2 + .1 + i * bw / 8.5; K.drop(t + 1, r() < .3 ? lerp(21, 24, r()) : FOREVER, .4); baluster(K, x, -.05, pz + 2.9, .55, LIME); } K.drop(t + 1, FOREVER, .4).box(bx, -.7, pz + 2.9, bw + .2, .66, .3, STONE, 6).box(bx, .5, pz + 2.9, bw + .2, .1, .26, TRIM, 5);
    downpipe(K, m * (w / 2 - .2), pz + .12, h, t + 1); scaffold(K, w, h, pz + 1.4, t + .12, t + 1.2); crate(K, m * 3, pz + 3.9, 1.4, 1, .9, .4, t - .2, t + .9, 1); crate(K, m * 4.9, pz + 3.6, .9, .8, .9, .1, t - .2, t + .7);
  });
}
function buildVeranda(name, col, roofCol, m = 1) { /* after photograph 06: stone foot, half-hipped gable, glazed wooden veranda */
  onStreet(name, (K, w, d, t, r) => {
    const base = 1.35, h = 4.9, g = 4.3, cut = 1.25, out = [[-w / 2, base], [w / 2, base], [w / 2, h], [w / 2 * .29, h + g * .71], [-w / 2 * .29, h + g * .71], [-w / 2, h]], win = { nx: 2, ny: 2, transom: .62, nyTop: 1, broken: .75 }, up = { nx: 2, ny: 2 };
    shell(K, { w, d, h, base, t0: t, dt: 1.35, r_: r, col, trim: 'key', trimCol: '#c9a25a', gf: out, gb: out, top: 3, win, f: [WIN(-m * w * .37, 1.95), WIN(-m * w * .22, 1.95), WIN(-m * w * .04, 1.95), WIN(-m * w * .13, 5.35, 1, 1.75, { win: up }), WIN(m * w * .13, 5.35, 1, 1.75, { win: up }), { x: m * w * .26, y: base, w: 1.1, h: 2.5, type: 'door', door: { col: '#4f6a72' } }, WIN(-m * w * .1, -.1, .8, .8, { trim: 0, win: { nx: 3, ny: 1, sill: 0 } })], b: row(3, 4, -4, x => WIN(x, 1.95)), l: row(3, 3.3, -3.3, x => WIN(x, 1.95)), r: row(3, 3.3, -3.3, x => WIN(x, 1.95)) });
    /* roof with clipped gables */
    const X = w / 2 + .6, Z = d / 2 + .5, e = h - .5, y1 = h + g, xr = w / 2 * .29, yr = h + g * .71, zc = Z - 1.5, s = { t: t + .85, r, col: roofCol, ruin: .55 };
    slope(K, [X, e, Z], [X, e, -Z], [xr, yr, -Z], [xr, yr, Z], s); slope(K, [-X, e, -Z], [-X, e, Z], [-xr, yr, Z], [-xr, yr, -Z], { ...s, ruin: .25 }); slope(K, [xr, yr, Z], [xr, yr, -Z], [0, y1, -zc], [0, y1, zc], s); slope(K, [-xr, yr, -Z], [-xr, yr, Z], [0, y1, zc], [0, y1, -zc], s); slope(K, [-xr, yr, Z], [xr, yr, Z], [0, y1, zc], [0, y1, zc], { ...s, ruin: 0, col: REDIRON }); slope(K, [xr, yr, -Z], [-xr, yr, -Z], [0, y1, -zc], [0, y1, -zc], s);
    for (const u of [-1, 1]) K.drop(t + 1.1, FOREVER, 1).beam([u * X, e - .1, Z], [u * xr, yr - .1, Z], .06, .2, '#a08a68', 9); ridgeCap(K, [0, y1, -zc], [0, y1, zc], t + 1.2, roofCol); chimney(K, -2.5, -1, h + 2.2, 2.2, t + 1);
    /* veranda on stone piers */
    const vx = m * w * .27, vw = w * .42, vd = 2.3, z = d / 2, W = '#9c8158'; for (const u of [-1, 0, 1]) K.drop(t + .3, FOREVER, .7).box(vx + u * (vw / 2 - .25), -1.5, z + vd - .25, .5, 1.5 + base, .5, STONE, 6); K.drop(t + .4, FOREVER, .6).box(vx, base - .08, z + vd / 2, vw, .14, vd, W, 9);
    const wallOf = (x0, z0, x1, z1) => { const L = Math.hypot(x1 - x0, z1 - z0), ry = Math.atan2(-(z1 - z0), x1 - x0); K.push((x0 + x1) / 2, base, (z0 + z1) / 2, ry); const n = Math.round(L / 1.15); K.drop(t + .6, FOREVER, .8).box(0, 0, 0, L, .95, .05, W, 27).box(0, .93, 0, L, .08, .1, W, 9).box(0, 1.98, 0, L, .07, .09, W, 9).box(0, 2.5, 0, L, .12, .12, W, 9); for (let i = 0; i <= n; i++) K.box((i / n - .5) * L, 0, 0, .1, 2.55, .11, W, 9);
      for (let i = 0; i < n; i++) { const c = ((i + .5) / n - .5) * L, cw = L / n - .1; windowIn(K, { x: c, y: 1.0, w: cw, h: .98 }, { nx: 3, ny: 2, t: t + .8, r, back: false, sill: 0, z: 0, col: '#b89f72', broken: .85 }); windowIn(K, { x: c, y: 2.05, w: cw, h: .45 }, { nx: 5, ny: 2, t: t + .8, r, back: false, sill: 0, z: 0, col: '#b89f72', broken: .5 }); } K.pop(); };
    wallOf(vx - vw / 2, z + vd, vx + vw / 2, z + vd); wallOf(vx - vw / 2, z + .03, vx - vw / 2, z + vd); slope(K, [vx - vw / 2 - .25, base + 2.52, z + vd + .3], [vx + vw / 2 + .25, base + 2.52, z + vd + .3], [vx + vw / 2 + .25, base + 3.35, z], [vx - vw / 2 - .25, base + 3.35, z], { t: t + .9, r, col: REDIRON, ruin: .12, dt: .1 });
    K.push(vx + m * vw / 2, 0, z + vd / 2, m * PI / 2); steps(K, 0, 0, 1.3, 7, base, t + .5); K.pop(); scaffold(K, w, h + 1.5, z + vd + .2, t + .12, t + 1.2); crate(K, -m * 4, z + 3.4, 1.5, 1.1, 1, .3, t - .2, t + .9, 1); crate(K, -m * 2, z + 3.9, 1, .7, .8, -.4, t - .2, t + .7);
  });
}
function buildRow() { /* the long low row of photograph 05 */
  onStreet('row', (K, w, d, t, r) => {
    const h = 3.9, base = .5, f = []; for (let i = 0; i < 11; i++) { const x = -w / 2 + 1.7 + i * (w - 3.4) / 10; f.push(i % 3 == 1 ? { x, y: base, w: 1.05, h: 2.45, type: 'door', door: { col: ['#6a7f6a', '#7a5a42', '#5a6f7a', '#8a6a4a'][i >> 1 & 3], fan: 1 }, lit: i % 2 == 0 } : WIN(x, 1.5, 1.0, 1.55)); }
    shell(K, { w, d, h, base, t0: t, dt: 1.3, r_: r, col: GREY, trim: 'band', gl: gableLine(d, base, h, 1.7), gr: gableLine(d, base, h, 1.7), f, b: row(9, 3.6, -14.4, x => WIN(x, 1.5, .9, 1.3)), l: [WIN(-1.6, 1.5), WIN(1.6, 1.5)], r: [WIN(-1.6, 1.5), WIN(1.6, 1.5)], win: { nx: 2, ny: 3, broken: .6 } });
    gableRoof(K, w, d, h, 1.7, { t: t + .8, along: 'x', r, col: ZINC, ruin: .12, over: .45 }); for (const x of [-12, -4, 4, 12]) chimney(K, x, -.6, h + 1, 1.5, t + 1); for (const q of f) if (q.type == 'door') { steps(K, q.x, d / 2, 1.3, 3, base, t + .5); K.drop(t + 1, 23, .6).beam([q.x - .8, 3.25, d / 2 + .02], [q.x - .8, 3.05, d / 2 + .8], .05, .07, TIMBER).beam([q.x + .8, 3.25, d / 2 + .02], [q.x + .8, 3.05, d / 2 + .8], .05, .07, TIMBER); slope(K, [q.x - .95, 3.08, d / 2 + .95], [q.x + .95, 3.08, d / 2 + .95], [q.x + .95, 3.32, d / 2], [q.x - .95, 3.32, d / 2], { t: t + 1, r, col: REDIRON, ruin: .6, dt: .05 }); }
    scaffold(K, w, h, d / 2 + .1, t + .12, t + 1.1);
  });
}
/* ---------- the right side ---------- */
function buildStore() {
  onStreet('store', (K, w, d, t, r) => {
    const h = 4.4, base = .6, top = [[-w / 2, base], [w / 2, base], [w / 2, h + .5], [3.2, h + .5], [3.2, h + 1.15], ...arcPts(0, h + 1.15, 2.5, 0, PI, 12, .42), [-3.2, h + 1.15], [-3.2, h + .5], [-w / 2, h + .5]];
    shell(K, { w, d, h, base, t0: t, dt: 1.3, r_: r, col: SAGE, trim: 'band', gf: top, top: 2.2, f: [WIN(-5.8, 1.4, 1.3, 2.1, { arch: .4 }), WIN(-3.4, 1.4, 1.3, 2.1, { arch: .4 }), { x: 0, y: base, w: 1.7, h: 3.0, arch: .6, type: 'door', door: { col: '#57452f' } }, WIN(3.4, 1.4, 1.3, 2.1, { arch: .4 }), WIN(5.8, 1.4, 1.3, 2.1, { arch: .4 })], l: row(3, 3, -3, x => WIN(x, 1.7)), r: row(3, 3, -3, x => WIN(x, 1.7)), b: row(4, 3.4, -5.1, x => WIN(x, 1.7)), win: { nx: 3, ny: 3, broken: .6 }, quoin: 0 });
    coping(K, top, d / 2, t + .85); K.push(0, 0, -.4); gableRoof(K, w, d - .8, h - .2, 1.6, { t: t + .8, along: 'z', r, col: REDIRON, ruin: .5, over: .3 }); K.pop(); sign(K.drop(t + 1.1, FOREVER, .4), 'POST', 0, h + .62, d / 2 + .03, .62, '#4a3a2a');
    steps(K, 0, d / 2, 2.4, 4, base, t + .5); K.drop(t + 1.1, 18, .4).box(-2.1, 1.3, d / 2 + .1, .4, .6, .18, '#b08a2e', 10).box(-2.1, 1.72, d / 2 + .2, .22, .03, .02, '#2c2620', 10); scaffold(K, w, h, d / 2 + .1, t + .12, t + 1.1); crate(K, -4, d / 2 + 1.9, 1.5, 1.1, 1, .2, t - .2, t + .9, 1); crate(K, -5.9, d / 2 + 2.1, 1.1, .9, .9, -.2, t - .2, t + .8);
    K.drop(t + 1, 22, .7).rod([w / 2 - 1, h, 0], [w / 2 - 1, h + 5.2, 0], .05, '#8a7050', 9); K.box(w / 2 - 1, h + 4.6, 0, 1.3, .07, .07, '#8a7050', 9);
  });
}
function buildCube() { /* after photograph 09: a square house, arches below and a stone balcony above */
  onStreet('cube', (K, w, d, t, r) => {
    const base = .9, h = 7.2, bw = w * .5, z = d / 2, lim = { nx: 2, ny: 3, broken: .8 };
    shell(K, { w, d, h, base, t0: t, dt: 1.35, r_: r, col: OCHRE, trim: 'band', win: lim, quoin: 0, f: [WIN(-w * .38, 1.7), WIN(-w * .38, 4.9), WIN(w * .38, 1.7), WIN(w * .38, 4.9), { x: 0, y: 4.35, w: 1.5, h: 2.35, type: 'door', door: { col: '#7a5a42' } }, WIN(-2.1, 4.9, .9), WIN(2.1, 4.9, .9)], l: [WIN(-2.5, 1.7), WIN(2.5, 1.7), WIN(-2.5, 4.9), WIN(2.5, 4.9)], r: [WIN(-2.5, 1.7), WIN(2.5, 1.7), WIN(-2.5, 4.9), WIN(2.5, 4.9)], b: row(3, 4, -4, x => WIN(x, 1.7)) });
    K.drop(t + .6, FOREVER, .5); for (const [x, zz, ww, dd] of [[0, z + .03, w + .1, .08], [0, -z - .03, w + .1, .08], [w / 2 + .03, 0, .08, d], [-w / 2 - .03, 0, .08, d]]) K.box(x, 4.05, zz, ww, .16, dd, TRIM, 5);
    hipRoof(K, w, d, h, 2.5, { t: t + .9, r, col: ZINC, ruin: .1 }); K.push(0, 0, z + .95); shell(K, { w: bw, d: 1.9, h: 4.1, base, t0: t + .05, dt: 1.2, r_: r, col: OCHRE, trim: 'band', win: { nx: 4, ny: 3, broken: .9 }, f: [WIN(-bw * .24, 1.55, 1.7, 2.1, { arch: .8 }), WIN(bw * .24, 1.55, 1.7, 2.1, { arch: .8 })] });
    K.drop(t + .8, FOREVER, .5).box(0, 4.08, 0, bw + .35, .16, 2.2, TRIM, 5).box(0, 4.98, .88, bw + .2, .12, .24, TRIM, 5); for (const u of [-1, 0, 1]) K.box(u * bw / 2, 4.2, .88, .3, .95, .3, TRIM, 5); for (const u of [-1, 1]) K.box(u * bw / 2, 4.98, 0, .22, .12, 1.9, TRIM, 5); for (let i = 0; i < 20; i++) { const x = (i + .5) / 20 * bw - bw / 2; if (Math.abs(x) > .2 && Math.abs(x) < bw / 2 - .2) { K.drop(t + .9, r() < .2 ? lerp(21.5, 24, r()) : FOREVER, .4); baluster(K, x, 4.22, .88, .78, TRIM); } } for (const u of [-1, 1]) for (let i = 0; i < 5; i++) { K.drop(t + .9, FOREVER, .4); baluster(K, u * bw / 2, 4.22, -.7 + i * .3, .78, TRIM); } K.pop();
    K.push(-w / 2, 0, 1.5, -PI / 2); steps(K, 0, 0, 1.5, 6, base, t + .5); K.pop(); chimney(K, 2.5, -2, h + 1.4, 2, t + 1); for (const u of [-3, 3]) K.drop(t + 1.1, 24.2, .8).rod([u, h + 1.6, -1], [u, h + 5.8, -1], .03, '#6a655a', 10, 5); scaffold(K, w, h, z + 2.0, t + .12, t + 1.2); crate(K, 5, z + 3.2, 1.4, 1, .9, .3, t - .2, t + .8, 1);
    downpipe(K, -w / 2 + .25, z + .1, h, t + 1); downpipe(K, w / 2 - .25, z + .1, h, t + 1);
  });
}
function buildBakery() {
  onStreet('bakery', (K, w, d, t, r) => {
    const h = 4.3, base = .55, top = curvedGable(w, base, h, 2.5, .36);
    shell(K, { w, d, h, base, t0: t, dt: 1.3, r_: r, col: '#dfc79a', trim: 'band', gf: top, top: 2, quoin: BRICKY, f: [WIN(-5.2, 1.5, 1.4, 1.9, { arch: .4 }), WIN(-2.2, 1.2, 2.3, 2.3, { win: { nx: 3, ny: 1, transom: .72, nyTop: 1, lit: true } }), { x: .6, y: base, w: 1.15, h: 2.9, type: 'door', door: { fan: 1, col: '#8a5a3a' } }, WIN(3.0, 1.5, 1.4, 1.9, { arch: .4 }), WIN(5.5, 1.5, 1.4, 1.9, { arch: .4 }), WIN(0, 5.0, .8, .9, { win: { nx: 2, ny: 2 } })], l: [WIN(-2.4, 1.7), WIN(2.4, 1.7)], r: [WIN(-2.4, 1.7), WIN(2.4, 1.7)], b: row(3, 4, -4, x => WIN(x, 1.7)), win: { nx: 3, ny: 3, broken: .6 } });
    coping(K, top, d / 2, t + .85); K.push(0, 0, -.4); gableRoof(K, w, d - .8, h - .2, 1.9, { t: t + .8, along: 'z', r, col: ZINC, ruin: .4, over: .3 }); K.pop(); sign(K.drop(t + 1.1, FOREVER, .4), 'BÄCKEREI', 0, h + .0, d / 2 + .03, .48, '#5a3a24');
    K.drop(t + .8, FOREVER, 1).box(4.6, 2, -2.6, 1.2, 6.4, 1.2, '#b06a48', 22).box(4.6, 8.3, -2.6, 1.4, .16, 1.4, '#a05a3c', 22); steps(K, .6, d / 2, 1.5, 3, base, t + .5); K.drop(t + 1.1, 17.9, .3); for (let i = 0; i < 8; i++) K.ball(-3.1 + i * .26, 1.38, d / 2 - .5, .15, .08, .09, i % 2 ? '#b57a3e' : '#c78f4e', 14, 1);
    /* a golden pretzel over the door */
    K.drop(t + 1.15, 21.8, .4).rod([.6, 4.02, d / 2], [.6, 4.02, d / 2 + .8], .02, '#3a342c').ring(.49, 3.75, d / 2 + .7, .13, .032, '#c99a3e', 10, 0, .3, 14).ring(.71, 3.75, d / 2 + .7, .13, .032, '#c99a3e', 10, 0, -.3, 14).rod([.45, 3.62, d / 2 + .7], [.75, 3.62, d / 2 + .7], .03, '#c99a3e'); scaffold(K, w, h, d / 2 + .1, t + .12, t + 1.1); crate(K, -5.5, d / 2 + 2, 1.4, 1, 1, .2, t - .2, t + .8, 1);
  });
}
function buildHall() {
  onStreet('hall', (K, w, d, t, r, me) => {
    me.shut = new Kit(); me.shut.M = K.M; const base = .55, h = 6.4, low = 3.9, main = d - 4.2, z = d / 2, zi = z - main, win = { nx: 4, ny: 4, broken: .7, lit: true };
    const arch = curvedGable(11, base, h, 3.0, .3).map(p => [p[0] - 6.4, p[1]]), front = [[-w / 2, base], [w / 2, base], [w / 2, h], [-.9, h], ...arch.slice(3, -1), [-11.9, h], [-w / 2, h]];
    /* the tall part, with its front to the street */
    K.push(0, 0, z - main / 2); shell(K, { w, d: main, h, base, t0: t, dt: 1.4, r_: r, col: LIME, trim: 'band', trimCol: '#dcc08a', gf: front, top: 2.4, f: OPEN.hall.f, l: [WIN(-3, 2.2, 1.3, 2.6), WIN(3, 2.2, 1.3, 2.6)], r: [WIN(-3, 2.2, 1.3, 2.6), WIN(3, 2.2, 1.3, 2.6)], b: [{ x: 0, y: .56, w: 27, h: 2.94, type: 'hole', trim: 0 }, ...row(9, 3.1, -12.4, x => WIN(x, 4.75, 1.6, 1.05, { trim: 0, win: { nx: 4, ny: 1, sill: 0 } }))], win, panes: me.shut, back: false, quoin: '#d2a65c' });
    gableRoof(K, w, main, h, 2.6, { t: t + .9, along: 'x', r, col: ZINC, ruin: .2, over: .5 }); K.pop(); coping(K, arch, z, t + .95); K.drop(t + 1, FOREVER, .5).box(0, h - .1, z + .03, w + .1, .16, .1, TRIM, 5).box(-11.19, 1.98, z + .03, 7.62, .1, .08, TRIM, 5).box(4.79, 1.98, z + .03, 20.42, .1, .08, TRIM, 5);
    sign(K.drop(t + 1.1, FOREVER, .4), 'KASINO', -6.4, h + .25, z + .03, .68, '#6a4a2a');
    /* lower part behind: the skittle alley */
    K.push(0, 0, -z + 2.1); shell(K, { w, d: 4.2, h: low, base, t0: t + .05, dt: 1.3, r_: r, col: LIME, trim: 0, b: OPEN.hall.b, l: [WIN(0, 1.9, 1, 1.5)], r: [WIN(0, 1.9, 1, 1.5)], f: [{ x: 0, y: .56, w: 27, h: 2.94, type: 'hole', trim: 0 }], win: { ...win, nx: 3, ny: 3 }, panes: me.shut, back: false }); K.pop();
    slope(K, [w / 2 + .3, low - .15, -z - .5], [-w / 2 - .3, low - .15, -z - .5], [-w / 2 - .3, 4.75, -z + 4.2], [w / 2 + .3, 4.75, -z + 4.2], { t: t + .9, r, col: ZINC, ruin: .5 });
    steps(K, -6.4, z, 3.4, 3, .58, t + .5); K.push(4, 0, -z, PI); steps(K, 0, 0, 2.2, 3, .58, t + .5); K.pop(); for (const u of [-1, 1]) { K.drop(t + 1, FOREVER, .5).rod([-6.4 + u * 1.5, 3.0, z], [-6.4 + u * 1.5, 3.2, z + .5], .02, '#3a342c').ball(-6.4 + u * 1.5, 3.05, z + .5, .15, .19, .15, '#ffd99a', 8, 1); }
    /* the front doors stand open */
    K.drop(t + .8, FOREVER, .8); doorLeaf(K, -6.4 - .47, .62, z - .25, .93, 2.6, '#4f5f4a', 1.62, -1); doorLeaf(K, -6.4 + .47, .62, z - .25, .93, 2.6, '#4f5f4a', 1.5, 1); windowIn(K, { x: -6.4, y: 3.3, w: 1.9, h: .9, arch: .9 }, { z: z - .1, nx: 4, ny: 1, t: t + .8, r, back: false, sill: 0, broken: .6, panes: new Kit(60) }); K.drop(t + .8, FOREVER, .8); doorLeaf(K, 4 - .42, .62, -z + .25, .84, 2.5, '#4f5f4a', -1.6, -1, 0); doorLeaf(K, 4 + .42, .62, -z + .25, .84, 2.5, '#4f5f4a', -1.45, 1, 0);
    scaffold(K, w, h, z + .1, t + .12, t + 1.25); crate(K, 3, z + 2.4, 1.6, 1.2, 1, .2, t - .2, t + .9, 1); crate(K, 5.2, z + 2.2, 1.2, .9, 1, -.1, t - .2, t + 1); chimney(K, 10, -2, h + .4, 2.8, t + 1);
  });
}
/* ---------- the hospital at the end of the street ---------- */
function buildHospital() {
  const K = new Kit(60000), s0 = LOT.wing[2], y = streetY(214), r = rng(214), t = birth(188); TOWN.hospital = { kit: K, y, shut: new Kit() };
  const w = LOT.wing[1] - LOT.wing[0], d = LOT.wing[3] - LOT.wing[2], cx = (LOT.wing[0] + LOT.wing[1]) / 2, h = WARD_Y + 4.1, col = '#c3ad84', band = '#ecdcbb', win = { nx: 4, ny: 3, broken: .45, nyTop: 2 };
  K.push(cx, y, -(s0 + d / 2)); TOWN.hospital.shut.M = K.M;
  shell(K, { w, d, h, base: WARD_Y - .05, t0: t, dt: 1.4, r_: r, col, trim: 'band', trimCol: band, footKind: 3, footCol: col, f: OPEN.wing.f, b: row(12, 3.1, -17, x => WIN(x, WARD_Y + .9, 1.1, 1.7)), l: [WIN(0, WARD_Y + .85, 1.25, 2.15, { arch: .62 })], win, panes: TOWN.hospital.shut, back: false });
  const Z = d / 2; K.drop(t + .7, FOREVER, .5).box(-1.5, WARD_Y + 2.38, Z + .03, w - 4.5, .14, .07, band, 7).box(-1.5, WARD_Y + .62, Z + .035, w - 4.5, .14, .08, band, 7); for (let i = 0; i <= 12; i++) K.box(-21.3 + i * 3.05 - .02, WARD_Y, Z + .03, .2, 4.1, .07, band, 7);
  gableRoof(K, w, d, h, 1.7, { t: t + .9, along: 'x', r, col: ZINC, ruin: .12, over: .6, board: '#a08a68' }); for (let i = 0; i < 46; i++) K.drop(t + 1.0, FOREVER, .6).box(-w / 2 + .5 + i * .95, h - .42, Z + .3, .09, .13, .6, '#7d6648', 9); for (const x of [-16, -6, 4]) chimney(K, x, -1.5, h + 1, 1.5, t + 1.1);
  /* ten steps up to the arched door, with a sloping wall on each side */
  const dx = 19.8; K.drop(t + .4, FOREVER, .6).box(dx, -1.5, Z + .95, 3.0, 1.5 + WARD_Y - .02, 1.9, col, 3).box(dx, WARD_Y - .06, Z + .95, 3.0, .08, 1.95, '#c6b697', 5); steps(K, dx, Z + 1.9, 2.5, 10, WARD_Y - .02, t + .5, { run: .36, col: '#c2b291' });
  const side = (x, col2) => { const z0 = Z + 1.9, z1 = z0 + 3.8, a = WARD_Y + .95, b = .95, W = .3; K.drop(t + .6, FOREVER, .5); for (const u of [-1, 1]) K.quad([x + u * W / 2, -1.2, z0 - 1.9], [x + u * W / 2, -1.2, z1], [x + u * W / 2, b, z1], [x + u * W / 2, a, z0], col2, 3).tri([x + u * W / 2, -1.2, z0 - 1.9], [x + u * W / 2, a, z0], [x + u * W / 2, a, z0 - 1.9], col2, 3); K.beam([x, a + .06, z0], [x, b + .06, z1 + .05], W + .14, .14, band, 7).box(x, a, (Z + z0) / 2 + .0, W + .14, .14, 1.9, band, 7).box(x, -1.2, z1 + .02, W + .16, 1.2 + b + .1, .26, band, 7).quad([x - W / 2, -1.2, z1], [x + W / 2, -1.2, z1], [x + W / 2, b, z1], [x - W / 2, b, z1], col2, 3); }; side(dx - 1.5, col); side(dx + 1.5, col);
  /* the door stands open */
  K.drop(t + .9, FOREVER, .8); doorLeaf(K, dx - .37, WARD_Y + .02, Z - .25, .74, 2.3, '#5a3f2e', 1.6, -1); doorLeaf(K, dx + .37, WARD_Y + .02, Z - .25, .74, 2.3, '#5a3f2e', 1.45, 1); K.box(dx, WARD_Y + 2.32, Z - .2, 1.5, .08, .1, '#5a3f2e', 9); windowIn(K, { x: dx, y: WARD_Y + 2.38, w: 1.5, h: .74, arch: .7 }, { nx: 4, ny: 1, t: t + .9, r, back: false, sill: 0, col: '#8a7357', broken: .7, panes: new Kit(60), z: -.2 });
  K.drop(t + 1, FOREVER, .4).box(dx - 2.35, WARD_Y + 1.75, Z + .05, 1.45, .3, .05, '#6a3f26', 9); sign(K, 'KRANKENHAUS', dx - 2.35, WARD_Y + 1.82, Z + .09, .135, '#efe2c4');
  scaffold(K, w * .55, h, Z + .1, t + .12, t + 1.25); K.pop();
  /* the gabled block beside it */
  const G = LOT.gable, gw = G[1] - G[0], gd = G[3] - G[2]; K.push((G[0] + G[1]) / 2, y, -(G[2] + G[3]) / 2); const gg = gableLine(gw, WARD_Y - .05, h + .1, 2.3), a = x => WIN(x, WARD_Y + .85, 1.35, 2.3, { arch: .67 });
  shell(K, { w: gw, d: gd, h: h + .1, base: WARD_Y - .05, t0: t + .05, dt: 1.35, r_: r, col, trim: 'band', trimCol: band, footKind: 3, footCol: col, gf: gg, gb: gg, top: 2, f: [a(-2.5), a(2.5)], l: [a(2.6)], r: [a(-3), a(3)], win: { nx: 4, ny: 3, broken: .5 } });
  K.drop(t + .8, FOREVER, .5); for (const u of [-1, 1]) K.box(u * (gw / 2 - .18), WARD_Y, gd / 2 + .03, .36, 4.2, .07, band, 7); K.box(0, WARD_Y + 2.38, gd / 2 + .03, gw, .14, .07, band, 7).box(0, WARD_Y + .62, gd / 2 + .035, gw, .14, .08, band, 7).box(0, WARD_Y + 3.35, gd / 2 + .03, gw, .2, .07, band, 7);
  for (const u of [-.14, .14]) K.drop(t + 1, FOREVER, .4).rod([u, h + .35, gd / 2 + .06], [u, h + .95, gd / 2 + .06], .025, '#5f5a50').rod([u, h + .5, gd / 2 + .06], [u + .12, h + .42, gd / 2 + .06], .02, '#5f5a50').rod([u, h + .82, gd / 2 + .06], [u - .1, h + .9, gd / 2 + .06], .02, '#5f5a50');
  gableRoof(K, gw, gd, h + .1, 2.3, { t: t + .95, along: 'z', r, col: ZINC, ruin: .08, over: .65, board: '#a08a68' }); scaffold(K, gw, h, gd / 2 + .1, t + .12, t + 1.25); crate(K, 1, gd / 2 + 2.6, 1.5, 1.1, 1, .3, t - .2, t + .9, 1); K.pop();
}

/* ---------- the workers' huts at the edge, and the works beyond: same care, other materials ---------- */
function buildHuts() {
  const K = new Kit(40000), r = rng(95); TOWN.huts = { kit: K }; const t = 7.2, iron = ['#9a8f82', '#8c7668', '#a39a8c', '#86695a'];
  const rowOf = (x, s, n, ry, seed) => { const y = wide(x, s), q = rng(seed), c = 3.3, W = n * c, D = 4.2, h = 2.55; K.push(x, y, -s, ry);
    K.drop(t, FOREVER, .5).box(0, -.8, 0, W + .2, .95, D + .2, STONE, 6);
    for (let i = 0; i <= n; i++) for (const z of [-D / 2, 0, D / 2]) K.drop(t + .1 + i * .02, FOREVER, 1).box(-W / 2 + i * c, .1, z, .11, h + (z ? 0 : .75), .11, '#8f7248', 9); for (const z of [-D / 2, D / 2]) K.drop(t + .2, FOREVER, 1).box(0, h + .05, z, W, .1, .1, '#8f7248', 9);
    for (let i = 0; i < n; i++) { const cx = -W / 2 + (i + .5) * c, sheet = (a, b, y0, y1, z, rot) => { const m = Math.max(1, Math.round((b - a) / .82)); for (let j = 0; j < m; j++) { const u0 = lerp(a, b, j / m), u1 = lerp(a, b, (j + 1) / m), col = iron[q() * 4 | 0], go = q() < .35 ? lerp(20.5, 24, q()) : FOREVER; K.drop(t + .3 + i * .03 + j * .01, go, 1); rot ? K.quad([rot, y0, u0], [rot, y0, u1], [rot, y1, u1], [rot, y1, u0], col, 2) : K.quad([u0, y0, z], [u1, y0, z], [u1, y1, z], [u0, y1, z], col, 2); } };
      sheet(cx - c / 2, cx + c / 2, .12, h, -D / 2 - .05); sheet(cx - c / 2, cx - .15, .12, h, D / 2 + .05); sheet(cx + .8, cx + c / 2, .12, h, D / 2 + .05); sheet(cx - .15, cx + .8, 2.15, h, D / 2 + .05); if (!i) sheet(-D / 2, D / 2, .12, h, 0, -W / 2 - .05); if (i == n - 1) sheet(-D / 2, D / 2, .12, h, 0, W / 2 + .05);
      /* plank door, a small window with a shutter, a bunk seen through the door */
      K.drop(t + .5, FOREVER, .8); K.push(cx - .15, .12, D / 2 + .05, -(.3 + q() * 1.1)); for (let j = 0; j < 6; j++) K.box(.08 + j * .155, 0, 0, .145, 2.0, .035, j % 2 ? '#8a6f4c' : '#9a7d56', 9); K.box(.47, .35, -.03, .9, .1, .03, '#7a6040', 9).box(.47, 1.6, -.03, .9, .1, .03, '#7a6040', 9); K.pop();
      K.box(cx - 1.05, 1.15, D / 2 + .08, .6, .6, .05, '#7a6040', 9).box(cx - 1.05, 1.2, D / 2 + .1, .5, .5, .04, '#1a1714', 25).box(cx - .68, 1.13, D / 2 + .2, .5, .62, .03, '#9a7d56', 9, .7).box(cx + .9, .55, -D / 4, .8, .06, 1.9, '#8a6f4c', 9).box(cx + .9, .62, -D / 4, .76, .09, 1.8, ['#7d6f5c', '#6a5a58', '#5f665c'][i % 3], 13); }
    slope(K, [-W / 2 - .2, h - .0, D / 2 + .45], [W / 2 + .2, h - .0, D / 2 + .45], [W / 2 + .2, h + .85, 0], [-W / 2 - .2, h + .85, 0], { t: t + .5, r: q, col: '#8f8376', ruin: .6 }); slope(K, [W / 2 + .2, h, -D / 2 - .45], [-W / 2 - .2, h, -D / 2 - .45], [-W / 2 - .2, h + .85, 0], [W / 2 + .2, h + .85, 0], { t: t + .5, r: q, col: '#86786a', ruin: .6 });
    for (let i = 0; i < n * 2; i++) K.drop(t + .8, 21, .4).ball(-W / 2 + q() * W, h + .55, (q() - .5) * 2.2, .16, .1, .14, '#8d8271', 5, 0); K.pop(); };
  rowOf(66, 104, 6, -PI / 2, 1); rowOf(66, 133, 6, -PI / 2, 2); rowOf(84, 104, 6, PI / 2, 3); rowOf(84, 133, 6, PI / 2, 4);
  /* in the yard between them: cooking places, benches, washing, water barrels, a fence of wire */
  const at = (x, s) => wide(x, s); for (const [x, s] of [[74.5, 101], [76, 116], [74, 131]]) { const y = at(x, s); K.drop(t + .8, 20.3, .4); for (let i = 0; i < 7; i++) K.ball(x + .42 * Math.sin(i * .9), y + .06, -s + .42 * Math.cos(i * .9), .14, .1, .12, '#6a6256', 5, 0); K.turn(x, y + .16, -s, [[.02, 0], [.2, .04], [.25, .18], [.22, .3], [.25, .33]], '#26221e', 10, 12); for (let i = 0; i < 4; i++) K.rod([x + .4 * Math.sin(i * 1.6), y + .03, -s + .4 * Math.cos(i * 1.6)], [x, y + .12, -s], .03, '#4a3626', 9, 5); K.box(x + 1.4, y + .36, -s, .3, .06, 1.9, '#8f7248', 9).box(x + 1.4, y, -s - .7, .26, .36, .1, '#8f7248', 9).box(x + 1.4, y, -s + .7, .26, .36, .1, '#8f7248', 9); }
  for (const s of [109, 124]) { const y = at(75, s); K.drop(t + .8, 19.5, .5); for (const u of [-1, 1]) K.rod([75 + u * 3.4, y, -s], [75 + u * 3.4, y + 2.1, -s], .05, '#8a6f4c', 9); K.rod([71.6, y + 2, -s], [78.4, y + 2, -s], .008, '#3a342c'); for (let i = 0; i < 6; i++) K.quad([72.3 + i, y + 1.98, -s], [72.95 + i, y + 1.98, -s], [72.97 + i, y + 1.2 - .2 * (i % 2), -s + .05], [72.28 + i, y + 1.2 - .2 * (i % 2), -s + .05], ['#c9bfa6', '#7f8f96', '#a8866a', '#d8cfb8'][i % 4], 11); }
  for (const [x, s] of [[69.6, 118.5], [70.3, 118.2], [80.8, 118.6]]) { const y = at(x, s); K.drop(t + .8, FOREVER, .5).tube(x, y, -s, .3, .3, .9, '#6f5f50', 10, 14).ring(x, y + .3, -s, .305, .018, '#5a4a3c', 10, PI / 2).ring(x, y + .62, -s, .305, .018, '#5a4a3c', 10, PI / 2); }
  for (let i = 0; i < 26; i++) { const s = 88 + i * 2.4, y = at(58.5, s); if (s > 116 && s < 121) continue; K.drop(t + .9, r() < .4 ? lerp(20, 23, r()) : FOREVER, .6).rod([58.5, y - .3, -s], [58.5 + .06 * (i % 3 - 1), y + 1.5, -s], .045, '#7d6444', 9, 5); } for (const h of [.5, 1.0, 1.4]) for (const [a, b] of [[88, 116], [121, 148]]) for (let s = a; s < b; s += 2.4) K.drop(t + 1, lerp(20, 22, r()), .5).rod([58.5, at(58.5, s) + h, -s], [58.5, at(58.5, s + 2.4) + h, -s - 2.4], .007, '#4a443c', 10, 3);
  /* the works: a big iron shed, a chimney, a trestle */
  K.push(104, at(104, 62), -62, -.5); shell(K, { w: 22, d: 11, h: 8, base: .6, t0: t, dt: 1.2, r_: r, col: '#8a8178', kind: 2, trim: 0, gl: gableLine(11, .6, 8, 2.6), gr: gableLine(11, .6, 8, 2.6), f: row(6, 3.4, -8.5, x => WIN(x, 4.6, 2, 1.6, { win: { nx: 4, ny: 2, back: false } })), l: [WIN(0, 4.6, 2.4, 2.4)], r: [WIN(0, 4.6, 2.4, 2.4)], win: { nx: 3, ny: 3 } }); gableRoof(K, 22, 11, 8, 2.6, { t: t + .8, along: 'x', r, col: '#8a8178', ruin: .3 }); K.drop(t + .6, FOREVER, 1).tube(-14, 0, 0, 1.1, .7, 17, '#a5664a', 22, 14); for (let i = 0; i < 6; i++) { K.drop(t + .7, FOREVER, 1).beam([12 + i * 3, 0, -.9], [12 + i * 3, 6 - i * .8, -.6], .2, .2, '#7d6444').beam([12 + i * 3, 0, .9], [12 + i * 3, 6 - i * .8, .6], .2, .2, '#7d6444'); } K.beam([10, 6.6, 0], [28.5, 1.7, 0], 1.2, .15, '#8a6f4c'); K.pop();
}
/* ---------- small far houses ---------- */
function buildFar() {
  const K = new Kit(30000), r = rng(5); TOWN.far = { kit: K }; for (const [x, s, w, d, h, two] of [[-52, 64, 12, 8, 3.6], [-58, 110, 9, 9, 3.6], [-47, 150, 16, 7, 3.4], [-70, 178, 12, 9, 6.4], [-64, 30, 8, 7, 3.3], [44, 190, 14, 8, 3.5], [60, 215, 10, 9, 6.2], [40, 40, 11, 8, 3.4], [-36, 86, 9, 7, 3.3], [-96, 90, 14, 8, 3.6], [120, 180, 16, 8, 3.8]]) {
    const t = birth(s) + .1, a = r() * .5 - .25 + (r() < .5 ? PI / 2 : 0), q = rng(s * x | 0); K.push(x, wide(x, s) + .1, -s, a); shell(K, { w, d, h, base: .5, t0: t, dt: 1.2, r_: q, col: [GREY, CREAM, LIME, ROSE][r() * 4 | 0], trim: 0, ledge: 0, gl: gableLine(d, .5, h, 1.6), gr: gableLine(d, .5, h, 1.6), f: row(Math.floor(w / 3), 3, -(Math.floor(w / 3) - 1) * 1.5, (x, i) => i == 1 ? { x, y: .5, w: 1, h: 2.3, type: 'door', door: {} } : WIN(x, 1.4, 1, 1.5)), b: row(Math.floor(w / 3), 3, -(Math.floor(w / 3) - 1) * 1.5, x => WIN(x, 1.4, 1, 1.5)), l: [WIN(0, 1.4)], r: [WIN(0, 1.4)], win: { nx: 2, ny: 2, broken: .7 } }); gableRoof(K, w, d, h, 1.6, { t: t + .8, along: 'x', r: q, col: r() < .5 ? ZINC : REDIRON, ruin: r() * .5, every: 2 }); chimney(K, w * .2, 0, h + .9, 1.2, t + 1); K.pop(); }
  /* a water tank on the hill */
  K.push(-34, wide(-34, 236), -236); K.drop(7.4, FOREVER, 1); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; K.rod([Math.cos(a) * 2.2, 0, Math.sin(a) * 2.2], [Math.cos(a) * 1.9, 6, Math.sin(a) * 1.9], .12, '#7d6444', 9); } K.tube(0, 6, 0, 2.4, 2.4, 2.6, '#8a7464', 2, 20).turn(0, 8.6, 0, [[2.6, 0], [.05, 1]], REDIRON, 10, 20); K.pop();
}
/* the years of decay were planned on a shorter scale; here they are stretched to fit the walk */
function buildTown() { Kit.stretch = g => 20.5 + (g - 19.5) * 1.19; buildHouse(); buildIce(); buildShops(); buildTower('tower', CREAM, ZINC, 1); buildVeranda('veranda', '#e7d2a2', '#7f6f62', 1); buildRow(); buildStore(); buildCube(); buildBakery(); buildHall(); buildVeranda('villa', BLUEW, REDIRON, -1); buildTower('doctor', '#dcb79a', '#8f6a58', -1); buildHospital(); buildHuts(); buildFar(); Kit.stretch = null; }
