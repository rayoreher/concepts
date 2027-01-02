// Candles: wax that melted, ran down and set again, a wick, and fire. Where they stand is in data/room.json.
import { seeded } from '../engine/values.js'
import { noise } from './old.js'
import * as L from './light.js'
const TOP = -.34, MANY = 8, smooth = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u) }, angle = (a, b) => Math.abs(((a - b) % 6.2832 + 9.4248) % 6.2832 - 3.1416)

/** A round shape from rows of points: at(row, angle) gives [radius, height, heat]. */
function turned(T, rows, n, at) {
  const p = [], h = [], ix = []; for (let j = 0; j < rows; j++) for (let i = 0; i < n; i++) { const a = i / n * 6.2832, [r, z, heat] = at(j, a); p.push(Math.cos(a) * r, Math.sin(a) * r, z); h.push(heat); if (j < rows - 1) { const k = (i + 1) % n, [A, B, C, D] = [j * n + i, j * n + k, (j + 1) * n + i, (j + 1) * n + k]; ix.push(A, B, C, B, D, C) } }
  const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('heat', new T.Float32BufferAttribute(h, 1)); g.setIndex(ix); g.computeVertexNormals(); return g
}
/** The body: thicker below, one side burned lower, a hollow on top, and wax that ran over the rim. lit: 0 when it has been cold for years. */
function body(T, r, h, seed, lit) {
  const rnd = seeded(seed * 97 + 11), low = rnd() * 6.3, runs = Array.from({ length: 9 }, () => ({ a: rnd() * 6.3, wide: .13 + rnd() * .2, long: h * (.18 + rnd() ** 1.4 * .9), thick: r * (.1 + rnd() * .2) })); runs[0].a = low; runs[0].long = h * 1.1; runs[0].thick = r * .3
  const OUT = 20, IN = 6, rim = a => h * (1 - .13 * smooth(1.6, 0, angle(a, low)) - .07 * noise(Math.cos(a) * 2 + seed, Math.sin(a) * 2, 4))
  return turned(T, OUT + IN, 44, (j, a) => {
    const top = rim(a), x = Math.cos(a), y = Math.sin(a)
    if (j >= OUT) { const u = (j - OUT + 1) / IN, q = r * (1 - u) * .86; return [Math.max(.0005, q), top * (1 - smooth(0, .8, u)) + h * .84 * smooth(0, .8, u) + r * .1 * Math.sin(Math.min(1, u * 2) * 3.14), lit] }
    const u = j / (OUT - 1), z = top * u; let q = r * (1 + .2 * (1 - u) ** 2.4) * (1 - .1 * smooth(.9, 1, u)) + (noise(x * 3 + seed, y * 3, z * 5) - .5) * r * .22
    for (const d of runs) { const end = top - d.long, side = angle(a, d.a + .25 * noise(z * 4, seed, d.a)) / d.wide; if (side > 3) continue; q += Math.exp(-side * side) * d.thick * smooth(end - .014, end + .012, z) * (1 + .8 * Math.exp(-(((z - end - .02) / .034) ** 2))) }
    return [q, z, lit * Math.exp(-(top - z) / .15)] })
}
/** What ran off and lies on the stone. */
const pool = (T, r, seed, high) => turned(T, 9, 54, (j, a) => { const u = 1 - j / 8, x = Math.cos(a), y = Math.sin(a), edge = r * (.62 + .62 * noise(x * 1.7 + seed, y * 1.7, 1) + .16 * noise(x * 5 + seed, y * 5, 2)); return [Math.max(.0005, edge * u), high * Math.pow(Math.max(0, 1 - u ** 5), .5) * (.7 + .6 * noise(x * u * 3 + seed, y * u * 3, 7)) - .002, 0] })

export function candles(T, { A, mat, glow, stuff, warm }) {
  const { film, heart, ...waxy } = stuff.wax, F = stuff.fire, fires = { value: Array.from({ length: MANY }, () => new T.Vector4()) }, colour = { value: new T.Color(F.light) }
  /** The light of the fires on whatever stands near them. wax: it also glows from inside. */
  const near = (m, wax) => { m.userData.more = wax ? 'wax' : 'near'; m.onBeforeCompile = s => { Object.assign(s.uniforms, { uFires: fires, uFire: colour, uWarm: warm, uHeart: { value: new T.Color(heart) } })
// worked out at the corners of the shape, not for every pixel: the light is soft, and there are a hundred times fewer corners
    s.vertexShader = s.vertexShader.replace('#include <common>', `#include <common>\nattribute float heat;uniform vec4 uFires[${MANY}];uniform vec3 uFire;varying float vHeat;varying vec3 vFire;`).replace('#include <project_vertex>', `#include <project_vertex>\n{vec4 f=vec4(transformed,1.);vec3 n=objectNormal;\n#ifdef USE_INSTANCING\nf=instanceMatrix*f;n=mat3(instanceMatrix)*n;\n#endif\nvec3 at=(modelMatrix*f).xyz;n=normalize(mat3(modelMatrix)*n);float sum=0.;for(int i=0;i<${MANY};i++){vec3 d=uFires[i].xyz-at;float l=dot(d,d);sum+=uFires[i].w*(.12+.88*max(0.,dot(d/sqrt(l+.0001),n)))/(.05+l)*smoothstep(4.,0.,l);}vFire=uFire*sum;vHeat=${wax ? 'heat' : '0.'};}`)
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform vec3 uHeart;uniform float uWarm;varying float vHeat;varying vec3 vFire;').replace('#include <lights_physical_fragment>', 'totalEmissiveRadiance+=diffuseColor.rgb*vFire+uHeart*pow(vHeat,1.5)*uWarm;\n#include <lights_physical_fragment>') }; return m }
  const wax = A.old(near(mat(waxy), true), { film }), soot = mat(stuff.soot), ember = new T.MeshBasicMaterial({ color: new T.Color(...F.ember), fog: false }), mesh = (to, g, m, x, y, z) => { const q = new T.Mesh(g, m); q.position.set(x, y, z); to.add(q); return q }
  const wick = (to, x, y, z, i, on) => { const c = new T.CatmullRomCurve3([[0, 0, -.02], [.004, 0, .03], [.012 * (i % 2 ? 1 : -1), .006, .058], [.026 * (i % 2 ? 1 : -1), .01, .07]].map(q => new T.Vector3(...q))); mesh(to, new T.TubeGeometry(c, 8, .0065, 6), soot, x, y, z); if (on) { const e = c.getPoint(1); mesh(to, new T.SphereGeometry(.0085, 7, 5), ember, x + e.x, y + e.y, z + e.z) } }
  const sheet = (w, a, b) => { const g = new T.PlaneGeometry(w, b - a, 1, 1); g.translate(0, (a + b) / 2, 0); return g }, flameG = sheet(.44, -.07, .62), haloG = sheet(1.8, -.9, .9), smokeG = sheet(.8, 0, 1.9)
  const light = (to, shape, g, x, y, z, more, over) => { const m = mesh(to, g, glow(shape, { uWarm: warm, ...more }), x, y, z); m.material.depthTest = !over; m.frustumCulled = false; m.renderOrder = over ? 5 : 4; return m }
  const wide = h => .078 + .03 * ((h * 37) % 1)
  return { near, fires, make: {
    candle(to, { at: [x, y], high: h }, i, { flames }) {
      const r = wide(h), q = mesh(to, body(T, r, h, i + 1, 1), wax, x, y, TOP + .004); q.castShadow = q.receiveShadow = true; for (const [s, k, d] of [[2.5, .024, 0], [1.75, .04, 5]]) { const p = mesh(to, pool(T, r * s, i * 3 + d, k), wax, x, y, TOP); p.receiveShadow = true }
      const z = TOP + h * .85; wick(to, x, y, z, i, true); const u = { uSeed: { value: i * 1.73 + .4 }, uFlick: { value: 0 }, uBig: { value: .8 + .45 * ((i * .618) % 1) } }; light(to, L.FLAME, flameG, x, y, z + .035, u); light(to, L.HALO, haloG, x, y, z + .2, u, true); flames.push({ u, at: [x, y, z + .24], i }) },
    stump(to, { at: [x, y], high: h, smoke }, i) {
      const r = wide(h) * 1.1, q = mesh(to, body(T, r, h, i + 40, 0), wax, x, y, TOP + .004); q.castShadow = q.receiveShadow = true; for (const [s, k, d] of [[2.7, .022, 0], [1.9, .036, 5]]) mesh(to, pool(T, r * s, i * 3 + 90 + d, k), wax, x, y, TOP).receiveShadow = true
      wick(to, x, y, TOP + h * .85, i, smoke > 0); if (smoke) light(to, L.SMOKE, smokeG, x, y, TOP + h * .85 + .06, { uSeed: { value: i * 2.3 }, uHow: { value: smoke } }) }
  },
  /** Every flame has its own weather. */
  draw(flames, time, k) { fires.value.forEach((f, n) => { const q = flames[n]; if (!q) return f.set(0, 0, 0, 0); const i = q.i * 3.1, v = Math.sin(time * 2.1 + i) * .35 + Math.sin(time * 7.3 + i * 2) * Math.sin(time * 4.1 + i) * .45 + Math.sin(time * 15 + i * 5) * .2 * Math.max(0, Math.sin(time * .9 + i)); q.u.uFlick.value = v; f.set(...q.at, F.strong * q.u.uBig.value * (1 + .22 * v) * k) }) } }
}
