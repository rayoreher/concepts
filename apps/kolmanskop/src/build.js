/* Kolmanskop walk, part 3: how buildings are made. Walls with real openings, windows pane by pane,
   corrugated roofs sheet by sheet, and scaffolds. Every piece has a birth on the time axis, so the town assembles itself,
   and some have an end, so that it falls apart again. */
'use strict';

const LIME = '#e9dfc8', CREAM = '#e6d3ac', OCHRE = '#d9b06a', ROSE = '#d2a184', GREY = '#b9ab91', SAGE = '#aab398', BLUEW = '#a9b8b8';
const TRIM = '#f0e7d2', SASH = '#f1ead9', TIMBER = '#8a6a47', DARKWOOD = '#5b4330', ZINC = '#a3a8a2', REDIRON = '#8a4636', STONE = '#b3a88f', BRICKY = '#c89448';
const RUIN = [21.4, 24.6];                     /* when things fall off, on the time axis */

/* ---------- openings ---------- an opening: {x: middle, y: foot, w, h, arch: rise of the arch} */
const topOf = (o, x) => o.arch ? o.y + o.h - o.arch + o.arch * Math.sqrt(Math.max(0, 1 - Math.pow((x - o.x) / (o.w / 2), 2))) : o.y + o.h;
const halfAt = (o, y) => { const sp = o.y + o.h - (o.arch || 0); return y <= sp || !o.arch ? o.w / 2 : o.w / 2 * Math.sqrt(Math.max(0, 1 - Math.pow((y - sp) / o.arch, 2))); };
function holePts(o, grow = 0, n = 12) {
  const a = o.x - o.w / 2 - grow, b = o.x + o.w / 2 + grow, y = o.y - grow, sp = o.y + o.h - (o.arch || 0);
  if (!o.arch) return [[a, y], [b, y], [b, o.y + o.h + grow], [a, o.y + o.h + grow]];
  const r = [[a, y], [b, y]]; for (let i = 0; i <= n; i++) { const t = i / n * PI; r.push([o.x + (o.w / 2 + grow) * Math.cos(t), sp + (o.arch + grow) * Math.sin(t)]); } return r;
}
/* a wall: outline with holes, and the depth of the wall at each hole */
function wall(K, out, ops, col, kind, rise, o = {}) {
  const z = o.z || 0, t = o.thick ?? .32; K.along((x, y) => rise(y));
  K.sheet(out, ops.map(q => holePts(q)), z, col, kind);
  for (const q of ops) { const P = holePts(q); for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length]; K.quad([a[0], a[1], z], [a[0], a[1], z - t], [b[0], b[1], z - t], [b[0], b[1], z], o.reveal || TRIM, 7); } }
  return K;
}
/* a raised band round an opening */
function surround(K, q, wide, z, col, kind = 7, foot = true) {
  const A = holePts(q), B = holePts(q, wide), n = A.length; for (let i = foot ? 0 : 1; i < n; i++) { const j = (i + 1) % n;
    K.quad([A[i][0], A[i][1], z], [B[i][0], B[i][1], z], [B[j][0], B[j][1], z], [A[j][0], A[j][1], z], col, kind).quad([B[i][0], B[i][1], z], [B[i][0], B[i][1], z - .08], [B[j][0], B[j][1], z - .08], [B[j][0], B[j][1], z], col, kind); }
}
/* yellow brick or cut stone blocks at the corners of a window, as on the real houses */
function keyed(K, q, z, col, kind = 22) { const a = q.w / 2; for (const u of [-1, 1]) { K.box(q.x + u * (a + .13), q.y + q.h - .28, z, .30, .34, .1, col, kind).box(q.x + u * (a + .24), q.y + q.h - .62, z, .46, .2, .1, col, kind).box(q.x + u * (a + .10), q.y + .02, z, .2, .32, .1, col, kind); } K.box(q.x, q.y + q.h + .02, z, q.w + .5, .2, .1, col, kind).box(q.x, q.y + q.h + .02, z + .03, .24, .32, .1, col, kind); }

/* ---------- a window ----------
   s: {nx, ny, t: birth, col, broken: share of panes that will break, r: random, panes: kit for the glass, back: a dark room behind} */
function windowIn(K, q, s) {
  const r = s.r, col = s.col || SASH, z = s.z ?? -.15, G = s.panes || K, t = s.t, f = .06, L = q.x - q.w / 2, R = q.x + q.w / 2, sp = q.y + q.h - (q.arch || 0), nx = s.nx || 2, ny = s.ny || 3;
  K.drop(t, s.gone ?? FOREVER, .7);
  for (const u of [L + f / 2, R - f / 2]) K.box(u, q.y, z, f, sp - q.y, .09, col, 7);
  K.box(q.x, q.y, z, q.w, f, .1, col, 7);
  if (q.arch) { const P = holePts(q, 0, 14).slice(2), I = holePts({ ...q, w: q.w - f * 2, h: q.h - f, arch: q.arch - f }, 0, 14).slice(2); for (let i = 0; i < P.length - 1; i++) K.quad([I[i][0], I[i][1], z + .045], [P[i][0], P[i][1], z + .045], [P[i + 1][0], P[i + 1][1], z + .045], [I[i + 1][0], I[i + 1][1], z + .045], col, 7).quad([I[i][0], I[i][1], z + .045], [I[i + 1][0], I[i + 1][1], z + .045], [I[i + 1][0], I[i + 1][1], z - .045], [I[i][0], I[i][1], z - .045], col, 7); }
  else K.box(q.x, sp - f, z, q.w, f, .09, col, 7);
  const tr = s.transom ? q.y + q.h * s.transom : 0;                           /* a strong bar with small panes above it */
  const xs = [], ys = []; for (let i = 0; i <= nx; i++) xs.push(lerp(L + f, R - f, i / nx)); const y0 = q.y + f, y1 = q.y + q.h - (q.arch ? 0 : f);
  if (tr) { const a = s.nyTop || 2; for (let j = 0; j < ny; j++) ys.push(lerp(y0, tr, j / ny)); for (let j = 0; j <= a; j++) ys.push(lerp(tr, y1, j / a)); } else for (let j = 0; j <= ny; j++) ys.push(lerp(y0, y1, j / ny));
  for (let i = 1; i < nx; i++) { const mid = nx % 2 == 0 && i == nx / 2, top = topOf(q, xs[i]) - .02; K.box(xs[i], y0, z, mid ? .075 : .026, top - y0, mid ? .08 : .05, col, 7); }
  for (let j = 1; j < ys.length - 1; j++) { const big = tr && Math.abs(ys[j] - tr) < .01, h = halfAt(q, ys[j]) * 2 - .04; K.box(q.x, ys[j] - (big ? .04 : .013), z, h, big ? .08 : .026, big ? .09 : .05, col, 7); }
  /* panes */
  const lit = s.lit ? colour('#ffffff') : colour('#000000');
  for (let j = 0; j < ys.length - 1; j++) for (let i = 0; i < nx; i++) {
    const a = xs[i], b = xs[i + 1], lo = ys[j], hi = ys[j + 1], gone = r() < (s.broken ?? .5) ? lerp(RUIN[0], RUIN[1], r()) : FOREVER, T = x => Math.min(hi, topOf(q, x) - .03); if (T(a) <= lo && T(b) <= lo) continue;
    G.drop(t, gone, .7); const zz = z + (r() - .5) * .012, m = (a + b) / 2;
    if (q.arch && hi > sp) { const P = [[a, lo], [b, lo], [b, Math.max(lo, T(b))], [m, Math.max(lo, T(m))], [a, Math.max(lo, T(a))]]; for (let k = 1; k < 4; k++) G.tri([P[0][0], P[0][1], zz], [P[k][0], P[k][1], zz], [P[k + 1][0], P[k + 1][1], zz], lit, 4); }
    else G.quad([a, lo, zz], [b, lo, zz], [b, hi, zz], [a, hi, zz], lit, 4); }
  if (s.sill !== 0) { K.drop(t, FOREVER, .5); K.box(q.x, q.y - .09, .05, q.w + .3, .09, .26, s.sillCol || TRIM, 5); }
  if (s.back !== false) { G.drop(t - .05, FOREVER, .01); const A = q.w / 2 + .35, c = s.backCol || '#4b4a42'; G.quad([q.x - A, q.y - .4, -1.1], [q.x + A, q.y - .4, -1.1], [q.x + A, q.y + q.h + .3, -1.1], [q.x - A, q.y + q.h + .3, -1.1], c, 25);
    if (r() < .6) for (const u of [-1, 1]) for (let i = 0; i < 3; i++) G.drop(t, lerp(20.3, 22, r()), .5).box(q.x + u * (q.w / 2 - .07 - i * .07), q.y + .1, z - .12 - (i % 2) * .03, .08, q.h - .25, .015, '#e5dcc6', 11); }
}
/* ---------- a door ---------- leaves: 1 or 2. open: angle */
function doorLeaf(K, x, y, z, w, h, col, open, hinge, glass = .36) {
  K.push(x + hinge * w / 2, y, z, hinge * -open); const c = -hinge * w / 2, dk = tone(col, '#000', .22), lt = tone(col, '#fff', .12);
  for (const u of [-1, 1]) K.box(c + u * (w / 2 - .055), 0, 0, .11, h, .055, col, 9);
  const g = h * (1 - glass); K.box(c, 0, 0, w, .2, .055, col, 9).box(c, h - .12, 0, w, .12, .055, col, 9).box(c, g, 0, w, .1, .055, col, 9).box(c, g * .48, 0, w, .1, .055, col, 9);
  K.box(c, .2, 0, w - .2, g - .2, .025, dk, 9).box(c, .28, .016, w - .34, g * .48 - .36, .02, lt, 9).box(c, g * .48 + .18, .016, w - .34, g * .52 - .27, .02, lt, 9);
  if (glass) { K.box(c, g + .1, 0, .025, h - g - .2, .04, col, 9).box(c, lerp(g + .1, h - .12, .5), 0, w - .2, .025, .04, col, 9).quad([c - w / 2 + .1, g + .1, 0], [c + w / 2 - .1, g + .1, 0], [c + w / 2 - .1, h - .12, 0], [c - w / 2 + .1, h - .12, 0], '#000000', 4); }
  for (const q of [-1, 1]) K.rod([c - hinge * (w / 2 - .07), h * .47, q * .03], [c - hinge * (w / 2 - .07), h * .47, q * .075], .012, '#b08a42', 10).rod([c - hinge * (w / 2 - .07), h * .47, q * .075], [c - hinge * (w / 2 - .19), h * .47, q * .075], .011, '#b08a42', 10); for (const u of [.16, .84]) K.box(x ? c + hinge * (w / 2 - .0) : c + hinge * w / 2, h * u, .0, .03, .12, .07, '#4a4038', 10);
  K.pop();
}
function doorIn(K, q, s) {
  const z = s.z ?? -.16, H = q.h - (q.arch || 0), two = q.w > 1.3, w = (q.w - .16) / (two ? 2 : 1), lh = s.fan ? H * .80 : H - .08, col = s.col || '#5f7a66';
  K.drop(s.t, s.gone ?? FOREVER, 1); for (const u of [-1, 1]) K.box(q.x + u * (q.w / 2 - .04), q.y, z, .08, H, .12, SASH, 7); K.box(q.x, q.y + lh, z, q.w, .08, .12, SASH, 7);
  const ajar = s.open || [0, 0]; if (two) { doorLeaf(K, q.x - w / 2, q.y + .02, z, w, lh - .03, col, ajar[0], -1); doorLeaf(K, q.x + w / 2, q.y + .02, z, w, lh - .03, col, ajar[1], 1); } else doorLeaf(K, q.x, q.y + .02, z, w, lh - .03, col, ajar[0], s.hinge || -1);
  if (s.fan || q.arch) windowIn(K, { x: q.x, y: q.y + lh + .08, w: q.w, h: q.h - lh - .08, arch: q.arch }, { nx: 3, ny: 1, t: s.t, r: s.r, back: false, sill: 0, lit: s.lit, broken: .6, panes: s.panes });
  if (s.back !== false) { K.drop(s.t - .05, FOREVER, .01).quad([q.x - q.w, q.y - .1, -1.4], [q.x + q.w, q.y - .1, -1.4], [q.x + q.w, q.y + q.h + .3, -1.4], [q.x - q.w, q.y + q.h + .3, -1.4], '#4b4a42', 25); }
}
function steps(K, x, z, w, n, top, t, o = {}) { /* n steps that go down and out from height top */
  const run = o.run || .3, up = (top + .0) / n; for (let i = 0; i < n; i++) K.drop(t + i * .01, FOREVER, .6).box(x, -1.2, z + run * (i + .5), w, top - i * up + 1.2, run + .02, o.col || STONE, 5).box(x, top - i * up - .05, z + run * (i + .5) + .02, w + .06, .05, run + .03, tone(o.col || STONE, '#fff', .12), 5);
}

/* ---------- roofs ---------- a, b: eave from left to right as seen from outside; c, d: ridge, right then left */
function slope(K, a, b, c, d, s) {
  const r = s.r, L = Math.hypot(b[0] - a[0], b[2] - a[2]), R = Math.hypot(c[0] - b[0], c[1] - b[1], c[2] - b[2]), nx = Math.max(1, Math.round(L / .9)), ny = Math.max(1, Math.round(R / 2.3)), at = (u, v) => [0, 1, 2].map(i => lerp(lerp(a[i], b[i], u), lerp(d[i], c[i], u), v)), low = p => [p[0], p[1] - .11, p[2]];
  for (let i = 0; i <= nx; i += s.every || 1) { K.drop(s.t + i / nx * .12, r() < (s.ruin || 0) * .22 ? lerp(RUIN[0] + 1, RUIN[1], r()) : FOREVER, 1.4); K.beam(low(at(i / nx, -.03)), low(at(i / nx, 1)), .07, .14, '#9a7a52', 9); }
  for (let j = 1; j <= ny; j++) { K.drop(s.t + .1, FOREVER, 1); const v = (j - .5) / ny; K.beam([at(0, v)[0], at(0, v)[1] - .025, at(0, v)[2]], [at(1, v)[0], at(1, v)[1] - .025, at(1, v)[2]], .07, .05, '#9a7a52', 9); }
  for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) {
    const hole = s.hole ? s.hole(i / nx, j / ny) : 1, gone = r() < (s.ruin || 0) * hole ? lerp(s.from || RUIN[0], s.to || RUIN[1], r()) : FOREVER, u0 = i / nx, u1 = (i + 1.04) / nx, v0 = j / ny - (j ? .03 : .04), v1 = (j + 1) / ny, w = (r() - .5) * .018, up = p => [p[0], p[1] + .02 + j * .012 + w, p[2]];
    K.drop(s.t + .16 + (i / nx * .5 + j / ny * .5) * (s.dt || .3), gone, 1.6); K.quad(up(at(u0, v0)), up(at(Math.min(1, u1), v0)), up(at(Math.min(1, u1), v1)), up(at(u0, v1)), s.col || ZINC, 2); }
}
const ridgeCap = (K, a, b, t, col) => K.drop(t, lerp(23, 24.4, .5), 1.2).beam([a[0], a[1] + .05, a[2]], [b[0], b[1] + .05, b[2]], .3, .05, col || ZINC, 10);
/* gable roof over w (x) by d (z); along: direction of the ridge */
function gableRoof(K, w, d, y, h, s) {
  const o = s.over ?? .5, X = w / 2 + o, Z = d / 2 + o;
  if (s.along == 'x') { const dy = h / (d / 2) * o, e = y - dy; slope(K, [-X, e, Z], [X, e, Z], [X, y + h, 0], [-X, y + h, 0], { ...s, ruin: s.ruinF ?? s.ruin }); slope(K, [X, e, -Z], [-X, e, -Z], [-X, y + h, 0], [X, y + h, 0], s); ridgeCap(K, [-X, y + h, 0], [X, y + h, 0], s.t + .5, s.col);
    for (const u of [-1, 1]) for (const q of [-1, 1]) K.drop(s.t + .4, FOREVER, 1).beam([u * X, e - .1, q * Z], [u * X, y + h - .1, 0], .05, .22, s.board || TRIM, 9); for (const q of [-1, 1]) gutter(K, [-X, e - .06, q * (Z + .06)], [X, e - .06, q * (Z + .06)], s.t + .45); }
  else { const dy = h / (w / 2) * o, e = y - dy; slope(K, [X, e, Z], [X, e, -Z], [0, y + h, -Z], [0, y + h, Z], { ...s, ruin: s.ruinF ?? s.ruin }); slope(K, [-X, e, -Z], [-X, e, Z], [0, y + h, Z], [0, y + h, -Z], s); ridgeCap(K, [0, y + h, -Z], [0, y + h, Z], s.t + .5, s.col);
    for (const u of [-1, 1]) for (const q of [-1, 1]) K.drop(s.t + .4, FOREVER, 1).beam([q * X, e - .1, u * Z], [0, y + h - .1, u * Z], .05, .22, s.board || TRIM, 9); for (const q of [-1, 1]) gutter(K, [q * (X + .06), e - .06, -Z], [q * (X + .06), e - .06, Z], s.t + .45); }
}
function hipRoof(K, w, d, y, h, s) {
  const o = s.over ?? .55, X = w / 2 + o, Z = d / 2 + o, e = y - .12; const along = w >= d, k = Math.abs(w - d) / 2 + .15, P = along ? [k, y + h, 0] : [0, y + h, k], Q = along ? [-k, y + h, 0] : [0, y + h, -k];
  if (along) { slope(K, [-X, e, Z], [X, e, Z], P, Q, s); slope(K, [X, e, -Z], [-X, e, -Z], Q, P, s); slope(K, [X, e, Z], [X, e, -Z], P, P, s); slope(K, [-X, e, -Z], [-X, e, Z], Q, Q, s); }
  else { slope(K, [-X, e, Z], [X, e, Z], P, P, s); slope(K, [X, e, -Z], [-X, e, -Z], Q, Q, s); slope(K, [X, e, Z], [X, e, -Z], Q, P, s); slope(K, [-X, e, -Z], [-X, e, Z], P, Q, s); }
  for (const [u, v, R] of along ? [[1, 1, P], [1, -1, P], [-1, 1, Q], [-1, -1, Q]] : [[1, 1, P], [-1, 1, P], [1, -1, Q], [-1, -1, Q]]) K.drop(s.t + .5, 23.8, 1).beam([u * X, e + .05, v * Z], [R[0], R[1] + .06, R[2]], .26, .05, s.col || ZINC, 10);
  ridgeCap(K, P, Q, s.t + .5, s.col); for (const q of [-1, 1]) { gutter(K, [-X, e - .06, q * (Z + .06)], [X, e - .06, q * (Z + .06)], s.t + .45); K.drop(s.t + .4, FOREVER, 1).box(0, e - .16, q * (Z - .05), 2 * X, .18, .05, TRIM, 9).box(q * (X - .05), e - .16, 0, .05, .18, 2 * Z, TRIM, 9); }
}
const gutter = (K, a, b, t) => K.drop(t, 22.6, 1).rod(a, b, .06, '#7f857f', 10, 6);
const downpipe = (K, x, z, y, t) => { K.drop(t, 23.1, 1).rod([x, y, z], [x, -.2, z], .045, '#7f857f', 10, 6).rod([x, .1, z], [x, 0, z + .22], .045, '#7f857f', 10, 6); for (const k of [.25, .6, .9]) K.box(x, y * k, z - .04, .14, .03, .1, '#5a5a54', 10); };
function chimney(K, x, z, y, h, t) { K.drop(t, FOREVER, .8).box(x, y, z, .55, h, .55, '#b06a48', 22).box(x, y + h - .18, z, .7, .1, .7, '#b9a98a', 5).box(x, y + h, z, .62, .08, .62, '#b9a98a', 5).tube(x, y + h + .05, z, .13, .11, .32, '#8c5a42', 5, 10); }

/* ---------- scaffolds and crates: they come and go ---------- */
function scaffold(K, w, h, z, t0, t1) {
  const n = Math.max(2, Math.round(w / 2.2)), c = '#a98a5e', lv = Math.ceil(h / 1.9), out = (i, j) => t1 + .12 * (1 - j / lv) + .02 * i;
  for (let i = 0; i <= n; i++) { const x = (i / n - .5) * w; for (const q of [z + .35, z + 1.35]) K.drop(t0 + i * .012, t1 + .14, 1).rod([x + (i % 2) * .05, -1, q], [x, h + 1.5, q + .03], .05, c, 9, 6); for (let j = 1; j <= lv; j++) K.drop(t0 + .05 + j * .07, out(i, j), .8).rod([x, j * 1.85 - .1, z + .05], [x, j * 1.85 - .1, z + 1.6], .035, c, 9, 5); }
  for (let j = 1; j <= lv; j++) { const y = j * 1.85 - .02, t = t0 + .05 + j * .07; for (const q of [z + .35, z + 1.35]) K.drop(t, out(0, j), .8).rod([-w / 2 - .4, y - .1, q], [w / 2 + .4, y - .1 + .04, q], .04, c, 9, 5); for (let i = 0; i < n; i++) for (const q of [.55, .8, 1.05]) K.drop(t + .05, out(i, j), .6).box((i + .5) / n * w - w / 2, y, z + q, w / n + .2, .04, .22, i % 2 ? '#b89a6c' : '#a5875c', 9); K.drop(t + .06, out(0, j), .6).rod([-w / 2, y + .95, z + 1.38], [w / 2, y + .98, z + 1.38], .03, c, 9, 5); }
  for (let i = 0; i < n; i += 2) K.drop(t0 + .2, t1 + .1, .8).rod([(i / n - .5) * w, 0, z + 1.42], [((i + 1) / n - .5) * w, h * .9, z + 1.42], .035, c, 9, 5);
  const lx = w / 2 - .9; for (const u of [-.2, .2]) K.drop(t0 + .15, t1, .8).rod([lx + u, 0, z + 2.3], [lx + u, h * .62, z + 1.45], .03, '#8f7048', 9, 5); for (let i = 1; i < h * .62 / .3; i++) { const k = i * .3 / (h * .62); K.rod([lx - .2, i * .3, z + 2.3 - .85 * k], [lx + .2, i * .3, z + 2.3 - .85 * k], .018, '#8f7048', 9, 5); }
}
function crate(K, x, z, w, h, d, ry, t0, t1, open) {
  K.push(x, 0, z, ry); const c = '#b8935f', b = '#8f6d42'; K.drop(t0, t1, .8); const bottom = [[0, d / 2, w, .03], [0, -d / 2, w, .03]];
  for (const u of [-1, 1]) { for (let j = 0; j < 4; j++) K.box(0, j * h / 4 + .01, u * d / 2, w, h / 4 - .02, .025, j % 2 ? c : tone(c, '#000', .08), 9).box(u * w / 2, j * h / 4 + .01, 0, .025, h / 4 - .02, d, j % 2 ? tone(c, '#000', .06) : c, 9); for (const q of [-1, 1]) K.box(u * (w / 2 - .05), 0, q * (d / 2 + .025), .09, h, .03, b, 9); }
  K.box(0, .02, 0, w, .03, d, b, 9); if (open) { K.box(w * .1, .1, d * .72, w, .03, d, c, 9, .15, 1.05); for (let i = 0; i < 9; i++) K.ball((i * .37 % 1 - .5) * w * .8, h * .82, (i * .61 % 1 - .5) * d * .8, .13, .07, .12, '#d8bf7c', 13, 0); } else for (let i = 0; i < 4; i++) K.box((i - 1.5) * w / 4, h, 0, w / 4 - .02, .03, d, c, 9);
  K.pop();
}

/* ---------- letters made of strokes, for painted signs ---------- */
const FONT = { A: '0024 2440 1232', B: '0004 0434 3443 4332 3202 3241 4130 3000', C: '4314 1403 0301 0110 1041', D: '0004 0424 2443 4341 4120 2000', E: '0004 0444 0232 0040', F: '0004 0444 0232', G: '4434 1434 1403 0301 0110 1040 4042 4222', H: '0004 4044 0242', I: '2024', K: '0004 0244 1340', L: '0400 0040', N: '0004 0440 4044', O: '1434 3443 4341 4130 3010 1001 0103 0314', P: '0004 0434 3443 4332 3202', R: '0004 0434 3443 4332 3202 2240', S: '4334 3414 1403 0312 1232 3241 4130 3010 1001', T: '2024 0444', U: '0401 0110 1030 3041 4144', Z: '0444 4400 0040' };
function sign(K, text, x, y, z, size, col) {
  const chars = [...text], step = size * .92, w = (chars.length - 1) * step; chars.forEach((ch, i) => { const base = { 'Ä': 'A', 'Ö': 'O' }[ch] || ch, x0 = x - w / 2 + i * step; if (!FONT[base]) return;
    for (const st of FONT[base].split(' ')) { const [a, b, c, d] = [...st].map(n => n / 4), dx = (c - a) * size * .62, dy = (d - b) * size, L = Math.hypot(dx, dy) + size * .1; K.box(x0 + ((a + c) / 2 - .5) * size * .62, y + (b + d) / 2 * size - size * .065, z, L, size * .13, .025, col, 7, 0, 0, Math.atan2(dy, dx)); }
    if (base != ch) for (const u of [-.13, .13]) K.box(x0 + u * size, y + size * 1.1, z, size * .12, size * .12, .025, col, 7); });
}

/* ---------- a whole house shell ----------
   o: {w, d, h: height of the eaves, base: height of the stone foot, t0, dt, col, seed, f, b, l, r: openings of each side, gf, gb, gl, gr: outlines for gables} */
function shell(K, o) {
  const at = k => o.t0 + k * o.dt, low = -1.7, b = o.base ?? .8, wallRise = y => at(.14 + .42 * clamp((y - b) / (o.h - b + (o.top || 0)))), sides = [['f', 0, o.d / 2, 0, o.w], ['b', 0, -o.d / 2, PI, o.w], ['r', o.w / 2, 0, PI / 2, o.d], ['l', -o.w / 2, 0, -PI / 2, o.d]];
  for (const [n, x, z, ry, W] of sides) { const ops = o[n] || [], X = W / 2; K.push(x, 0, z, ry);
    const wallOps = ops.filter(q => q.y >= b - .01), lowOps = ops.filter(q => q.y < b - .01 && q.y + q.h > b);
    /* stone foot, a little proud of the wall */
    const cuts = ops.filter(q => q.y < b - .01); let u = -X - .07; K.along((x, y) => at(.14 * clamp((y + .6) / (b + .6))));
    K.sheet([[-X - .07, low], [X + .07, low], [X + .07, b], [-X - .07, b]], cuts.filter(q => q.y > low).map(q => holePts({ ...q, arch: 0, h: Math.min(q.h, b - q.y - .001) })), .07, o.footCol || STONE, o.footKind ?? 6);
    K.drop(at(.2), FOREVER, .3); if (o.ledge !== 0) { let a = -X - .1; const gaps = cuts.map(q => [q.x - q.w / 2, q.x + q.w / 2]).sort((p, q) => p[0] - q[0]); for (const g of [...gaps, [X + .1, 0]]) { if (g[0] - a > .05) K.box((a + g[0]) / 2, b - .03, .07, g[0] - a, .09, .12, o.ledgeCol || TRIM, 5); a = g[1]; } }
    /* the wall */
    const out = o['g' + n] || [[-X, b], [X, b], [X, o.h], [-X, o.h]];
    wall(K, out, [...wallOps, ...lowOps.map(q => ({ ...q, y: b + .0, h: q.h - (b - q.y) }))], o.col, o.kind ?? 3, wallRise, { reveal: o.reveal });
    ops.forEach((q, i) => { const r = o.r_, t = at(.56 + .2 * (i / Math.max(1, ops.length)) + .04 * r()), st = { ...o.win, ...q.win, r, t, panes: o.panes, back: o.back }; if (q.lit !== undefined) st.lit = q.lit; else st.lit = r() < .6 && !o.dark;
      if (q.type == 'hole') return; if (q.type == 'door') doorIn(K, q, { ...st, ...q.door }); else windowIn(K, q, st);
      K.drop(t, FOREVER, .4); const sr = q.trim ?? o.trim; if (sr == 'key') keyed(K, q, .03, o.trimCol || BRICKY); else if (sr == 'band') surround(K, q, .15, .035, o.trimCol || TRIM, 7, q.type != 'door'); });
    K.pop(); }
  /* corner stones */
  if (o.quoin) for (const u of [-1, 1]) for (const v of [-1, 1]) for (let y = b + .1, i = 0; y < o.h - .3; y += .34, i++) { K.drop(at(.2 + .36 * y / o.h), FOREVER, .5).box(u * (o.w / 2 - (i % 2 ? .12 : .2)), y, v * (o.d / 2 + .012), i % 2 ? .28 : .44, .30, .05, o.quoin, 22).box(u * (o.w / 2 + .012), y, v * (o.d / 2 - (i % 2 ? .2 : .12)), .05, .30, i % 2 ? .44 : .28, o.quoin, 22); }
}
const gableLine = (w, b, h, g, ov = 0) => [[-w / 2, b], [w / 2, b], [w / 2, h], [0, h + g], [-w / 2, h]];
/* a curved front gable, in the taste of 1910 */
function curvedGable(w, b, h, g, shoulder = .28) { const a = w / 2, s = a * (1 - shoulder); return [[-a, b], [a, b], [a, h], ...arcPts(a, h + g * .42, g * .42, -PI / 2, -PI, 5).map(p => [p[0] + 0, p[1]]).filter(p => p[0] >= s * .9), [s, h + g * .44], ...arcPts(0, h + g * .44, s * .96, 0, PI, 16, g * .56 / (s * .96)), [-s, h + g * .44], ...arcPts(-a, h + g * .42, g * .42, 0, -PI / 2, 5).filter(p => p[0] <= -s * .9), [-a, h]]; }
function coping(K, pts, z, t, col = TRIM) { K.drop(t, FOREVER, .5); for (let i = 2; i < pts.length - 1; i++) { const a = pts[i], b = pts[i + 1]; K.beam([a[0], a[1] + .03, z - .1], [b[0], b[1] + .03, z - .1], .42, .09, col, 5); } K.beam([pts[pts.length - 1][0], pts[pts.length - 1][1], z - .1], [pts[pts.length - 1][0] + .01, pts[pts.length - 1][1] + .02, z - .1], .3, .05, col, 5); }
const railing = (K, a, b, y, h, t, col = SASH, gap = .13) => { const d = [b[0] - a[0], b[1] - a[1]], L = Math.hypot(...d), n = Math.round(L / gap); K.drop(t, FOREVER, .6).beam([a[0], y + h, a[1]], [b[0], y + h, b[1]], .07, .06, col, 9).beam([a[0], y + .12, a[1]], [b[0], y + .12, b[1]], .04, .04, col, 9); const r = rng(n * 7 + L * 100 | 0); for (let i = 0; i <= n; i++) { K.drop(t, r() < .4 ? lerp(RUIN[0], RUIN[1], r()) : FOREVER, .6).box(a[0] + d[0] * i / n, y + .12, a[1] + d[1] * i / n, .03, h - .12, .03, col, 9); } };
const baluster = (K, x, y, z, h, col) => K.turn(x, y, z, [[.07, 0], [.07, .05], [.035, .09], [.075, h * .35], [.05, h * .62], [.03, h * .8], [.06, h * .9], [.06, h]], col, 5, 7);
