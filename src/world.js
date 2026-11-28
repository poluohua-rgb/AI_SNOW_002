import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const tmpColor = new THREE.Color();

export const C = {
  snow: 0xffffff,
  ground: 0xdfe6f4,
  floor: 0xa9806f,
  trunk: 0x6b4638,
  pine: [0x5c7f88, 0x6a8f96, 0x7a9ea3],
  wood: 0xa5683f,
  woodLight: 0xc88a55,
  woodDark: 0x74452b,
  stone: 0x8f96a6,
  stoneDark: 0x5a6070,
  blue: 0x2f55c8,
  blueLight: 0x5d8df0,
  red: 0xc23a3a,
  iron: 0x353a47,
  ironLight: 0x596075,
  tan: 0xcdb596,
  gold: 0xd9a533,
  meat: 0xd8495a,
};

export const flatMat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
export const smoothMat = new THREE.MeshLambertMaterial({ vertexColors: true });
export const glowMat = new THREE.MeshBasicMaterial({ color: 0xffc35c });

/** Bake a transform and a flat color into a geometry so many parts can merge into one mesh. */
export function part(geom, color, pos = [0, 0, 0], rot = [0, 0, 0], scale = [1, 1, 1]) {
  const g = geom.index ? geom.toNonIndexed() : geom.clone();
  g.applyMatrix4(
    new THREE.Matrix4().compose(
      new THREE.Vector3(...pos),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),
      new THREE.Vector3(...scale),
    ),
  );
  tmpColor.set(color);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) colors.set([tmpColor.r, tmpColor.g, tmpColor.b], i * 3);
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  g.deleteAttribute('uv');
  return g;
}

export const merged = (parts) => mergeGeometries(parts, false);

export function mesh(parts, material = flatMat) {
  const m = new THREE.Mesh(Array.isArray(parts) ? merged(parts) : parts, material);
  m.castShadow = true;
  m.receiveShadow = true;
  return m;
}

const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
const cyl = (rt, rb, h, seg = 10) => new THREE.CylinderGeometry(rt, rb, h, seg);
const cone = (r, h, seg = 7) => new THREE.ConeGeometry(r, h, seg);
const ball = (r, w = 8, h = 6) => new THREE.SphereGeometry(r, w, h);

function prism(width, height, length) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false });
  g.translate(0, 0, -length / 2);
  return g;
}

export function softDotTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, inner);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ---------------------------------------------------------------- scenery

const pineGeoms = [];
export function pineGeometry(variant = 0) {
  if (pineGeoms[variant]) return pineGeoms[variant];
  const parts = [part(cyl(0.1, 0.16, 1.0, 6), C.trunk, [0, 0.5, 0])];
  for (let i = 0; i < 3; i++) {
    const r = 0.92 - 0.24 * i + variant * 0.05;
    const y = 1.15 + i * 0.58;
    parts.push(part(cone(r, 1.05), C.pine[(i + variant) % 3], [0, y, 0], [0, i * 0.5, 0]));
    parts.push(part(cone(r * 0.9, 0.8), C.snow, [0.03, y + 0.16, 0.02], [0, i * 0.5 + 0.3, 0]));
  }
  pineGeoms[variant] = merged(parts);
  return pineGeoms[variant];
}

export function makePine(variant = 0, scale = 1) {
  const m = mesh(pineGeometry(variant));
  m.receiveShadow = false;
  m.scale.setScalar(scale);
  return m;
}

/** Dense forest drawn as one instanced mesh; `spots` is [[x, z, scale], ...]. */
export function makeForest(spots) {
  const inst = new THREE.InstancedMesh(pineGeometry(0), flatMat, spots.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  spots.forEach(([x, z, s], i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 1.7);
    m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s, s));
    inst.setMatrixAt(i, m);
  });
  inst.castShadow = true;
  return inst;
}

export function makeRock(seed, s = 1) {
  return mesh([
    part(new THREE.DodecahedronGeometry(0.6 * s, 0), C.stone, [0, 0.25 * s, 0], [seed, seed * 3, seed * 2], [1.3, 0.7, 1]),
    part(ball(0.5 * s, 7, 5), C.snow, [0, 0.52 * s, 0], [0, 0, 0], [1.3, 0.4, 1.05]),
  ]);
}

export function makeCliffs(width, depth, rng) {
  const parts = [];
  for (let i = 0; i < 46; i++) {
    const w = 6 + rng() * 9;
    const h = 5 + rng() * 9;
    const x = (rng() - 0.5) * width;
    const z = (rng() - 0.5) * depth;
    parts.push(part(box(w, h, 5 + rng() * 5), i % 2 ? 0x8791ab : 0x9aa3bb, [x, h / 2, z], [0, rng() * 0.6, 0]));
    parts.push(part(box(w * 1.05, 0.7, 6 + rng() * 4), C.snow, [x, h + 0.3, z], [0, rng() * 0.6, 0]));
  }
  return mesh(parts);
}

// ---------------------------------------------------------------- props

export function makeLogPile(n, spread, rng, withMeat = 0) {
  const parts = [];
  for (let i = 0; i < n; i++) {
    parts.push(
      part(cyl(0.09, 0.09, 0.9 + rng() * 0.5, 6), i % 2 ? C.woodDark : 0x8a5536, [(rng() - 0.5) * spread, 0.1 + rng() * 0.15, (rng() - 0.5) * spread], [
        Math.PI / 2,
        0,
        rng() * Math.PI,
      ]),
    );
  }
  for (let i = 0; i < withMeat; i++) {
    parts.push(part(box(0.5, 0.22, 0.38), i % 2 ? C.meat : 0xe8778a, [(rng() - 0.5) * spread, 0.2 + rng() * 0.2, (rng() - 0.5) * spread], [0, rng() * 3, 0]));
  }
  return mesh(parts);
}

let stackGeom;
/** Tall stack of planks carried by a settler. */
export function makePlankStack() {
  if (!stackGeom) {
    const parts = [];
    for (let i = 0; i < 9; i++) parts.push(part(box(0.62, 0.14, 0.3), i % 2 ? C.woodLight : 0xb87645, [0, 0.08 + i * 0.16, 0], [0, (i % 3) * 0.08 - 0.08, 0]));
    stackGeom = merged(parts);
  }
  return mesh(stackGeom);
}

// ---------------------------------------------------------------- cabins

const cabinCache = {};
let cabinGlow;
/** kind: 'blue' | 'red' | 'gray' | 'city' */
export function makeCabin(kind = 'blue', scale = 1) {
  if (!cabinCache[kind]) {
    const roof = { blue: C.blue, red: 0xf2f4f8, gray: 0x7f8aa8, city: 0x6d5a52 }[kind];
    const stripe = { blue: C.blueLight, red: C.red, gray: 0xaab4cc, city: C.snow }[kind];
    const parts = [
      part(box(1.8, 1.0, 1.45), C.wood, [0, 0.5, 0]),
      part(box(1.88, 0.16, 1.53), C.woodDark, [0, 0.08, 0]),
      part(box(1.84, 0.08, 1.49), C.woodDark, [0, 0.62, 0]),
      part(prism(2.2, 0.85, 1.8), roof, [0, 1.0, 0]),
      part(box(0.42, 0.62, 0.06), C.woodDark, [-0.38, 0.33, 0.74]),
      part(box(0.26, 0.5, 0.26), C.stoneDark, [0.5, 1.55, -0.35]),
    ];
    const slope = Math.atan2(0.85, 1.1);
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        parts.push(
          part(box(0.92, 0.05, 0.3), stripe, [side * 0.52, 1.46, -0.55 + i * 0.55], [0, 0, -side * slope]),
        );
      }
      parts.push(part(box(0.3, 0.09, 1.86), C.snow, [side * 0.98, 1.1, 0], [0, 0, -side * slope]));
    }
    parts.push(part(box(0.22, 0.1, 1.86), C.snow, [0, 1.86, 0]));
    cabinCache[kind] = merged(parts);
    if (!cabinGlow) {
      cabinGlow = merged([
        part(box(0.44, 0.36, 0.05), 0xffffff, [0.42, 0.56, 0.74]),
        part(box(0.05, 0.32, 0.42), 0xffffff, [0.92, 0.56, 0]),
        part(box(0.05, 0.32, 0.42), 0xffffff, [-0.92, 0.56, 0]),
      ]);
    }
  }
  const g = new THREE.Group();
  g.add(mesh(cabinCache[kind]), new THREE.Mesh(cabinGlow, glowMat));
  g.scale.setScalar(scale);
  return g;
}

// ---------------------------------------------------------------- heaters

export class Flame {
  constructor(size) {
    this.group = new THREE.Group();
    this.tongues = [0xff6a1f, 0xffa733, 0xffe98a].map((color, i) => {
      const m = new THREE.Mesh(cone(0.34 - i * 0.09, 0.9 - i * 0.2), new THREE.MeshBasicMaterial({ color }));
      m.position.y = 0.42 - i * 0.07;
      this.group.add(m);
      return m;
    });
    this.group.scale.setScalar(size);
  }

  update(t) {
    this.tongues.forEach((m, i) => {
      m.scale.set(1 + 0.08 * Math.sin(t * 7 + i), 1 + 0.16 * Math.sin(t * (9 + i * 3.1) + i) + 0.08 * Math.sin(t * 17.3 + i * 2), 1);
      m.rotation.y = t * (1.5 + i);
    });
  }
}

/** kind: 'campfire' | 'base' | 'furnace1' | 'dome' | 'furnace2' | 'city' */
export function makeHeater(kind) {
  const group = new THREE.Group();
  const parts = [];
  const glow = [];
  let flameY = 0.1;
  let flameSize = 0;
  let top = 1;
  const ringOf = (n, fn) => {
    for (let i = 0; i < n; i++) fn((i / n) * Math.PI * 2, i);
  };

  if (kind === 'campfire') {
    ringOf(10, (a, i) => parts.push(part(new THREE.DodecahedronGeometry(0.2, 0), i % 2 ? 0x8a7a6c : 0x6f6258, [Math.sin(a) * 0.72, 0.1, Math.cos(a) * 0.72])));
    ringOf(4, (a) => parts.push(part(cyl(0.07, 0.07, 1.0, 6), C.woodDark, [Math.sin(a) * 0.18, 0.32, Math.cos(a) * 0.18], [Math.cos(a) * 0.9, 0, -Math.sin(a) * 0.9])));
    glow.push(part(cyl(0.6, 0.6, 0.06, 14), 0xffffff, [0, 0.04, 0]));
    flameSize = 1.1;
    top = 1.3;
  } else if (kind === 'base') {
    parts.push(part(cyl(1.15, 1.3, 0.5, 14), 0x5b4a48, [0, 0.25, 0]));
    parts.push(part(cyl(0.95, 0.95, 0.12, 14), 0x7a6661, [0, 0.52, 0]));
    top = 1.0;
  } else if (kind === 'furnace1') {
    parts.push(part(cyl(1.0, 1.25, 0.4, 12), 0x6a4a3c, [0, 0.2, 0]));
    parts.push(part(cyl(0.58, 0.82, 1.7, 12), C.tan, [0, 1.2, 0]));
    parts.push(part(cyl(0.72, 0.6, 0.2, 12), 0x8b6a52, [0, 2.1, 0]));
    parts.push(part(new THREE.TorusGeometry(0.8, 0.07, 6, 14), 0x8b5a3a, [0, 0.62, 0], [Math.PI / 2, 0, 0]));
    ringOf(4, (a) => {
      parts.push(part(box(0.16, 0.9, 0.75), 0x7a543f, [Math.sin(a + 0.78) * 1.05, 0.4, Math.cos(a + 0.78) * 1.05], [0, a + 0.78, 0.0]));
      glow.push(part(box(0.12, 0.8, 0.08), 0xffffff, [Math.sin(a) * 0.71, 1.25, Math.cos(a) * 0.71], [0, a, 0]));
    });
    flameY = 2.05;
    flameSize = 1.2;
    top = 3.0;
  } else if (kind === 'dome') {
    parts.push(part(cyl(1.5, 1.65, 0.35, 12), C.iron, [0, 0.17, 0]));
    parts.push(part(new THREE.SphereGeometry(1.35, 12, 6, 0, Math.PI * 2, 0, Math.PI / 2), 0x23262f, [0, 0.3, 0]));
    top = 2.0;
  } else if (kind === 'furnace2') {
    parts.push(part(cyl(1.45, 1.7, 0.45, 12), C.stoneDark, [0, 0.22, 0]));
    parts.push(part(cyl(1.0, 1.35, 1.1, 12), C.ironLight, [0, 0.95, 0]));
    parts.push(part(cyl(0.62, 0.95, 1.5, 12), C.iron, [0, 2.2, 0]));
    parts.push(part(cyl(0.78, 0.66, 0.25, 12), C.ironLight, [0, 3.05, 0]));
    ringOf(6, (a, i) => {
      glow.push(part(box(0.42, 0.46, 0.1), 0xffffff, [Math.sin(a) * 1.2, 0.95, Math.cos(a) * 1.2], [0, a, 0]));
      if (i % 2 === 0) {
        parts.push(part(cyl(0.12, 0.12, 2.0, 6), C.iron, [Math.sin(a + 0.5) * 1.3, 1.4, Math.cos(a + 0.5) * 1.3]));
        parts.push(part(cyl(0.18, 0.14, 0.25, 6), C.ironLight, [Math.sin(a + 0.5) * 1.3, 2.5, Math.cos(a + 0.5) * 1.3]));
      }
    });
    flameY = 3.0;
    flameSize = 1.4;
    top = 4.1;
  } else {
    parts.push(part(cyl(2.5, 2.7, 0.35, 16), 0x1d1f27, [0, 0.17, 0]));
    parts.push(part(cyl(1.5, 1.9, 1.3, 12), 0x23262f, [0, 1.0, 0]));
    parts.push(part(cyl(1.25, 1.45, 2.2, 12), 0x191b22, [0, 2.7, 0]));
    parts.push(part(cyl(0.95, 1.3, 0.6, 12), 0x23262f, [0, 4.1, 0]));
    parts.push(part(new THREE.TorusGeometry(1.48, 0.07, 6, 18), C.gold, [0, 1.7, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(new THREE.TorusGeometry(1.3, 0.07, 6, 18), C.gold, [0, 3.8, 0], [Math.PI / 2, 0, 0]));
    glow.push(part(cyl(0.7, 0.7, 0.16, 12), 0xffffff, [0, 4.45, 0]));
    ringOf(4, (a) => {
      parts.push(part(box(0.5, 0.9, 1.5), 0x23262f, [Math.sin(a + 0.78) * 1.9, 0.5, Math.cos(a + 0.78) * 1.9], [0, a + 0.78, 0]));
      parts.push(part(cyl(0.2, 0.2, 3.0, 6), 0x23262f, [Math.sin(a + 0.4) * 1.75, 2.0, Math.cos(a + 0.4) * 1.75]));
      parts.push(part(ball(0.28), 0x191b22, [Math.sin(a + 0.4) * 1.75, 3.6, Math.cos(a + 0.4) * 1.75]));
      glow.push(part(box(0.5, 0.3, 0.1), 0xffffff, [Math.sin(a) * 1.72, 0.9, Math.cos(a) * 1.72], [0, a, 0]));
    });
    top = 5.0;
  }

  group.add(mesh(parts));
  if (glow.length) group.add(new THREE.Mesh(merged(glow), glowMat));
  let flame = null;
  if (flameSize) {
    flame = new Flame(flameSize);
    flame.group.position.y = flameY;
    group.add(flame.group);
  }
  return { group, flame, flameY, top, kind };
}

// ---------------------------------------------------------------- fences

/**
 * 12-sided enclosure with circumradius R.
 * style: 'wood' | 'blue' | 'red' (palisade, optionally with coloured panels) | 'stone' (walls + towers).
 * gaps: edge indices left open (gates).
 */
export function makeFence(style, R, gaps = [], rng = Math.random) {
  const sides = 12;
  const parts = [];
  const vertex = (i) => {
    const a = (i / sides) * Math.PI * 2;
    return [Math.sin(a) * R, Math.cos(a) * R];
  };
  for (let i = 0; i < sides; i++) {
    const [x0, z0] = vertex(i);
    const [x1, z1] = vertex(i + 1);
    const len = Math.hypot(x1 - x0, z1 - z0);
    const yaw = Math.atan2(x1 - x0, z1 - z0);
    const mx = (x0 + x1) / 2;
    const mz = (z0 + z1) / 2;
    const out = Math.hypot(mx, mz);
    const nx = mx / out;
    const nz = mz / out;
    const open = gaps.includes(i);

    if (style === 'stone') {
      if (!open) {
        parts.push(part(box(0.75, 1.15, len), C.stoneDark, [mx, 0.57, mz], [0, yaw, 0]));
        parts.push(part(box(0.2, 0.5, len * 0.96), C.blueLight, [mx + nx * 0.34, 0.7, mz + nz * 0.34], [0, yaw, 0]));
        parts.push(part(box(0.85, 0.14, len), C.stone, [mx, 1.2, mz], [0, yaw, 0]));
      }
      parts.push(part(box(0.95, 1.9, 0.95), C.blue, [x0, 0.95, z0], [0, yaw, 0]));
      parts.push(part(box(1.1, 0.25, 1.1), C.blueLight, [x0, 1.95, z0], [0, yaw, 0]));
      parts.push(part(box(0.5, 0.3, 0.5), C.blue, [x0, 2.2, z0], [0, yaw, 0]));
      continue;
    }

    const n = Math.max(2, Math.round(len / 0.3));
    for (let k = 0; k <= n; k++) {
      if (open && k > 0 && k < n) continue;
      const f = k / n;
      const end = k === 0 || k === n;
      const h = (end ? 1.5 : 1.15) * (0.92 + rng() * 0.16);
      const r = end ? 0.2 : 0.155;
      const px = x0 + (x1 - x0) * f;
      const pz = z0 + (z1 - z0) * f;
      if (k === n) continue;
      parts.push(part(cyl(r, r * 1.1, h, 6), k % 3 ? C.wood : 0x8f5836, [px, h / 2, pz]));
      parts.push(part(cone(r, r * 2.4, 6), C.snow, [px, h + r * 1.2, pz]));
    }
    if (open) continue;
    if (style === 'wood') {
      for (const side of [-1, 1]) for (const y of [0.45, 0.85]) parts.push(part(box(0.06, 0.09, len * 0.94), C.woodLight, [mx + nx * 0.19 * side, y, mz + nz * 0.19 * side], [0, yaw, 0]));
    } else {
      const color = style === 'blue' ? C.blue : C.red;
      for (const side of [-1, 1]) {
        parts.push(part(box(0.07, 0.56, len * 0.86), color, [mx + nx * 0.19 * side, 0.62, mz + nz * 0.19 * side], [0, yaw, 0]));
        for (const y of [0.31, 0.93]) parts.push(part(box(0.09, 0.07, len * 0.9), 0xd9dde8, [mx + nx * 0.2 * side, y, mz + nz * 0.2 * side], [0, yaw, 0]));
      }
    }
  }
  return mesh(parts);
}

/** Gatehouse with three gun turrets, used on the stone-walled camp. */
export function makeGatehouse() {
  const parts = [
    part(box(4.6, 1.8, 1.5), C.stone, [0, 0.9, 0]),
    part(box(4.8, 0.2, 1.7), C.stoneDark, [0, 1.9, 0]),
    part(box(1.1, 1.2, 1.6), 0x2b2e38, [0, 0.6, 0]),
  ];
  for (const x of [-1.7, 0, 1.7]) {
    parts.push(part(box(0.9, 0.8, 0.9), C.stoneDark, [x, 2.4, 0]));
    parts.push(part(cone(0.55, 0.6, 8), C.iron, [x, 3.1, 0]));
    parts.push(part(cyl(0.08, 0.08, 0.9, 6), C.iron, [x, 2.5, -0.8], [Math.PI / 2, 0, 0]));
  }
  return mesh(parts);
}

// ---------------------------------------------------------------- end card props

export function makeTower() {
  const parts = [
    part(cyl(2.6, 3.0, 1.2, 8), C.stoneDark, [0, 0.6, 0]),
    part(box(3.2, 6.5, 3.2), C.tan, [0, 4.4, 0]),
    part(box(3.6, 0.6, 3.6), C.stoneDark, [0, 7.9, 0]),
    part(box(1.5, 2.6, 1.5), C.stoneDark, [0, 9.5, 0]),
    part(box(2.0, 0.4, 2.0), 0x4a4f5e, [0, 11.0, 0]),
    part(box(1.3, 1.1, 1.3), 0x3a3e4a, [0, 11.8, 0]),
  ];
  for (const [x, z] of [
    [-1.6, -1.6],
    [1.6, -1.6],
    [-1.6, 1.6],
    [1.6, 1.6],
  ]) {
    parts.push(part(box(0.7, 7.6, 0.7), 0xe3d3b8, [x, 4.9, z]));
    parts.push(part(box(0.85, 1.0, 0.85), C.stoneDark, [x, 9.0, z]));
    parts.push(part(box(0.9, 2.2, 0.9), C.stoneDark, [x * 1.9, 2.3, z * 1.9]));
    parts.push(part(box(0.5, 0.35, 2.3), 0xe3d3b8, [x * 1.45, 3.6, z * 1.45], [0, Math.atan2(x, z), 0.5]));
  }
  const g = new THREE.Group();
  g.add(mesh(parts));
  const slit = new THREE.Mesh(merged([part(box(1.1, 4.6, 0.2), 0xffffff, [0, 4.0, 1.62]), part(box(0.9, 0.7, 0.9), 0xffffff, [0, 11.8, 0.25])]), new THREE.MeshBasicMaterial({ color: 0xff9a3c }));
  g.add(slit);
  const ice = mesh([part(box(3.5, 6.8, 3.5), 0xdfeeff, [0, 4.5, 0]), part(box(1.8, 3.0, 1.8), 0xeaf4ff, [0, 9.6, 0])], new THREE.MeshLambertMaterial({ color: 0xe8f3ff, transparent: true, opacity: 0.9 }));
  g.add(ice);
  return { group: g, slit, ice };
}

export function makeHunter() {
  const coat = 0xb89c72;
  const fur = 0xf3efe6;
  const parts = [
    part(cyl(0.75, 0.95, 1.9, 10), coat, [0, 1.2, 0]),
    part(new THREE.TorusGeometry(0.95, 0.2, 6, 12), fur, [0, 0.3, 0], [Math.PI / 2, 0, 0]),
    part(box(1.5, 0.22, 0.2), 0x6f4a2e, [0, 1.5, 0.82], [0, 0, 0.5]),
    part(ball(0.6, 10, 8), coat, [0, 2.6, 0]),
    part(new THREE.TorusGeometry(0.58, 0.2, 6, 12), fur, [0, 2.45, -0.1], [Math.PI / 2 - 0.5, 0, 0]),
    part(new THREE.TorusGeometry(0.72, 0.18, 6, 12), fur, [0, 2.05, 0], [Math.PI / 2, 0, 0]),
  ];
  const g = new THREE.Group();
  g.add(mesh(parts, smoothMat));
  const arm = new THREE.Group();
  arm.position.set(-0.85, 2.0, 0);
  arm.add(
    mesh(
      [
        part(cyl(0.26, 0.3, 1.5, 8), coat, [0, 0.75, 0]),
        part(new THREE.TorusGeometry(0.3, 0.14, 6, 10), fur, [0, 1.5, 0], [Math.PI / 2, 0, 0]),
        part(ball(0.22), 0x2b2b33, [0, 1.75, 0]),
        part(new THREE.TorusGeometry(1.2, 0.05, 5, 16, Math.PI * 0.8), 0x2b2b33, [0.9, 1.9, 0], [0, 0, 0.2]),
      ],
      smoothMat,
    ),
  );
  g.add(arm);
  return { group: g, arm };
}
