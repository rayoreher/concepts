// What a few hundred years leave behind: rust and green copper, dust on everything that looks up, webs, dead leaves, broken stone, and dust in the air.
// How much of it there is stands in data/book.json under "age".
import { seeded } from '../engine/values.js'
import { worn } from './old.js'
import * as L from './light.js'
import { EYE_AT } from './machine.js'

/** Four kinds of smooth spots in one small picture that can be repeated without a seam. */
function grit(T) {
  const n = 256, d = new Uint8Array(n * n * 4), rnd = seeded(41), soft = f => f * f * (3 - 2 * f)
  for (let c = 0; c < 4; c++) {
    const v = new Float32Array(n * n); let lo = 9, hi = 0
    for (let p = 4, k = 1; p <= 64; p *= 2, k *= .55) { const at = Float32Array.from({ length: p * p }, rnd), s = p / n; for (let y = 0; y < n; y++) { const j = Math.floor(y * s), b = soft(y * s - j), r0 = j * p, r1 = (j + 1) % p * p; for (let x = 0; x < n; x++) { const i = Math.floor(x * s), a = soft(x * s - i), i1 = (i + 1) % p; v[y * n + x] += k * ((at[r0 + i] * (1 - a) + at[r0 + i1] * a) * (1 - b) + (at[r1 + i] * (1 - a) + at[r1 + i1] * a) * b) } } }
    for (const q of v) { lo = Math.min(lo, q); hi = Math.max(hi, q) } for (let i = 0; i < v.length; i++) d[i * 4 + c] = (v[i] - lo) / (hi - lo) * 255
  }
  const t = new T.DataTexture(d, n, n); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.needsUpdate = true; return t
}
// what each metal turns into: deep, common and fresh rust, and the metal itself where it is rubbed
const RUST = { iron: ['#120a07', '#3f1e0f', '#8a4519', '#8f8a80'], brass: ['#150e08', '#3b2a14', '#567c6c', '#b98f4c'], copper: ['#140b07', '#3c1d11', '#4e7f6f', '#ad6840'] }
// the gaps between the rings of the eye (machine.js): how far out, how wide
const NOOKS = [[.449, .014], [.504, .02], [.612, .016], [.655, .012], [.395, .012]]

export function age(T, A, { paint, blots, mat, glow, U }) {
  const spots = { value: grit(T) }, rnd = seeded(97), col = c => new T.Color(c)
  /** Makes a material old. kind: what its rust looks like, or nothing; rust, dust, film (dust and dirt on every side): 0 to 1. */
  const old = (m, { kind, rust = A.rust, dust = A.dust, film = .4 } = {}) => {
    const before = m.onBeforeCompile, had = m.userData.old = (m.userData.more ?? (m.userData.dusk ? 'dusk' : 'dry')) + (kind ? 'metal' : ''), [a, b, c, d] = RUST[kind] ?? RUST.iron
    m.onBeforeCompile = (s, r) => {
      before.call(m, s, r); Object.assign(s.uniforms, { uGrit: spots, uRustA: { value: col(a) }, uRustB: { value: col(b) }, uRustC: { value: col(c) }, uBare: { value: col(d) }, uMid: { value: new T.Vector4(...EYE_AT, A.eye.rust) }, uNook: { value: NOOKS.map(n => new T.Vector2(...n)) }, uOld: { value: new T.Vector3(kind ? rust : 0, dust, film) } })
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 own;varying vec3 vOwn;').replace('#include <begin_vertex>', '#include <begin_vertex>\n#ifdef USE_INSTANCING\nvOwn=(instanceMatrix*vec4(position,1.)).xyz;\n#else\nvOwn=own;\n#endif')
      s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D uGrit;uniform vec3 uRustA,uRustB,uRustC,uBare,uOld;uniform vec4 uMid;uniform vec2 uNook[5];varying vec3 vOwn;' + (kind ? '\n#define OLD_METAL\n' + L.RELIEF : '')).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + L.OLD)
    }
    m.customProgramCacheKey = () => had; return m
  }
  /** Every piece must know where it sits in the whole, or the same rust would be on all of them. */
  const settle = group => { group.updateMatrixWorld(true); const back = group.matrixWorld.clone().invert(), M = new T.Matrix4(), p = new T.Vector3(); group.traverse(q => { if (!q.isMesh || q.isInstancedMesh || ![q.material].flat()[0].userData.old) return; if (q.geometry.attributes.own) q.geometry = q.geometry.clone(); M.multiplyMatrices(back, q.matrixWorld); const from = q.geometry.attributes.position, out = new Float32Array(from.count * 3); for (let i = 0; i < from.count; i++) p.fromBufferAttribute(from, i).applyMatrix4(M).toArray(out, i * 3); q.geometry.setAttribute('own', new T.BufferAttribute(out, 3)) }) }

  // webs: threads from one corner, arcs that hang between them, torn in places
  const web = seed => paint(512, 512, (g, w) => { const r = seeded(seed), n = 9, far = Array.from({ length: n }, () => w * (.62 + r() * .36)), way = i => (i + .5 * (r() - .5)) / (n - 1) * 1.5708, a = far.map((_, i) => way(i)); g.fillStyle = '#000'; g.fillRect(0, 0, w, w); g.lineCap = 'round'
    const line = (k, wide) => { g.strokeStyle = `rgba(255,255,255,${k})`; g.lineWidth = wide }; a.forEach((t, i) => { line(.5 + r() * .4, 1.3); g.beginPath(); g.moveTo(0, 0); g.lineTo(Math.cos(t) * far[i], Math.sin(t) * far[i]); g.stroke() })
    for (let q = 26; q < w * .95; q += 13 + r() * 20) for (let i = 0; i < n - 1; i++) { if (q > Math.min(far[i], far[i + 1]) || r() < .17 + q / w * .3) continue; const m = (a[i] + a[i + 1]) / 2, s = q * (.8 + r() * .1); line(.22 + r() * .45, .8 + r() * .9); g.beginPath(); g.moveTo(Math.cos(a[i]) * q, Math.sin(a[i]) * q); g.quadraticCurveTo(Math.cos(m) * s, Math.sin(m) * s, Math.cos(a[i + 1]) * q, Math.sin(a[i + 1]) * q); g.stroke() }
    for (let i = 0; i < 40; i++) { const t = r() * 1.57, q = r() * w * .7; blots(g, 0, 0, r, 0); g.fillStyle = `rgba(255,255,255,${.2 + r() * .4})`; g.beginPath(); g.arc(Math.cos(t) * q, Math.sin(t) * q, 1 + r() * 2.4, 0, 7); g.fill() } }, false)
  const webs = [], webOf = n => webs[n] ??= mat({ color: '#d8d0ba', emissive: '#4a463c', alphaMap: web([3, 8, 15][n]), transparent: true, opacity: A.webs, roughness: 1, depthWrite: false }, T.DoubleSide)
  /** A web that starts in the corner (x, y, z) and grows to the right and down, before it is turned. */
  const spin = (to, x, y, z, size, turn = 0, tip = 0, n = 0) => { const g = new T.PlaneGeometry(size, size, 6, 6).translate(size / 2, -size / 2, 0), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = p.getX(i) / size, v = -p.getY(i) / size; p.setZ(i, -size * .16 * Math.sin(u * 3) * Math.sin(v * 3)) } g.computeVertexNormals(); const m = new T.Mesh(g, webOf(n % 3)); m.position.set(x, y, z); m.rotation.set(tip, 0, turn, 'XYZ'); m.renderOrder = 2; to.add(m); return m }

  // leaves and pieces of stone on the table, but not where the book opens
  const leafShape = () => { const f = new T.Shape(); f.moveTo(-.5, 0); f.bezierCurveTo(-.2, .34, .2, .3, .5, 0); f.bezierCurveTo(.2, -.26, -.2, -.34, -.5, 0); const g = new T.ShapeGeometry(f, 6), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i); p.setZ(i, x * x * .7 + Math.abs(y) * .7) } g.computeVertexNormals(); return g }
  const litter = (to, W, D, bw, bh, z, stone, holds) => {
    const r = seeded(Math.round(W * 10)), spot = edge => { for (;;) { let x = (r() - .5) * W * .97, y = (r() - .5) * D * .97; if (r() < edge) { if (r() < .6) x = Math.sign(x) * W * (.5 - r() * .09); else y = Math.sign(y) * D * (.5 - r() * .08) } if ((Math.abs(x) > bw || Math.abs(y) > bh) && holds(x, y)) return [x, y] } }, e = new T.Euler(), M = (x, y, h, a, b, c, s, t = s, u = s) => new T.Matrix4().compose(new T.Vector3(x, y, h), new T.Quaternion().setFromEuler(e.set(a, b, c)), new T.Vector3(s, t, u))
    const many = (g, m, n, f) => { const I = new T.InstancedMesh(g, m, n); for (let i = 0; i < n; i++) f(I, i); I.castShadow = I.receiveShadow = true; I.frustumCulled = false; to.add(I) }
    many(worn(new T.IcosahedronGeometry(.5, 1), .2, 2.3, 4), stone, A.bits, (I, i) => { const s = .02 + r() ** 5 * .2; I.setMatrixAt(i, M(...spot(.55), z + s * .28, r() * 6, r() * 6, r() * 6, s, s * (.6 + r() * .6), s * .75)) })
    many(leafShape(), old(mat({ color: '#ffffff', roughness: .95 }, T.DoubleSide), { dust: .4 }), A.leaves, (I, i) => { const s = .1 + r() * .13; I.setMatrixAt(i, M(...spot(.3), z + .012 + r() * .02, (r() - .5) * .5, (r() - .5) * .5, r() * 6.3, s, s * (.7 + r() * .5), s)); I.setColorAt(i, col(['#4a2a12', '#5e3a1a', '#35210f', '#6a4a24'][i % 4])) })
  }
  // dust in the air; only where the light of the candles can be seen
  const n = A.motes, mg = new T.BufferGeometry(); mg.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3)); mg.setAttribute('seed', new T.BufferAttribute(Float32Array.from({ length: n * 4 }, rnd), 4)); const motes = new T.Points(mg, glow(L.MOTES)); motes.frustumCulled = false; motes.renderOrder = 4
  return { old, settle, spin, litter, motes }
}
