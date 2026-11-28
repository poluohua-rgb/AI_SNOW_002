import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { Flame, frostMaterial } from './fx.js';
import { mulberry32 } from './util.js';

export { Flame };

const tmpColor = new THREE.Color();

export const C = {
  snow: 0xf6f9ff,
  snowShade: 0xdfe8f8,
  ground: 0xd3dbf0,
  floor: 0xb59c98,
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

const pineGeoms = {};
/** Snow-laden pine. detail 1: drooping boughs for trees seen up close; detail 0: stacked cones for forests. */
export function pineGeometry(variant = 0, detail = 1) {
  const key = `${variant}:${detail}`;
  if (pineGeoms[key]) return pineGeoms[key];
  const parts = [part(cyl(0.1, 0.17, 1.7, 6), C.trunk, [0, 0.85, 0])];
  if (detail === 0) {
    for (let i = 0; i < 3; i++) {
      const r = 0.92 - 0.24 * i;
      const y = 1.55 + i * 0.6;
      parts.push(part(cone(r, 1.05, 6), C.pine[(i + variant) % 3], [0, y, 0], [0, i * 0.5, 0]));
      parts.push(part(cone(r * 0.97, 0.84, 6), i % 2 ? C.snowShade : C.snow, [0.02, y + 0.16, 0.02], [0, i * 0.5 + 0.3, 0]));
    }
  } else {
    const tiers = 5;
    for (let i = 0; i < tiers; i++) {
      const k = i / (tiers - 1);
      const r = 1.0 * (1 - k * 0.72);
      const y = 1.35 + i * 0.48;
      const boughs = 7 - Math.floor(k * 2);
      parts.push(part(cone(r * 0.62, 0.75, 6), C.pine[(i + variant) % 3], [0, y + 0.22, 0], [0, i, 0]));
      ringOf(
        boughs,
        (a, j) => {
          const droop = 0.42 + ((j + i + variant) % 3) * 0.08;
          const len = r * (0.92 + ((j * 7 + i * 3 + variant) % 4) * 0.06);
          const d = len * 0.5 * Math.cos(droop) + 0.05;
          const pos = [Math.cos(a) * d, y + 0.12 - Math.sin(droop) * len * 0.5, -Math.sin(a) * d];
          parts.push(part(cone(r * 0.3, len, 4), C.pine[(j + i) % 3], [pos[0], pos[1] - 0.07, pos[2]], [0, a, -(Math.PI / 2 + droop)], [0.42, 1, 1]));
          parts.push(part(cone(r * 0.31, len * 1.0, 4), j % 3 === 0 ? C.snowShade : C.snow, [pos[0], pos[1] + 0.035, pos[2]], [0, a, -(Math.PI / 2 + droop)], [0.4, 1, 1.05]));
        },
        i * 0.45 + variant,
      );
    }
    parts.push(part(cone(0.17, 0.55, 5), C.snow, [0, 1.35 + tiers * 0.48 - 0.02, 0]));
  }
  pineGeoms[key] = merged(parts);
  return pineGeoms[key];
}

export function makePine(variant = 0, scale = 1) {
  const m = mesh(pineGeometry(variant, 1), plainFlat);
  m.scale.setScalar(scale);
  return m;
}

/** Dense forest drawn as one instanced mesh; `spots` is [[x, z, scale], ...]. */
export function makeForest(spots, detail = 0) {
  const inst = new THREE.InstancedMesh(pineGeometry(0, detail), plainFlat, spots.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  spots.forEach(([x, z, s], i) => {
    q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), i * 1.7);
    m.compose(new THREE.Vector3(x, 0, z), q, new THREE.Vector3(s, s * (0.9 + ((i * 13) % 7) * 0.04), s));
    inst.setMatrixAt(i, m);
  });
  inst.castShadow = true;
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

export function makeCliffs(width, depth, rng) {
  const parts = [];
  for (let i = 0; i < 58; i++) {
    const w = 6 + rng() * 9;
    const h = 5 + rng() * 10;
    const x = (rng() - 0.5) * width;
    const z = (rng() - 0.5) * depth;
    const turn = rng() * 0.6;
    parts.push(part(box(w, h, 5 + rng() * 5), [0x7f89a6, 0x929bb5, 0x6f7895][i % 3], [x, h / 2, z], [0, turn, (rng() - 0.5) * 0.12]));
    parts.push(part(box(w * 1.05, 0.8, 6 + rng() * 4), C.snow, [x, h + 0.3, z], [0, turn, 0]));
    parts.push(part(box(w * 0.5, 0.5, 6.5), C.snowShade, [x + w * 0.2, h * 0.55, z + 0.4], [0, turn, 0]));
  }
  return mesh(parts, plainFlat);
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
let cabinGlow;
const ROOFS = {
  blue: { roof: 0x3a5cc0, light: 0x4a70d4, dark: 0x27489f, snow: 0.22, frostTone: 0x9db8ee },
  red: { roof: 0xa8323c, light: 0xc0424a, dark: 0x7c2630, snow: 0.38, frostTone: 0xf0f3fa },
  gray: { roof: 0x77829f, light: 0x8792b0, dark: 0x5c6682, snow: 0.45, frostTone: 0xdde4f4 },
  city: { roof: 0x6a5852, light: 0x7a665e, dark: 0x51433f, snow: 0.7, frostTone: 0xf1f4fb },
};

/** Log cabin with a shingled, snow-patched roof. kind: 'blue' | 'red' | 'gray' | 'city' */
export function makeCabin(kind = 'blue', scale = 1) {
  if (!cabinCache[kind]) {
    const { roof, light, dark, snow, frostTone } = ROOFS[kind];
    const rng = mulberry32(kind.length * 7 + 3);
    const parts = [part(box(1.96, 0.16, 1.6), 0x6a6470, [0, 0.08, 0]), part(box(1.62, 0.9, 1.3), 0x5a3826, [0, 0.55, 0])];
    for (let i = 0; i < 4; i++) {
      const y = 0.26 + i * 0.2;
      const tone = i % 2 ? 0x87532f : 0x744429;
      for (const z of [-0.66, 0.66]) parts.push(part(cyl(0.105, 0.105, 1.92, 6), tone, [0, y, z], [0, 0, Math.PI / 2]));
      for (const x of [-0.84, 0.84]) parts.push(part(cyl(0.105, 0.105, 1.56, 6), i % 2 ? 0x744429 : 0x87532f, [x, y + 0.1, 0], [Math.PI / 2, 0, 0]));
    }
    parts.push(part(prism(1.8, 0.8, 1.38), 0x7a4a2e, [0, 1.0, 0]));
    const slope = Math.atan2(0.86, 1.02);
    const run = Math.hypot(0.86, 1.02) + 0.22;
    for (const side of [-1, 1]) {
      const mid = [side * (0.51 + 0.07), 1.0 + 0.43 - 0.045, 0];
      const rot = [0, 0, -side * slope];
      parts.push(part(box(run, 0.1, 2.0), dark, mid, rot));
      const up = [Math.cos(slope) * -side, Math.sin(slope)];
      for (let row = 0; row < 3; row++) {
        const along = (row - 1) * 0.42;
        for (let col = 0; col < 5; col++) {
          const z = -0.78 + col * 0.39 + (row % 2) * 0.1;
          const snowy = rng() < snow * (row === 2 ? 1.5 : row === 1 ? 0.7 : 0.45);
          parts.push(
            part(box(0.4, 0.06, 0.34), snowy ? (rng() > 0.5 ? C.snow : frostTone) : (row + col) % 2 ? roof : light, [mid[0] + up[0] * along, mid[1] + up[1] * along + 0.07, z], rot),
          );
        }
      }
      parts.push(part(box(0.22, 0.12, 2.04), C.snow, [side * 1.2, 0.98, 0], rot));
    }
    parts.push(part(box(0.3, 0.14, 2.04), C.snow, [0, 1.9, 0]));
    parts.push(part(box(0.3, 0.6, 0.3), 0x6d6772, [0.48, 1.62, -0.42]), part(box(0.38, 0.1, 0.38), C.snow, [0.48, 1.95, -0.42]));
    parts.push(part(box(0.56, 0.74, 0.08), 0x4a2e1f, [-0.36, 0.44, 0.75]), part(box(0.5, 0.5, 0.08), 0x4a2e1f, [0.44, 0.6, 0.75]));
    parts.push(part(box(0.3, 0.26, 0.3), 0x8a6a48, [1.08, 0.13, 0.5]), part(box(0.24, 0.2, 0.24), 0x9a7650, [1.06, 0.36, 0.48], [0, 0.4, 0]));
    cabinCache[kind] = merged(parts);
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
  g.add(mesh(cabinCache[kind]), new THREE.Mesh(cabinGlow, glowMat));
  g.scale.setScalar(scale);
  return g;
}

// ---------------------------------------------------------------- heaters

/**
 * kind: 'campfire' | 'base' (foundation ring) | 'furnace1' (stone) | 'furnace2' (stone on an iron skirt) |
 *       'furnace3' (iron stove) | 'pad' (burnt-out pit) | 'city' (tall black furnace)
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
    ringOf(11, (a, i) => parts.push(part(new THREE.DodecahedronGeometry(0.2 + (i % 3) * 0.03, 0), [0x8a7a6c, 0x6f6258, 0x7c6c60][i % 3], [Math.sin(a) * 0.78, 0.1, Math.cos(a) * 0.78], [i, i * 2, 0], [1.2, 0.8, 1])));
    ringOf(5, (a) => parts.push(part(cyl(0.065, 0.075, 1.05, 6), C.woodDark, [Math.sin(a) * 0.2, 0.36, Math.cos(a) * 0.2], [Math.cos(a) * 0.85, 0, -Math.sin(a) * 0.85])));
    parts.push(part(cyl(0.7, 0.7, 0.05, 14), 0x4a3a36, [0, 0.03, 0]));
    glow.push(part(cyl(0.5, 0.58, 0.05, 14), 0xffffff, [0, 0.06, 0]));
    flameSize = 0.95;
    flameY = 0.12;
    top = 1.3;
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
      smooth.push(part(lathe([[1.5, 0], [1.42, 0.3], [1.1, 0.75], [0.95, 0.95], [0, 0.95]], 12), C.iron, [0, 0, 0]));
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
    smooth.push(part(lathe([[0.9, 0.3], [0.86, 0.5], [0.7, 1.5], [0.64, 2.0], [0.7, 2.06], [0.7, 2.2], [0.55, 2.2], [0.55, 1.9]], 14), two ? 0x9d98a0 : 0xcbbfb2, [0, lift, 0]));
    parts.push(part(torus(0.82, 0.055, 14, 5), two ? C.ironLight : 0x8b6a4a, [0, 0.8 + lift, 0], [Math.PI / 2, 0, 0]));
    parts.push(part(torus(0.69, 0.05, 14, 5), two ? C.ironLight : 0x8b6a4a, [0, 1.65 + lift, 0], [Math.PI / 2, 0, 0]));
    ringOf(6, (a) => glow.push(part(box(0.1, 0.74, 0.06), 0xffffff, [Math.sin(a) * 0.765, 1.2 + lift, Math.cos(a) * 0.765], [0.1, a, 0, 'YXZ'])), 0.3);
    glow.push(part(cyl(0.55, 0.55, 0.04, 12), 0xffffff, [0, 2.0 + lift, 0]));
    flameY = 1.95 + lift;
    flameSize = two ? 1.35 : 1.2;
    top = 3.0 + lift;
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
    flameY = 3.15;
    flameSize = 1.35;
    top = 4.3;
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
      parts.push(part(torus(r, 0.07, 18, 5), C.gold, [0, y, 0], [Math.PI / 2, 0, 0]));
    ringOf(4, (a) => {
      parts.push(part(box(0.6, 1.0, 1.5), 0x2a2b33, [Math.sin(a + 0.78) * 2.3, 0.5, Math.cos(a + 0.78) * 2.3], [0, a + 0.78, 0]));
      parts.push(part(cyl(0.2, 0.2, 3.2, 6), 0x23252d, [Math.sin(a + 0.4) * 1.85, 2.1, Math.cos(a + 0.4) * 1.85]));
      parts.push(part(ball(0.28, 8, 6), 0x191b22, [Math.sin(a + 0.4) * 1.85, 3.8, Math.cos(a + 0.4) * 1.85]));
    });
    ringOf(8, (a) => glow.push(part(box(0.5, 0.36, 0.1), 0xffffff, [Math.sin(a) * 2.03, 0.95, Math.cos(a) * 2.03], [0, a, 0])));
    ringOf(6, (a) => glow.push(part(box(0.16, 0.9, 0.08), 0xffffff, [Math.sin(a) * 1.44, 2.95, Math.cos(a) * 1.44], [0, a, 0])), 0.4);
    glow.push(part(cyl(0.55, 0.55, 0.05, 12), 0xffffff, [0, 5.48, 0]));
    flameY = 5.4;
    flameSize = 1.5;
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
      else if (kind === 'campfire') glowMesh.material.color.setRGB(1.0 * level, 0.5 * level, 0.18 * level);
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
  const dark = style === 'wood';
  const town = style === 'town';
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
        parts.push(part(box(0.9, 0.5, len), 0x4f5466, [mx, 0.25, mz], [0, yaw, 0]));
        parts.push(part(box(0.8, 0.75, len), C.stoneDark, [mx, 0.82, mz], [0, yaw, 0]));
        parts.push(part(box(0.12, 0.62, len * 0.97), town ? 0x59627c : 0x3d70e2, [mx + nx * 0.42, 0.62, mz + nz * 0.42], [0, yaw, 0]));
        parts.push(part(box(0.12, 0.2, len * 0.97), town ? 0x8a93aa : C.blueLight, [mx + nx * 0.44, 1.0, mz + nz * 0.44], [0, yaw, 0]));
        parts.push(part(box(0.95, 0.14, len), C.stone, [mx, 1.26, mz], [0, yaw, 0]));
        const n = Math.max(2, Math.round(len / 1.1));
        for (let k = 0; k < n; k++) {
          const f = (k + 0.5) / n;
          parts.push(part(box(0.26, 0.2, 0.5), 0xa3a9b8, [x0 + (x1 - x0) * f + nx * 0.3, 1.42, z0 + (z1 - z0) * f + nz * 0.3], [0, yaw, 0]));
        }
      }
      parts.push(part(box(1.05, 0.4, 1.05), town ? 0x4a5066 : C.blueDark, [x0, 0.2, z0], [0, yaw, 0]));
      parts.push(part(box(0.92, 1.8, 0.92), town ? 0x666d84 : C.blue, [x0, 1.1, z0], [0, yaw, 0]));
      parts.push(part(box(1.1, 0.22, 1.1), town ? 0x8a93aa : C.blueLight, [x0, 2.05, z0], [0, yaw, 0]));
      for (const [cx, cz] of [
        [-1, -1],
        [1, -1],
        [-1, 1],
        [1, 1],
      ])
        parts.push(part(box(0.3, 0.3, 0.3), town ? 0x666d84 : C.blue, [x0 + (cx * Math.cos(yaw) + cz * Math.sin(yaw)) * 0.4, 2.3, z0 + (-cx * Math.sin(yaw) + cz * Math.cos(yaw)) * 0.4], [0, yaw, 0]));
      parts.push(part(box(0.5, 0.08, 0.5), C.snow, [x0, 2.2, z0], [0, yaw, 0]));
      continue;
    }

    const n = Math.max(2, Math.round(len / 0.3));
    for (let k = 0; k <= n; k++) {
      if (open && k > 0 && k < n) continue;
      const f = k / n;
      const end = k === 0 || k === n;
      const h = (end ? 1.95 : 1.6) * (0.93 + rng() * 0.14) * (dark ? 1.12 : 1);
      const r = end ? 0.21 : 0.16;
      const px = x0 + (x1 - x0) * f;
      const pz = z0 + (z1 - z0) * f;
      if (k === n) continue;
      const tone = (dark ? [0x6f4433, 0x62392b, 0x7a4d3a] : [0x9a5f3c, 0x8a5334, 0xa86c45])[(k + i) % 3];
      parts.push(part(cyl(r, r * 1.08, h, 6, true), tone, [px, h / 2, pz]));
      parts.push(part(cone(r, r * 1.7, 6), tone, [px, h + r * 0.85, pz]));
      parts.push(part(cone(r * 0.8, r * 1.5, 6), C.snow, [px, h + r * 1.15, pz]));
    }
    if (open) continue;
    if (style === 'redband') {
      for (const side of [-1, 1]) {
        parts.push(part(box(0.08, 0.5, len * 0.9), 0xa02c3a, [mx + nx * 0.2 * side, 0.9, mz + nz * 0.2 * side], [0, yaw, 0]));
        for (const y of [0.62, 1.2]) parts.push(part(box(0.1, 0.1, len * 0.96), 0xe2cdb2, [mx + nx * 0.21 * side, y, mz + nz * 0.21 * side], [0, yaw, 0]));
      }
    } else if (style === 'wood' || style === 'red') {
      for (const side of [-1, 1]) for (const y of [0.62, 1.2]) parts.push(part(box(0.07, 0.1, len * 0.96), dark ? 0xcdb8a2 : 0xe2cdb2, [mx + nx * 0.2 * side, y, mz + nz * 0.2 * side], [0, yaw, 0]));
    } else {
      for (const side of [-1, 1]) {
        parts.push(part(box(0.08, 0.66, len * 0.88), 0x2f52bd, [mx + nx * 0.2 * side, 0.8, mz + nz * 0.2 * side], [0, yaw, 0]));
        for (const y of [0.58, 0.8, 1.02]) parts.push(part(box(0.095, 0.035, len * 0.88), C.blueDark, [mx + nx * 0.205 * side, y, mz + nz * 0.205 * side], [0, yaw, 0]));
      }
    }
  }
  return mesh(parts);
}

/** Gatehouse with gun turrets, used on the stone-walled camp. */
export function makeGatehouse() {
  const parts = [
    part(box(5.0, 0.4, 1.9), 0x5a5f70, [0, 0.2, 0]),
    part(box(4.7, 1.6, 1.6), C.cream, [0, 1.1, 0]),
    part(box(4.9, 0.22, 1.8), C.stoneDark, [0, 2.0, 0]),
    part(box(1.2, 1.3, 1.7), 0x2b2e38, [0, 0.75, 0]),
    part(box(1.5, 0.2, 1.75), C.stone, [0, 1.5, 0]),
  ];
  for (let i = 0; i < 7; i++) parts.push(part(box(0.42, 0.34, 0.42), i % 2 ? C.stone : C.stoneDark, [-2.1 + i * 0.7, 2.28, -0.62]));
  for (const x of [-1.2, 1.2]) parts.push(part(box(0.5, 1.7, 1.7), C.creamShade, [x, 1.05, 0]));
  for (const x of [-2.25, 2.25]) {
    parts.push(part(cyl(0.72, 0.78, 2.3, 8), C.cream, [x, 1.15, 0]));
    parts.push(part(cyl(0.86, 0.82, 0.24, 8), C.stoneDark, [x, 2.4, 0]));
    parts.push(part(cyl(0.5, 0.6, 0.5, 8), C.ironLight, [x, 2.77, 0]));
    parts.push(part(cone(0.58, 0.55, 8), C.iron, [x, 3.28, 0]));
    parts.push(part(cyl(0.07, 0.09, 1.1, 6), C.ironDark, [x, 2.8, -0.75], [Math.PI / 2 - 0.12, 0, 0]));
  }
  return mesh(parts);
}
