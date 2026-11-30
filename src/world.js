import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Flame, frostMaterial } from './fx.js';
import { mulberry32 } from './util.js';

export { Flame };

const tmpColor = new THREE.Color();

export const C = {
  snow: 0xf6f9ff,
  snowShade: 0xdfe8f8,
  ground: 0xfbfcff,
  floor: 0xbb7c6e,
  trunk: 0x6b4a3c,
  pine: [0x5f7c8c, 0x6c8a99, 0x7a98a6],
  wood: 0xa2643d,
  woodLight: 0xc88a55,
  woodDark: 0x6e422b,
  log: 0x7c4c32,
  stone: 0x9299aa,
  stoneDark: 0x5c6172,
  cream: 0xdccfb8,
  creamShade: 0xc4b499,
  blue: 0x2f5fd6,
  blueLight: 0x5d8ff2,
  blueDark: 0x2447a6,
  red: 0xc23a3a,
  iron: 0x3a3f4d,
  ironLight: 0x7c8394,
  ironDark: 0x23262f,
  gold: 0xd9a533,
  meat: 0xd8495a,
};

// Buildings and fences can be iced over through the shared frost uniform; scenery and props never are.
export const flatMat = frostMaterial(false);
export const smoothMat = frostMaterial(true);
export const plainFlat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
export const plainSmooth = new THREE.MeshLambertMaterial({ vertexColors: true });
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
  // color null keeps the vertex colours the geometry already carries
  if (color != null) {
    tmpColor.set(color);
    const n = g.attributes.position.count;
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) colors.set([tmpColor.r, tmpColor.g, tmpColor.b], i * 3);
    g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  }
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

export const box = (w, h, d) => new THREE.BoxGeometry(w, h, d);
export const cyl = (rt, rb, h, seg = 10, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
export const cone = (r, h, seg = 7) => new THREE.ConeGeometry(r, h, seg);
export const ball = (r, w = 10, h = 8) => new THREE.SphereGeometry(r, w, h);
export const torus = (r, tube, seg = 14, tubeSeg = 6, arc = Math.PI * 2) => new THREE.TorusGeometry(r, tube, tubeSeg, seg, arc);
/** Surface of revolution through [[radius, y], ...]. */
export const lathe = (points, seg = 12) => new THREE.LatheGeometry(points.map(([r, y]) => new THREE.Vector2(r, y)), seg);

export function prism(width, height, length) {
  const shape = new THREE.Shape();
  shape.moveTo(-width / 2, 0);
  shape.lineTo(width / 2, 0);
  shape.lineTo(0, height);
  shape.closePath();
  const g = new THREE.ExtrudeGeometry(shape, { depth: length, bevelEnabled: false });
  g.translate(0, 0, -length / 2);
  return g;
}

const ringOf = (n, fn, offset = 0) => {
  for (let i = 0; i < n; i++) fn((i / n) * Math.PI * 2 + offset, i);
};

// ---------------------------------------------------------------- scenery

/** Darken a merged geometry towards `tint` on downward-facing and low-lying faces: a cheap baked-occlusion look. */
export function bakeShade(geom, { low = 0, high = 1, tint = 0x8fa3c4, floor = 0.45, under = 0.5 } = {}) {
  const p = geom.attributes.position;
  const n = geom.attributes.normal;
  const col = geom.attributes.color;
  const t = new THREE.Color(tint);
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    c.fromBufferAttribute(col, i);
    const up = THREE.MathUtils.smoothstep(n.getY(i), -0.9, 0.3);
    const h = THREE.MathUtils.smoothstep(p.getY(i), low, high);
    const k = (1 - under + under * up) * (floor + (1 - floor) * h);
    c.lerp(t.clone().multiply(c), 1 - k);
    col.setXYZ(i, c.r, c.g, c.b);
  }
  return geom;
}

/**
 * One drooping, snow-loaded bough: a serrated leaf-shaped fan that leaves the trunk along +x and hangs down.
 * Top is snow, the underside and the tips show the needles.
 */
function frond(length, width, droop, snow) {
  const N = 9;
  const top = new THREE.Color(snow);
  const tip = new THREE.Color(NEEDLE_LIT);
  const under = new THREE.Color(NEEDLE_DARK);
  const pos = [];
  const col = [];
  const idx = [];
  const c = new THREE.Color();
  for (let i = 0; i <= N; i++) {
    const s = i / N;
    const x = length * (s * Math.cos(droop * s * 0.75));
    const y = -length * (s * Math.sin(droop * s * 0.75));
    const saw = i % 2 ? 1 : 0.8;
    const w = width * Math.pow(Math.sin(Math.PI * Math.min(1, 0.08 + s * 0.92) ** 0.8), 0.7) * (i === N ? 0.05 : saw);
    const th = width * 0.3 * (1 - s * 0.6);
    // cross-section: left edge, crown, right edge, belly
    const ring = [
      [-w, 0],
      [-w * 0.5, th * 0.8],
      [0, th],
      [w * 0.5, th * 0.8],
      [w, 0],
      [0, -th * 0.35],
    ];
    // local frame: normal of the drooping spine
    const ang = droop * s * 1.5 * 0.75;
    const nx = Math.sin(ang);
    const ny = Math.cos(ang);
    ring.forEach(([z, h], k) => {
      pos.push(x + nx * h, y + ny * h, z);
      // snow lies along the crown of the bough; its edges and tip stay bare needles
      if (k === 5) c.copy(under);
      else if (k === 0 || k === 4) c.copy(tip);
      else c.copy(top).lerp(tip, THREE.MathUtils.smoothstep(s, k === 2 ? 0.66 : 0.5, k === 2 ? 0.92 : 0.82));
      col.push(c.r, c.g, c.b);
    });
    if (i < N) {
      const o = i * 6;
      for (let k = 0; k < 6; k++) {
        const k2 = (k + 1) % 6;
        idx.push(o + k, o + k2, o + 6 + k, o + k2, o + 6 + k2, o + 6 + k);
      }
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

const pineGeoms = {};
const SNOW_TOP = 0xf6f8fd;
const NEEDLE_LIT = 0x55737a;
const NEEDLE_DARK = 0x34494f;
const TRUNK = 0x70493a;

/** Cone whose rim is drawn in at every other vertex, so a tier of branches reads as a ring of points. */
function starCone(r, h, points, inner = 0.62) {
  const g = new THREE.ConeGeometry(r, h, points * 2, 1, true).toNonIndexed();
  const p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    if (p.getY(i) > -h / 2 + 1e-4) continue;
    const a = Math.atan2(p.getZ(i), p.getX(i));
    const k = Math.round((a / (Math.PI * 2)) * points * 2 + points * 4) % 2;
    if (k) p.setXYZ(i, p.getX(i) * inner, p.getY(i) + h * 0.12, p.getZ(i) * inner);
  }
  g.computeVertexNormals();
  return g;
}

/**
 * Snow-laden pine: bare trunk, dark needle tiers, snow lying on top of each tier.
 * detail 1: layered drooping boughs for trees seen up close; 0: small star tiers for forests seen from above;
 * 2: tall forest-edge trees seen from the side.
 */
export function pineGeometry(variant = 0, detail = 1) {
  const key = `${variant}:${detail}`;
  if (pineGeoms[key]) return pineGeoms[key];
  const parts = [];
  if (detail === 0) {
    parts.push(part(cyl(0.08, 0.13, 1.5, 5), 0x4a332c, [0, 0.75, 0]));
    for (let i = 0; i < 3; i++) {
      const r = 0.7 - 0.19 * i;
      const y = 1.5 + i * 0.62;
      // needles show in the notches between the snow-laden points and as a rim under them
      parts.push(part(starCone(r * 0.62, 1.1, 6, 0.9), 0x40394f, [0, y, 0], [0, i * 0.5, 0]));
      parts.push(part(starCone(r, 1.02, 6, 0.5), i === 0 ? 0xe9eef7 : SNOW_TOP, [0, y + 0.2, 0], [0, i * 0.5, 0]));
    }
    pineGeoms[key] = bakeShade(merged(parts), { low: 1.2, high: 3.2, tint: 0xaaa8cc, floor: 0.82, under: 0.6 });
    return pineGeoms[key];
  }
  if (detail === 2) {
    parts.push(part(cyl(0.12, 0.18, 2.4, 6), 0x8a5b49, [0, 1.2, 0]));
    for (let i = 0; i < 5; i++) {
      const r = 1.2 - 0.2 * i;
      const y = 2.3 + i * 0.62;
      parts.push(part(starCone(r * 0.7, 1.3, 8, 0.9), i % 2 ? NEEDLE_DARK : 0x3b5258, [0, y, 0], [0, i * 0.6, 0]));
      parts.push(part(starCone(r, 1.2, 8, 0.5), i % 2 ? 0xe9eef7 : SNOW_TOP, [0, y + 0.22, 0], [0, i * 0.6, 0]));
      parts.push(part(cyl(r * 0.2, r * 0.66, 0.12, 8), 0x2c3e44, [0, y - 0.5, 0]));
    }
    pineGeoms[key] = bakeShade(merged(parts), { low: 1.4, high: 5.2, tint: 0x9aabc8, floor: 0.82, under: 0.6 });
    return pineGeoms[key];
  }
  parts.push(part(cyl(0.1, 0.17, 1.7, 7), TRUNK, [0, 0.85, 0]));
  const tiers = [
    [1.25, 1.42, 9],
    [2.0, 1.16, 8],
    [2.75, 0.88, 7],
    [3.4, 0.58, 6],
  ];
  tiers.forEach(([y, r, n], i) => {
    parts.push(part(cone(r * 0.55, 1.2, 8), NEEDLE_DARK, [0, y + 0.4, 0], [0, i, 0]));
    ringOf(
      n,
      (a, j) => {
        const q = (j * 7 + i * 3 + variant * 5) % 4;
        const g = frond(r * (1.0 + q * 0.07), r * (0.3 + (q % 2) * 0.05), 0.95 + ((j + i) % 3) * 0.14, j % 3 === 1 ? 0xdbe3f0 : SNOW_TOP);
        parts.push(part(g, null, [Math.cos(a) * r * 0.1, y + 0.72, -Math.sin(a) * r * 0.1], [0, a, 0]));
      },
      i * 0.5 + variant * 0.9,
    );
  });
  parts.push(part(cone(0.26, 1.0, 7), SNOW_TOP, [0, 4.5, 0]));
  parts.push(part(cone(0.34, 0.5, 7), NEEDLE_LIT, [0, 4.0, 0]));
  pineGeoms[key] = bakeShade(merged(parts).scale(0.8, 1.04, 0.8), { low: 0.5, high: 3.6, tint: 0x8498be, floor: 0.78, under: 0.5 });
  return pineGeoms[key];
}

export function makePine(variant = 0, scale = 1) {
  const m = mesh(pineGeometry(variant, 1), plainSmooth);
  m.scale.setScalar(scale);
  return m;
}

/** Dense forest drawn as one instanced mesh; `spots` is [[x, z, scale], ...]. */
export function makeForest(spots, detail = 0, shadows = true) {
  const inst = new THREE.InstancedMesh(pineGeometry(0, detail), plainSmooth, spots.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  spots.forEach(([x, z, s], i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), detail === 0 ? 0 : i * 1.7);
    m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * (0.9 + ((i * 13) % 7) * 0.04), s));
    inst.setMatrixAt(i, m);
  });
  inst.castShadow = shadows;
  inst.receiveShadow = true;
  return inst;
}

export function makeRock(seed, s = 1) {
  return mesh(
    [
      part(new THREE.DodecahedronGeometry(0.6 * s, 0), C.stone, [0, 0.25 * s, 0], [seed, seed * 3, seed * 2], [1.3, 0.7, 1]),
      part(new THREE.DodecahedronGeometry(0.35 * s, 0), 0x858c9f, [0.55 * s, 0.15 * s, 0.2 * s], [seed * 2, seed, seed * 3], [1.2, 0.7, 1]),
      part(ball(0.5 * s, 7, 5), C.snow, [0, 0.52 * s, 0], [0, 0, 0], [1.3, 0.4, 1.05]),
    ],
    plainFlat,
  );
}

/** Foot of the valley's rock wall: z of the cliff base at x (both relative to the town). */
export function cliffFront(x) {
  if (x < -12) return -38 + (x + 12) * 1.55;
  if (x < 10) return -38 + Math.sin(x * 0.55) * 1.2;
  if (x < 14) return -39 + (x - 10) * 1.9;
  return -31.4 + (x - 14) * 0.5;
}

/** Fractured rock wall: stacked angular blocks with snow slabs and icicles, a snowfield on top. */
export function makeCliffs(rng) {
  const parts = [];
  const smooth = [];
  const tones = [0x66709a, 0x596288, 0x737da6, 0x4f587c, 0x626b93];
  const tone = () => tones[(rng() * tones.length) | 0];
  const rock = (x, y0, z, w, h, d, snow = true) => {
    const g = box(w, h, d);
    const p = g.attributes.position;
    const taper = 0.8 + rng() * 0.16;
    const lean = [(rng() - 0.5) * 0.5, (rng() - 0.5) * 0.5];
    for (let k = 0; k < p.count; k++) {
      if (p.getY(k) > 0) {
        p.setX(k, p.getX(k) * taper + lean[0]);
        p.setZ(k, p.getZ(k) * taper + lean[1]);
      }
    }
    const yaw = (rng() - 0.5) * 0.7;
    parts.push(part(g, tone(), [x, y0 + h / 2, z], [0, yaw, 0]));
    if (!snow) return;
    const top = y0 + h;
    const sw = w * taper * (1.0 + rng() * 0.1);
    const sd = d * taper * (1.0 + rng() * 0.1);
    smooth.push(part(box(sw, 0.5 + rng() * 0.3, sd), C.snow, [x + lean[0], top + 0.2, z + lean[1]], [0, yaw, 0]));
    // snow sagging over the lip with a fringe of icicles
    if (rng() > 0.3) {
      const lip = sw * (0.4 + rng() * 0.4);
      const lx = x + lean[0] + (rng() - 0.5) * (sw - lip);
      const lz = z + lean[1] + sd / 2 + 0.05;
      smooth.push(part(box(lip, 0.7 + rng() * 0.5, 0.36), 0xf4f7fc, [lx, top - 0.1, lz], [0, yaw, 0]));
      const n = 2 + ((rng() * 4) | 0);
      for (let k = 0; k < n; k++) {
        const len = 0.5 + rng() * 1.3;
        parts.push(part(cone(0.13, len, 4), 0xe9f2ff, [lx + ((k + 0.5) / n - 0.5) * lip, top - 0.5 - len / 2, lz + 0.05], [Math.PI, 0, 0]));
      }
    }
  };
  for (let x = -62; x < 66; x += 2.6 + rng() * 1.6) {
    const front = cliffFront(x) + (rng() - 0.5) * 1.2;
    const w = 3.2 + rng() * 2.4;
    const h = 6.2 + rng() * 2.6;
    const d = 3.4 + rng() * 2;
    rock(x, 0, front - d / 2 - 0.4, w, h, d);
    // a taller course behind, mostly buried under the snowfield
    rock(x + 1.2 + rng(), 0, front - d - 3 - rng() * 2, 4 + rng() * 2.5, h + 1.8 + rng() * 1.6, 4.5, rng() > 0.5);
    // fallen blocks at the foot of the wall
    if (rng() > 0.35) rock(x + (rng() - 0.5) * 2.5, 0, front + 0.6 + rng() * 1.6, 1.6 + rng() * 1.6, 1.2 + rng() * 2.4, 1.6 + rng() * 1.4);
    if (rng() > 0.6) rock(x + (rng() - 0.5) * 2.5, 0, front - 0.6, 2.2 + rng() * 1.2, 3 + rng() * 2, 2.4);
    // the snowfield on top, laid in strips that follow the broken front
    const sx = 4.4;
    smooth.push(part(box(sx, 1.2, 70), 0xf1f5fb, [x, h + 0.9 + rng() * 0.5, front - d - 3.5 - 35], [0, 0, (rng() - 0.5) * 0.04]));
  }
  const g = mesh(parts, plainFlat);
  g.add(mesh(smooth, plainSmooth));
  return g;
}

/** Low white mound that hides the hard edge between a camp floor and the snow field. */
export function makeSnowRim(R) {
  const parts = [];
  const n = 36;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = R * (1.035 + ((i * 7) % 5) * 0.006);
    parts.push(part(ball(0.5, 6, 4), i % 2 ? C.snow : C.snowShade, [Math.sin(a) * r, 0, Math.cos(a) * r], [0, a, 0], [1.25, 0.34 + ((i * 3) % 4) * 0.05, 0.9]));
  }
  const m = mesh(parts, plainSmooth);
  m.castShadow = false;
  return m;
}

// ---------------------------------------------------------------- props

export function makeLogPile(n, spread, rng, withMeat = 0) {
  const parts = [];
  for (let i = 0; i < n; i++) {
    const len = 0.9 + rng() * 0.5;
    const pos = [(rng() - 0.5) * spread, 0.1 + rng() * 0.18, (rng() - 0.5) * spread];
    const yaw = rng() * Math.PI;
    parts.push(part(cyl(0.1, 0.1, len, 6), i % 2 ? C.woodDark : C.log, pos, [Math.PI / 2, 0, yaw]));
    parts.push(part(cyl(0.085, 0.085, len + 0.01, 6), 0xe0b27a, pos, [Math.PI / 2, 0, yaw]));
  }
  for (let i = 0; i < withMeat; i++) {
    const pos = [(rng() - 0.5) * spread, 0.22 + rng() * 0.2, (rng() - 0.5) * spread];
    const yaw = rng() * 3;
    parts.push(part(ball(0.26, 8, 6), i % 2 ? C.meat : 0xe8667a, pos, [0, yaw, 0], [1.2, 0.6, 0.9]));
    parts.push(part(ball(0.1, 6, 5), 0xf6e7d8, [pos[0] + 0.05, pos[1] + 0.1, pos[2]], [0, yaw, 0], [1.2, 0.6, 1]));
  }
  return mesh(parts, plainFlat);
}

/** Flattened palisade: frosted planks fanned out around the rim of a razed camp. */
export function makeWreck(R, rng) {
  const parts = [];
  for (let i = 0; i < 96; i++) {
    const a = (i / 96) * Math.PI * 2 + rng() * 0.05;
    const r = R * (0.84 + rng() * 0.24);
    const len = 1.0 + rng() * 0.9;
    parts.push(part(box(0.22, 0.07, len), i % 3 ? 0xeef2f8 : 0xc6d0e0, [Math.sin(a) * r, 0.1 + rng() * 0.14, Math.cos(a) * r], [(rng() - 0.5) * 0.3, a + (rng() - 0.5) * 0.8, 0]));
  }
  return mesh(parts, plainFlat);
}

let stackGeom;
/** Tall stack of planks carried by a settler. */
export function makePlankStack() {
  if (!stackGeom) {
    const parts = [];
    for (let i = 0; i < 9; i++) parts.push(part(box(0.62, 0.14, 0.3), i % 2 ? C.woodLight : 0xb87645, [0, 0.08 + i * 0.16, 0], [0, (i % 3) * 0.08 - 0.08, 0]));
    stackGeom = merged(parts);
  }
  return mesh(stackGeom, plainFlat);
}

// ---------------------------------------------------------------- cabins

const cabinCache = {};
const cabinGlows = {};
let cabinGlow;
const ROOFS = {
  blue: { roof: 0x3a4b8e, light: 0x4759a2, dark: 0x2a3566, snow: 0.38, frostTone: 0x8ba2de },
  red: { roof: 0xa8323c, light: 0xb83a44, dark: 0x7c2630, snow: 0.5, frostTone: 0xf0f3fa },
  gray: { roof: 0x77829f, light: 0x8792b0, dark: 0x5c6682, snow: 0.45, frostTone: 0xdde4f4 },
  city: { roof: 0x5a4a46, light: 0x6a5852, dark: 0x463a37, snow: 0.34, frostTone: 0xf1f4fb },
  town: { roof: 0x4f4553, light: 0x5c5161, dark: 0x38303c, snow: 0.1, frostTone: 0xc9d2e2, drift: 0, fleck: 14, edge: 0xb9bccb },
  town2: { roof: 0x54464a, light: 0x625257, dark: 0x3a2f33, snow: 0.08, frostTone: 0xc4cddd, drift: 0, fleck: 10, edge: 0x8d8590, shape: [1.38, 0.9, 1.0] },
  town4: { roof: 0x4a3c3a, light: 0x57474a, dark: 0x352b2c, snow: 0.62, frostTone: 0xd9d3c8, drift: 3, fleck: 10, edge: 0xe6e2d8, shape: [1.12, 1.0, 1.2] },
  snowy: { roof: 0x6b5148, light: 0x7a5e52, dark: 0x4a3a35, snow: 0.7, frostTone: 0xeef2fa, drift: 6 },
  town3: { roof: 0x5a4a44, light: 0x68564e, dark: 0x3e302c, snow: 0.1, frostTone: 0xe0d2b4, drift: 0, fleck: 10, edge: 0xa9a29c, shape: [0.92, 1.34, 0.92] },
};

/** Log cabin with a shingled, snow-patched roof. kind: 'blue' | 'red' | 'gray' | 'city' */
export function makeCabin(kind = 'blue', scale = 1) {
  if (!cabinCache[kind]) {
    const { roof, light, dark, snow, frostTone, drift = 0, fleck = 0, edge, shape } = ROOFS[kind];
    const trim = edge ?? (snow > 0.4 ? C.snow : frostTone);
    const streak = new THREE.Color(roof).lerp(new THREE.Color(C.snow), 0.45).getHex();
    const rng = mulberry32(kind.length * 7 + 3);
    const parts = [part(box(1.96, 0.16, 1.6), 0x6a6470, [0, 0.08, 0]), part(box(1.62, 0.9, 1.3), 0x4a2c20, [0, 0.55, 0])];
    for (let i = 0; i < 4; i++) {
      const y = 0.26 + i * 0.2;
      const tone = i % 2 ? 0x6f432b : 0x5c3624;
      for (const z of [-0.66, 0.66]) parts.push(part(cyl(0.105, 0.105, 1.92, 6), tone, [0, y, z], [0, 0, Math.PI / 2]));
      for (const x of [-0.84, 0.84]) parts.push(part(cyl(0.105, 0.105, 1.56, 6), i % 2 ? 0x5c3624 : 0x6f432b, [x, y + 0.1, 0], [Math.PI / 2, 0, 0]));
    }
    parts.push(part(prism(1.8, 0.56, 1.38), 0x5a3826, [0, 1.0, 0]));
    const slope = Math.atan2(0.58, 1.02);
    const run = Math.hypot(0.58, 1.02) + 0.22;
    for (const side of [-1, 1]) {
      const mid = [side * (0.51 + 0.07), 1.0 + 0.29 - 0.045, 0];
      const rot = [0, 0, -side * slope];
      parts.push(part(box(run, 0.1, 2.0), dark, mid, rot));
      const up = [Math.cos(slope) * -side, Math.sin(slope)];
      // slats running down the slope, some frosted or snowed over
      for (let col = 0; col < 7; col++) {
        const z = -0.84 + col * 0.28;
        parts.push(part(box(run * 0.98, 0.06, 0.25), col % 2 ? roof : light, [mid[0], mid[1] + 0.07, z], rot));
        if (rng() < snow * 1.7) {
          const len = run * (snow > 0.6 ? 0.6 + rng() * 0.38 : 0.3 + rng() * 0.45);
          const along = (rng() - 0.5) * (run - len) * 0.9;
          parts.push(part(box(len, 0.07, 0.21), rng() > 0.5 ? frostTone : snow > 0.4 ? C.snow : frostTone, [mid[0] + up[0] * along, mid[1] + up[1] * along + 0.075, z], rot));
        }
      }
      // irregular drifts lying across several slats
      for (let d = 0; d < drift; d++) {
        const len = run * (0.3 + rng() * 0.4);
        const wide = 0.5 + rng() * 0.75;
        const along = (rng() - 0.3) * (run - len) * 0.9;
        const z = (rng() - 0.5) * (1.9 - wide);
        parts.push(part(box(len, 0.1, wide), d % 2 ? frostTone : C.snow, [mid[0] + up[0] * along, mid[1] + up[1] * along + 0.085, z], rot));
      }
      // streaks of snow left between the shingles of a mostly thawed roof
      for (let d = 0; d < fleck; d++) {
        const len = 0.22 + rng() * 0.55;
        const wide = 0.06 + rng() * 0.08;
        const along = (rng() - 0.5) * (run - len) * 0.92;
        const z = (rng() - 0.5) * (1.92 - wide);
        parts.push(part(box(len, 0.08, wide), d % 3 === 0 ? C.snow : d % 3 === 1 ? frostTone : streak, [mid[0] + up[0] * along, mid[1] + up[1] * along + 0.08, z], rot));
      }
      parts.push(part(box(0.16, 0.1, 2.04), trim, [side * 1.2, 0.96, 0], rot));
    }
    parts.push(part(box(0.22, 0.12, 2.04), trim, [0, 1.62, 0]));
    parts.push(part(box(0.3, 0.6, 0.3), 0x6d6772, [0.48, 1.42, -0.42]), part(box(0.38, 0.1, 0.38), C.snow, [0.48, 1.75, -0.42]));
    parts.push(part(box(0.56, 0.74, 0.08), 0x4a2e1f, [-0.36, 0.44, 0.75]), part(box(0.5, 0.5, 0.08), 0x4a2e1f, [0.44, 0.6, 0.75]));
    parts.push(part(box(0.3, 0.26, 0.3), 0x8a6a48, [1.08, 0.13, 0.5]), part(box(0.24, 0.2, 0.24), 0x9a7650, [1.06, 0.36, 0.48], [0, 0.4, 0]));
    cabinCache[kind] = merged(parts);
    if (shape) cabinCache[kind].scale(...shape);
    if (!cabinGlow) {
      cabinGlow = merged([
        part(box(0.4, 0.58, 0.05), 0xffffff, [-0.36, 0.42, 0.79]),
        part(box(0.34, 0.32, 0.05), 0xffffff, [0.44, 0.6, 0.79]),
        part(box(0.05, 0.3, 0.4), 0xffffff, [0.96, 0.6, -0.1]),
        part(box(0.05, 0.3, 0.4), 0xffffff, [-0.96, 0.6, 0.1]),
      ]);
    }
  }
  const g = new THREE.Group();
  let glowGeom = cabinGlow;
  const shape = ROOFS[kind].shape;
  if (shape) {
    if (!cabinGlows[kind]) cabinGlows[kind] = cabinGlow.clone().scale(...shape);
    glowGeom = cabinGlows[kind];
  }
  g.add(mesh(cabinCache[kind]), new THREE.Mesh(glowGeom, glowMat));
  g.scale.setScalar(scale);
  return g;
}

// ---------------------------------------------------------------- heaters

/**
 * kind: 'campfire' | 'base' (foundation ring) | 'furnace1' (stone) | 'furnace2' (stone on an iron skirt) |
 *       'furnace3' (iron stove) | 'pad' (burnt-out pit) | 'dome' (boiler in the pit) | 'city' (tall black furnace)
 */
export function makeHeater(kind) {
  const group = new THREE.Group();
  const parts = [];
  const smooth = [];
  const glow = [];
  let flameY = 0.1;
  let flameSize = 0;
  let top = 1;

  if (kind === 'campfire') {
    ringOf(11, (a, i) => parts.push(part(new THREE.DodecahedronGeometry(0.17 + (i % 3) * 0.02, 0), [0x77705c, 0x6a6452, 0x857d68][i % 3], [Math.sin(a) * 0.84, 0.06, Math.cos(a) * 0.84], [0, i * 1.7, 0], [1.25, 0.5, 0.9])));
    parts.push(part(cyl(0.8, 0.84, 0.04, 14), 0x3a2622, [0, 0.02, 0]));
    glow.push(part(cyl(0.7, 0.72, 0.04, 14), 0xffffff, [0, 0.045, 0]));
    // charred logs lying across the bed, then a teepee of sticks
    for (const [x, z, r, l] of [[-0.1, 0.22, 0.3, 0.9], [0.12, -0.2, -0.5, 0.85], [0.26, 0.16, 1.3, 0.7], [-0.3, -0.1, 1.9, 0.7]]) parts.push(part(box(l, 0.085, 0.12), 0x5a2a18, [x, 0.11, z], [0, r, 0]));
    ringOf(5, (a, i) => parts.push(part(box(0.075, 0.95, 0.06), i % 2 ? 0x3b2620 : 0x4a3026, [Math.sin(a) * 0.2, 0.44, Math.cos(a) * 0.2], [Math.cos(a) * 0.42, 0, -Math.sin(a) * 0.42])));
    flameSize = 0.85;
    flameY = 0.12;
    top = 1.3;
  } else if (kind === 'ring') {
    // stone footing of the iron stove, laid before the stove itself
    parts.push(part(cyl(1.42, 1.52, 0.5, 16), 0x7d737b, [0, 0.25, 0]));
    parts.push(part(torus(1.26, 0.16, 18, 6), 0x90858c, [0, 0.52, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(cyl(1.08, 1.08, 0.06, 16), 0x34303a, [0, 0.5, 0]));
    ringOf(8, (a) => parts.push(part(box(0.3, 0.2, 0.34), 0x6c636c, [Math.sin(a) * 1.5, 0.12, Math.cos(a) * 1.5], [0, a, 0])));
    top = 0.9;
  } else if (kind === 'base') {
    parts.push(part(cyl(1.3, 1.42, 0.22, 16), 0x4f4244, [0, 0.11, 0]));
    parts.push(part(torus(1.05, 0.13, 18, 6), 0x7a5a48, [0, 0.62, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(torus(1.08, 0.1, 18, 6), 0x6a4c3e, [0, 0.3, 0], [Math.PI / 2, 0, 0]));
    ringOf(8, (a) => parts.push(part(box(0.16, 0.6, 0.16), 0x8a6650, [Math.sin(a) * 1.05, 0.4, Math.cos(a) * 1.05], [0, a, 0])));
    parts.push(part(cyl(0.85, 0.85, 0.06, 14), 0x3a3033, [0, 0.24, 0]));
    top = 1.0;
  } else if (kind === 'furnace1' || kind === 'furnace2') {
    const two = kind === 'furnace2';
    const lift = two ? 0.55 : 0;
    if (two) {
      smooth.push(part(lathe([[1.5, 0], [1.42, 0.3], [1.1, 0.75], [0.95, 0.95], [0, 0.95]], 12), 0x4c4146, [0, 0, 0]));
      parts.push(part(torus(1.47, 0.07, 14, 5), C.ironLight, [0, 0.1, 0], [Math.PI / 2, 0, 0]));
      ringOf(6, (a, i) => {
        glow.push(part(box(0.36, 0.3, 0.08), 0xffffff, [Math.sin(a) * 1.25, 0.5, Math.cos(a) * 1.25], [-0.75, a, 0, 'YXZ']));
        if (i % 2) parts.push(part(box(0.34, 0.3, 0.34), 0x8a6a48, [Math.sin(a + 0.5) * 1.75, 0.15, Math.cos(a + 0.5) * 1.75], [0, a, 0]));
      });
    } else {
      parts.push(part(cyl(1.22, 1.32, 0.26, 10), 0x8a5a3c, [0, 0.13, 0]));
      parts.push(part(cyl(1.26, 1.26, 0.06, 10), 0x6e4630, [0, 0.27, 0]));
      ringOf(4, (a) => parts.push(part(cone(0.62, 1.0, 3), 0x8c8279, [Math.sin(a + 0.6) * 1.4, 0.2, Math.cos(a + 0.6) * 1.4], [0.95, a + 0.6, 0, 'YXZ'], [1, 1, 0.3])), 0);
      parts.push(part(cyl(0.94, 1.0, 0.3, 12), 0x9a6a45, [0, 0.44, 0]));
    }
    smooth.push(part(lathe([[0.9, 0.3], [0.86, 0.5], [0.7, 1.5], [0.64, 2.0], [0.7, 2.06], [0.7, 2.2], [0.55, 2.2], [0.55, 1.9]], 14), two ? 0x5f5558 : 0xa9a09e, [0, lift, 0]));
    parts.push(part(torus(0.82, 0.055, 14, 5), two ? C.ironLight : 0x8b6a4a, [0, 0.8 + lift, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(torus(0.69, 0.05, 14, 5), two ? C.ironLight : 0x8b6a4a, [0, 1.65 + lift, 0], [Math.PI / 2, 0, 0]));
    ringOf(6, (a) => glow.push(part(box(0.1, 0.74, 0.06), 0xffffff, [Math.sin(a) * 0.765, 1.2 + lift, Math.cos(a) * 0.765], [0.1, a, 0, 'YXZ'])), 0.3);
    glow.push(part(cyl(0.55, 0.55, 0.04, 12), 0xffffff, [0, 2.0 + lift, 0]));
    flameY = 1.95 + lift;
    flameSize = two ? 1.35 : 1.2;
    for (const g of [...parts, ...smooth, ...glow]) g.scale(0.8, 1.14, 0.8);
    flameY *= 1.14;
    top = (3.0 + lift) * 1.14;
  } else if (kind === 'furnace3') {
    parts.push(part(cyl(1.75, 1.9, 0.3, 12), 0x4a4650, [0, 0.15, 0]));
    smooth.push(part(lathe([[1.5, 0.3], [1.45, 1.1], [1.25, 1.35], [0.8, 1.9], [0.72, 3.1], [0.82, 3.2], [0.82, 3.4], [0.62, 3.4], [0.62, 3.0]], 14), C.iron, [0, 0, 0]));
    for (const y of [0.42, 1.08]) parts.push(part(torus(1.5, 0.07, 16, 5), C.ironLight, [0, y, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(torus(0.78, 0.06, 14, 5), C.ironLight, [0, 2.0, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(torus(0.74, 0.06, 14, 5), C.ironLight, [0, 2.9, 0], [Math.PI / 2, 0, 0]));
    ringOf(8, (a, i) => {
      glow.push(part(box(0.44, 0.42, 0.08), 0xffffff, [Math.sin(a) * 1.49, 0.75, Math.cos(a) * 1.49], [0, a, 0]));
      if (i % 2 === 0) {
        parts.push(part(cyl(0.13, 0.13, 2.3, 6), C.ironDark, [Math.sin(a + 0.4) * 1.55, 1.35, Math.cos(a + 0.4) * 1.55]));
        parts.push(part(cyl(0.2, 0.15, 0.28, 6), C.ironLight, [Math.sin(a + 0.4) * 1.55, 2.6, Math.cos(a + 0.4) * 1.55]));
        parts.push(part(box(0.4, 0.34, 0.4), 0x8a6a48, [Math.sin(a - 0.3) * 2.15, 0.17, Math.cos(a - 0.3) * 2.15], [0, a, 0]));
      }
    });
    glow.push(part(cyl(0.62, 0.62, 0.04, 12), 0xffffff, [0, 3.2, 0]));
    for (const g of [...parts, ...smooth, ...glow]) g.scale(0.7, 1, 0.7);
    flameY = 3.15;
    flameSize = 1.2;
    top = 4.3;
  } else if (kind === 'dome' || kind === 'rust') {
    // the next furnace's boiler sitting in the pit before the stack goes up; 'rust' is the iron stove's riveted shell
    const rust = kind === 'rust';
    parts.push(part(cyl(1.9, 2.05, 0.26, 16), rust ? 0x5c4a48 : 0x34323c, [0, 0.13, 0]));
    smooth.push(part(lathe([[1.7, 0.2], [1.66, 0.7], [1.4, 1.25], [0.95, 1.62], [0.5, 1.74], [0, 1.76]], 16), rust ? 0x8a5f4c : 0x1b1c23, [0, 0, 0]));
    parts.push(part(torus(1.69, 0.09, 18, 5), rust ? 0x6c5650 : 0x4a4d5a, [0, 0.42, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(torus(1.02, 0.07, 16, 5), rust ? 0x5e4a46 : 0x3a3d49, [0, 1.56, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(cyl(0.34, 0.4, 0.5, 8), rust ? 0x4a3b3a : 0x2a2c35, [0, 1.95, 0]));
    ringOf(6, (a) => parts.push(part(box(0.3, 0.3, 0.42), rust ? 0x4f403e : 0x2b2d37, [Math.sin(a) * 1.9, 0.38, Math.cos(a) * 1.9], [0, a, 0])));
    if (rust) ringOf(8, (a) => parts.push(part(box(0.07, 1.0, 0.07), 0x5e4a46, [Math.sin(a) * 1.58, 0.75, Math.cos(a) * 1.58], [0.22, a, 0, 'YXZ'])));
    else ringOf(3, (a) => glow.push(part(box(0.5, 0.3, 0.08), 0xffffff, [Math.sin(a) * 1.6, 0.86, Math.cos(a) * 1.6], [-0.32, a, 0, 'YXZ'])), 0.5);
    top = 2.6;
  } else if (kind === 'pad') {
    parts.push(part(cyl(1.8, 1.95, 0.24, 16), 0x3d3a44, [0, 0.12, 0]));
    parts.push(part(torus(1.45, 0.14, 18, 6), 0x2b2a32, [0, 0.26, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(cyl(1.38, 1.38, 0.05, 16), 0x121116, [0, 0.25, 0]));
    glow.push(part(cyl(0.8, 0.8, 0.04, 14), 0xffffff, [0, 0.29, 0]));
    top = 1.2;
  } else {
    parts.push(part(cyl(2.6, 2.85, 0.4, 16), 0x2a2b33, [0, 0.2, 0]));
    smooth.push(part(lathe([[2.1, 0.4], [1.95, 1.5], [1.5, 2.0], [1.4, 3.9], [1.55, 4.1], [1.5, 4.5], [1.05, 5.1], [0.8, 5.2], [0.8, 5.5], [0.55, 5.5]], 16), 0x1e2028, [0, 0, 0]));
    for (const [r, y] of [
      [2.02, 1.0],
      [1.46, 2.2],
      [1.44, 3.7],
      [1.52, 4.45],
    ])
      parts.push(part(torus(r, 0.055, 18, 5), 0x8f7340, [0, y, 0], [Math.PI / 2, 0, 0]));
    ringOf(4, (a) => {
      parts.push(part(box(0.6, 1.0, 1.5), 0x2a2b33, [Math.sin(a + 0.78) * 2.3, 0.5, Math.cos(a + 0.78) * 2.3], [0, a + 0.78, 0]));
      parts.push(part(cyl(0.2, 0.2, 3.2, 6), 0x23252d, [Math.sin(a + 0.4) * 1.85, 2.1, Math.cos(a + 0.4) * 1.85]));
      parts.push(part(ball(0.28, 8, 6), 0x191b22, [Math.sin(a + 0.4) * 1.85, 3.8, Math.cos(a + 0.4) * 1.85]));
    });
    ringOf(8, (a) => glow.push(part(box(0.5, 0.36, 0.1), 0xffffff, [Math.sin(a) * 2.03, 0.95, Math.cos(a) * 2.03], [0, a, 0])));
    ringOf(6, (a) => glow.push(part(box(0.16, 0.9, 0.08), 0xffffff, [Math.sin(a) * 1.44, 2.95, Math.cos(a) * 1.44], [0, a, 0])), 0.4);
    glow.push(part(cyl(0.55, 0.55, 0.05, 12), 0xffffff, [0, 5.48, 0]));
    for (const g of [...parts, ...smooth, ...glow]) g.scale(0.72, 1, 0.72);
    flameY = 5.4;
    flameSize = 1.4;
    top = 6.3;
  }

  if (parts.length) group.add(mesh(parts, plainFlat));
  if (smooth.length) group.add(mesh(smooth, plainSmooth));
  let glowMesh = null;
  if (glow.length) {
    glowMesh = new THREE.Mesh(merged(glow), new THREE.MeshBasicMaterial({ color: 0xffc35c }));
    group.add(glowMesh);
  }
  let flame = null;
  if (flameSize) {
    flame = new Flame(flameSize);
    flame.group.position.y = flameY;
    group.add(flame.group);
  }
  const heater = { group, flame, flameY, top, kind, glowMesh };
  /** level 0 = cold, 1 = burning; red = smouldering pit colour. */
  heater.setLit = (level, red = false) => {
    if (flame) flame.group.visible = level > 0.5;
    if (glowMesh) {
      glowMesh.visible = level > 0.02;
      if (red) glowMesh.material.color.setRGB(1.0 * level, 0.16 * level, 0.1 * level);
      else if (kind === 'campfire') glowMesh.material.color.setRGB(0.82 * level, 0.13 * level, 0.03 * level);
      else glowMesh.material.color.setRGB(1.0 * level, 0.76 * level, 0.36 * level);
    }
  };
  heater.setLit(1);
  return heater;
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
  const smoothParts = [];
  const dark = style === 'wood';
  const town = style === 'town';
  const tk = town ? 1.15 : 1;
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

    if (style === 'stone' || town) {
      if (!open) {
        parts.push(part(box(0.9 * tk, 0.5 * tk, len), town ? 0x383a56 : 0x434860, [mx, 0.25 * tk, mz], [0, yaw, 0]));
        parts.push(part(box(0.8 * tk, 0.75 * tk, len), town ? 0x434565 : 0x434960, [mx, 0.82 * tk, mz], [0, yaw, 0]));
        parts.push(part(box(0.12, 0.62 * tk, len * 0.97), town ? 0x484b6c : 0x3d70e2, [mx + nx * 0.42 * tk, 0.62 * tk, mz + nz * 0.42 * tk], [0, yaw, 0]));
        parts.push(part(box(0.12, 0.2 * tk, len * 0.97), town ? 0x62668a : C.blueLight, [mx + nx * 0.44 * tk, 1.0 * tk, mz + nz * 0.44 * tk], [0, yaw, 0]));
        parts.push(part(box(0.95 * tk, 0.14 * tk, len), town ? 0x565a7c : 0x5a617c, [mx, 1.26 * tk, mz], [0, yaw, 0]));
        const n = Math.max(2, Math.round(len / 1.1));
        for (let k = 0; k < n; k++) {
          const f = (k + 0.5) / n;
          parts.push(part(box(0.26 * tk, 0.2 * tk, 0.5), town ? 0x8d92ab : 0x7d849c, [x0 + (x1 - x0) * f + nx * 0.3 * tk, 1.42 * tk, z0 + (z1 - z0) * f + nz * 0.3 * tk], [0, yaw, 0]));
        }
      }
      parts.push(part(box(1.05 * tk, 0.4 * tk, 1.05 * tk), town ? 0x414364 : C.blueDark, [x0, 0.2 * tk, z0], [0, yaw, 0]));
      parts.push(part(box(0.92 * tk, 1.8 * tk, 0.92 * tk), town ? 0x585b80 : C.blue, [x0, 1.1 * tk, z0], [0, yaw, 0]));
      parts.push(part(box(1.1 * tk, 0.22 * tk, 1.1 * tk), town ? 0x62668a : C.blueLight, [x0, 2.05 * tk, z0], [0, yaw, 0]));
      for (const [cx, cz] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        parts.push(part(box(0.3 * tk, 0.3 * tk, 0.3 * tk), town ? 0x585b80 : C.blue, [x0 + (cx * Math.cos(yaw) + cz * Math.sin(yaw)) * 0.4 * tk, 2.3 * tk, z0 + (-cx * Math.sin(yaw) + cz * Math.cos(yaw)) * 0.4 * tk], [0, yaw, 0]));
      parts.push(part(box(0.5 * tk, 0.08, 0.5 * tk), C.snow, [x0, 2.2 * tk, z0], [0, yaw, 0]));
      continue;
    }

    // corner post
    const postH = (dark ? 2.25 : 2.05) * (0.96 + rng() * 0.08);
    const postTone = dark ? 0x5a3327 : 0x8a5a45;
    parts.push(part(cyl(0.17, 0.19, postH, 7, true), postTone, [x0, postH / 2, z0]));
    parts.push(part(cone(0.17, 0.3, 7), postTone, [x0, postH + 0.15, z0]));
    parts.push(part(cone(0.15, 0.3, 7), C.snow, [x0, postH + 0.22, z0]));
    if (open) continue;
    const step = dark ? 0.24 : 0.23;
    const n = Math.max(2, Math.round(len / step));
    const tones = dark ? [0x6a3b2d, 0x5c3227, 0x754434, 0x643829] : [0x9b6a52, 0x8c5d48, 0xa7755b, 0x93634d];
    for (let k = 1; k < n; k++) {
      const f = k / n;
      const h = (dark ? 1.95 : 1.72) * (0.94 + rng() * 0.12);
      const px = x0 + (x1 - x0) * f;
      const pz = z0 + (z1 - z0) * f;
      const tone = tones[(k * 3 + i) % 4];
      if (dark) {
        // round stakes
        parts.push(part(cyl(0.105, 0.115, h, 6, true), tone, [px, h / 2, pz], [0, k, 0]));
        parts.push(part(cone(0.105, 0.26, 6), tone, [px, h + 0.13, pz], [0, k, 0]));
        parts.push(part(cone(0.09, 0.26, 6), C.snow, [px, h + 0.2, pz], [0, k, 0]));
      } else {
        // flat pointed planks
        parts.push(part(box(0.075, h, 0.2), tone, [px, h / 2, pz], [0, yaw, 0]));
        parts.push(part(cone(0.115, 0.2, 4), tone, [px, h + 0.1, pz], [0, yaw + Math.PI / 4, 0], [0.5, 1, 1.22]));
        if ((k + i) % 3) parts.push(part(cone(0.085, 0.17, 4), C.snow, [px, h + 0.16, pz], [0, yaw + Math.PI / 4, 0], [0.55, 1, 1.2]));
      }
    }
    const band = style === 'redband' ? 0x9c2f3c : style === 'blue' ? 0x35468f : null;
    for (const side of [-1, 1]) {
      const off = (dark ? 0.13 : 0.06) * side;
      const bx = mx + nx * off;
      const bz = mz + nz * off;
      if (band) {
        parts.push(part(box(0.05, 0.74, len * 0.84), band, [bx, 0.92, bz], [0, yaw, 0]));
        const m = Math.round((len * 0.84) / 0.26);
        for (let k = 1; k < m; k++) parts.push(part(box(0.06, 0.7, 0.018), style === 'blue' ? 0x2a3878 : 0x7c2430, [bx + ((x1 - x0) / len) * (k / m - 0.5) * len * 0.84, 0.92, bz + ((z1 - z0) / len) * (k / m - 0.5) * len * 0.84], [0, yaw, 0]));
        for (const y of [0.53, 1.31]) parts.push(part(box(0.085, 0.06, len * 0.88), 0xe9eef8, [bx + nx * 0.012 * side, y, bz + nz * 0.012 * side], [0, yaw, 0]));
      } else {
        for (const y of [0.72, 1.38]) parts.push(part(box(0.06, 0.085, len * 0.94), dark ? 0xd9c8b6 : 0xe2d2bd, [bx, y, bz], [0, yaw, 0]));
      }
    }
    // snow drifted against the foot of the fence on the inside
    const drift = Math.max(2, Math.round(len / 0.38));
    for (let k = 0; k < drift; k++) {
      const f = (k + 0.5) / drift;
      const side = (k + i) % 2 ? 0.2 : -0.17;
      if ((k * 5 + i * 3) % 4 === 0) smoothParts.push(part(ball(0.11, 8, 5), C.snow, [x0 + (x1 - x0) * f + nx * side, 0.01, z0 + (z1 - z0) * f + nz * side], [0, yaw + k, 0], [1.6, 0.4 + rng() * 0.25, 0.85]));
    }
  }
  const group = mesh(bakeShade(merged(parts), { low: 0, high: 1.1, tint: 0x6f6a8e, floor: 0.62, under: 0.4 }));
  if (smoothParts.length) {
    const drifts = mesh(smoothParts, plainSmooth);
    drifts.castShadow = false;
    group.add(drifts);
  }
  return group;
}

/** Gatehouse with gun turrets, used on the stone-walled camp. */
export function makeGatehouse() {
  const parts = [
    part(box(5.0, 0.4, 1.9), 0x5a5f70, [0, 0.2, 0]),
    part(box(4.7, 1.6, 1.6), 0x77717c, [0, 1.1, 0]),
    part(box(4.9, 0.22, 1.8), C.stoneDark, [0, 2.0, 0]),
    part(box(1.2, 1.3, 1.7), 0x2b2e38, [0, 0.75, 0]),
    part(box(1.5, 0.2, 1.75), C.stone, [0, 1.5, 0]),
  ];
  for (let i = 0; i < 7; i++) parts.push(part(box(0.42, 0.34, 0.42), i % 2 ? C.stone : C.stoneDark, [-2.1 + i * 0.7, 2.28, -0.62]));
  for (const x of [-1.2, 1.2]) parts.push(part(box(0.5, 1.7, 1.7), 0x625d69, [x, 1.05, 0]));
  for (const x of [-2.25, 2.25]) {
    parts.push(part(cyl(0.72, 0.78, 2.3, 8), 0x6d6874, [x, 1.15, 0]));
    parts.push(part(cyl(0.86, 0.82, 0.24, 8), C.stoneDark, [x, 2.4, 0]));
    parts.push(part(cyl(0.5, 0.6, 0.5, 8), C.ironLight, [x, 2.77, 0]));
    parts.push(part(cone(0.58, 0.55, 8), C.iron, [x, 3.28, 0]));
    parts.push(part(cyl(0.07, 0.09, 1.1, 6), C.ironDark, [x, 2.8, -0.75], [Math.PI / 2 - 0.12, 0, 0]));
  }
  return mesh(parts);
}
