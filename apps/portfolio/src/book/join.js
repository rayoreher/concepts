// Pieces that never move and are made of the same stuff become one piece: the picture stays the same, and the device has far fewer things to draw.
// A piece that moves has something in its userData, and is left alone.
const SIZE = { position: 3, normal: 3, uv: 2, heat: 1 }
const fixed = q => q.isMesh && !q.isInstancedMesh && !q.children.length && q.visible && typeof q.userData === 'object' && !Object.keys(q.userData).length && !Array.isArray(q.material) && !q.material.transparent && !q.material.isShaderMaterial

export function join(T, group) {
  const sets = new Map(); for (const q of group.children) { if (!fixed(q)) continue; const key = [q.material.uuid, q.castShadow, q.receiveShadow, q.layers.mask, q.renderOrder, q.frustumCulled].join(); if (!sets.has(key)) sets.set(key, []); sets.get(key).push(q) }
  for (const all of sets.values()) { if (all.length < 2) continue
    const names = Object.keys(SIZE).filter(k => all.some(q => q.geometry.attributes[k])), count = all.reduce((a, q) => a + q.geometry.attributes.position.count, 0), out = Object.fromEntries(names.map(k => [k, new Float32Array(count * SIZE[k])])), index = [], v = new T.Vector3(), N = new T.Matrix3(); let at = 0
    for (const q of all) { q.updateMatrix(); N.getNormalMatrix(q.matrix); const g = q.geometry, n = g.attributes.position.count
      for (const k of names) { const a = g.attributes[k]; if (!a) continue; const s = SIZE[k]; if (s < 3) { out[k].set(a.array.subarray(0, n * s), at * s); continue } for (let i = 0; i < n; i++) { v.fromBufferAttribute(a, i); if (k === 'normal') v.applyMatrix3(N).normalize(); else v.applyMatrix4(q.matrix); v.toArray(out[k], (at + i) * 3) } }
      if (g.index) for (const i of g.index.array) index.push(i + at); else for (let i = 0; i < n; i++) index.push(i + at); at += n }
    const g = new T.BufferGeometry(), one = new T.Mesh(g, all[0].material); for (const k of names) g.setAttribute(k, new T.BufferAttribute(out[k], SIZE[k])); g.setIndex(index)
    for (const k of ['castShadow', 'receiveShadow', 'renderOrder', 'frustumCulled']) one[k] = all[0][k]; one.layers.mask = all[0].layers.mask; group.remove(...all); group.add(one) }
  return group
}
