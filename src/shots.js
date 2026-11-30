import * as THREE from 'three';
import { mulberry32, clamp, lerp, easeOut, easeOutBack } from './util.js';
import * as W from './world.js';
import { Flame, dirtTexture, frost, frostBase, frostIce } from './fx.js';
import { makeTower, makeHunter, makeBackdrop } from './endcard.js';
import { Settler, Bear, follow, setStyleGlow } from './actors.js';
import { gradeAt } from './grades.js';

// World anchors: blue camp at the origin, rival camp beside it, then three separate sets far apart.
const RX = -27;
const RZ = -6;
const LX = 200;
const VX = 400;
// hero pines around the lone camp
const TREE_AT = [[5.9, -7.0], [-7.6, -0.2], [-5, 9.5], [-2.6, 7.6], [-10.2, 8.6]];
const TREE_S = 0.8;
const EX = 600;
const END = 64.47;
// Scene events were first timed from a frame sheet whose labels ran 0.22 s early; shots replay that much later.
const LAG = 0.22;

const seg = (t, a, b) => clamp((t - a) / (b - a), 0, 1);
const sm = (k) => k * k * (3 - 2 * k);

/** Piecewise-linear track over [[time, value], ...]. */
function K(t, keys) {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t < keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], (t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0]));
  }
  return keys[keys.length - 1][1];
}

/** Step track: value of the last key at or before t. */
function S(t, keys) {
  let v = keys[0][1];
  for (const [time, value] of keys) if (t >= time) v = value;
  return v;
}

/** Stepped counter: [[start, end, from, to, steps], ...]; counts from `from` to `to` in `steps` equal ticks. */
function R(t, ramps) {
  let v = ramps[0][2];
  for (const [a, b, from, to, n] of ramps) {
    if (t < a) break;
    v = t >= b ? to : from + ((to - from) * Math.round(((t - a) / (b - a)) * n)) / n;
  }
  return v;
}

// ---------------------------------------------------------------- HUD tracks (values read off the reference)

const CUT = 28.55; // the first camp fades to black and the cut to the second one lands here
// Step tracks are keyed half a frame early so a 30 fps sample lands on the same side as the reference.
const fr = (keys) => keys.map(([f, v]) => [(f - 0.5) / 30, v]);
const POP = [
  [0, 1],
  ...fr([[286, 3], [447, 4], [448, 5], [632, 4], [633, 3], [721, 4], [722, 5], [723, 7], [833, 8], [834, 9], [835, 10], [837, 11], [838, 12], [839, 13], [841, 14]]),
  ...fr([[842, 15], [844, 16], [845, 17], [846, 18], [848, 19], [849, 20], [850, 21]]),
  [CUT, 2],
  ...fr([[1144, 1], [1363, 2], [1369, 3], [1375, 4]]),
];
// Counters tick in whole steps like the reference: [start, end, from, to, steps], fitted to the reference frame by frame.
const POP_RAMP = [[58.63, 59.197, 4, 858, 17]];
const WOOD = [
  [6.1763, 7.3342, 0, 1200, 52], [7.6551, 8.146, 1200, 0, 22], [11.3884, 12.2568, 0, 6000, 39], [13.1428, 13.7675, 6000, 0, 28],
  [19.6208, 20.7786, 0, 16000, 52], [20.7778, 20.9556, 16000, 10000, 8], [20.9611, 21.0944, 10000, 9000, 6], [22.7211, 23.4559, 9000, 0, 33],
  [26.2892, 26.6892, 0, 8500, 18], [27.0325, 27.5315, 8500, 0, 22], [27.7278, 28.0611, 0, 1822.5, 15], [28.0722, 28.45, 1822.5, 3888, 17],
  [CUT, CUT + 0.001, 3888, 0, 1], [34.7, 35.8667, 0, 600, 35], [36.2667, 36.4333, 600, 300, 5], [37.7, 37.8333, 300, 0, 4],
  [40.6667, 42.2, 0, 900, 46], [43.0, 43.9333, 900, 0, 28], [47.3, 49.1667, 0, 1745.45, 56], [49.175, 49.7, 1745.45, 2400, 21],
  [53.0193, 53.6468, 2400, 6000, 25], [56.1667, 57.2, 6000, 0, 31], [62.0819, 64.4756, 0, 14624.26, 86],
];
const MEAT = [
  [26.5559, 26.6892, 0, 9000, 6], [27.0325, 27.5315, 9000, 0, 22], [27.7278, 28.0611, 0, 1980, 15], [28.0722, 28.45, 1980, 4224, 17],
  [CUT, CUT + 0.001, 4224, 0, 1], [53.0193, 53.6468, 0, 4000, 25], [56.2, 57.1667, 4000, 0, 29], [63.91, 64.469, 0, 4060.42, 26],
];
// Thermometer readings by reference frame number (30 fps); the long chill of the lone camp is keyed as steps.
const chillSteps = [[34.12, -61], [34.88, -62], [35.88, -63], [36.62, -64], [37.38, -65], [38.12, -66], [38.88, -67], [39.88, -68], [40.62, -69], [41.68, -70]];
const TEMP = [
  ...[[0, -60], [149, -60], [150, -62], [151, -65], [152, -69], [153, -72], [154, -76], [155, -78], [156, -83], [157, -85], [158, -90], [269, -90],
    [270, -86], [271, -84], [272, -80], [273, -78], [274, -74], [275, -72], [276, -68], [277, -66], [278, -62], [279, -60], [280, -56], [281, -54],
    [282, -50], [437, -50], [438, -48], [439, -48], [440, -46], [441, -45], [442, -43], [443, -43], [444, -41], [445, -40], [714, -40], [729, -30],
    [838, -30], [839, -28], [840, -27], [841, -25], [842, -24], [843, -23], [844, -21], [845, -20], [846, -18], [847, -17], [848, -15]].map(([f, v]) => [f / 30, v]),
  [CUT - 0.01, -15], [CUT, -60],
  ...chillSteps.flatMap(([t, v]) => [[t - 0.02, v + 1], [t, v]]),
  [1341.1 / 30, -70], [1360 / 30, -59.4], [1383.2 / 30, -45], [1730.4 / 30, -45], [1773 / 30, -10],
];
const LOGO = [[0, 'tl'], [13.9, 'br'], [CUT, 'bl'], [39.3, 'br'], [50.6, 'tr'], [END, 'none']];

export function hudState(T) {
  const pop = T >= POP_RAMP[0][0] ? Math.round(R(T, POP_RAMP)) : S(T, POP);
  return {
    layout: T < CUT ? 'right' : 'left',
    hud: T < END,
    pop,
    wood: R(T, WOOD),
    meat: R(T, MEAT),
    showWood: T >= 6.2,
    showMeat: (T >= 26.4 && T < CUT) || T >= 52.2,
    temp: K(T, TEMP),
    logo: S(T, LOGO),
    fade: T < 28.5 ? 0.95 * seg(T, 27.95, 28.43) : 0.95 * (1 - seg(T, 28.5, 28.97)),
    white: T >= END ? 0.85 * (1 - seg(T, END, END + 0.4)) : 0.5 * seg(T, END - 0.12, END),
    thaw: seg(T, END + 1.4, END + 1.75),
    end: T >= END ? { t: T - END, logo: easeOut(seg(T, END + 0.25, END + 0.7)), cta: easeOutBack(seg(T, END + 0.65, END + 0.85)), store: seg(T, END + 0.9, END + 1.1) } : null,
  };
}

// ---------------------------------------------------------------- world

export function buildWorld(f) {
  const rng = mulberry32(11);
  const scene = f.scene;
  const dyn = (o) => {
    o.visible = false;
    scene.add(o);
    f.dynamic.push(o);
    return o;
  };
  const still = (o, x, z, s = 1) => {
    o.position.set(x, 0, z);
    if (s !== 1) o.scale.setScalar(s);
    scene.add(o);
    return o;
  };
  const floorMat = new THREE.MeshLambertMaterial({ color: W.C.floor, map: dirtTexture() });

  const stage = (cx, cz, R, fence, gaps, cabins = [], turn = 0) => {
    const g = new THREE.Group();
    g.position.set(cx, 0, cz);
    g.rotation.y = turn;
    const floor = new THREE.Mesh(new THREE.CircleGeometry(R * 1.01, 12), floorMat);
    floor.rotation.z = Math.PI / 2;
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = 0.03;
    floor.receiveShadow = true;
    const fenceMesh = W.makeFence(fence, R, gaps, rng);
    g.add(floor, fenceMesh);
    const built = cabins.map(([x, z, kind, scale = 1, rot]) => {
      const c = W.makeCabin(kind, scale);
      c.position.set(x, 0, z);
      c.rotation.y = rot != null ? rot : Math.atan2(-x, -z);
      c.userData.scale = scale;
      g.add(c);
      return c;
    });
    dyn(g);
    return { group: g, fence: fenceMesh, floor, cabins: built, R };
  };
  const heater = (kind, x, z, scale = 1) => {
    const h = W.makeHeater(kind);
    h.group.position.set(x, 0, z);
    h.group.scale.setScalar(scale);
    h.top *= scale;
    h.flameY *= scale;
    if (h.flame) f.flames.push(h.flame);
    dyn(h.group);
    return h;
  };
  const prop = (o, x, z, s = 1) => {
    o.position.set(x, 0, z);
    o.scale.setScalar(s);
    return dyn(o);
  };
  const actor = (a) => {
    dyn(a.group);
    f.actors.push(a);
    return a;
  };
  const ringCabins = (n, r, kind, scale, skip = -1) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      if (i === skip) continue;
      const a = ((i + 0.5) / n) * Math.PI * 2;
      out.push([Math.sin(a) * r, Math.cos(a) * r, kind, scale]);
    }
    return out;
  };
  const turn = -Math.PI / 12;

  const w = {};
  // --- set A: blue camp and the rival's camp
  w.b0 = stage(0, 0, 5, 'red', [6], [], -0.38);
  w.b1 = stage(0, 0, 5, 'blue', [6], [], -0.38);
  w.b2 = stage(0, 0, 6.2, 'blue', [6], [[0.5, 2.9, 'blue', 1, 0], [4.2, 0.6, 'blue', 1, -0.5]]);
  w.b3 = stage(0, 0, 7.2, 'blue', [8], [[-3.3, -0.7, 'blue', 1, 0.5], [3.1, -0.8, 'blue', 1, -0.4], [-1.0, 3.2, 'blue', 1, 0.1], [3.9, 2.9, 'blue', 1, -0.3]]);
  w.b4 = stage(0, 0, 8, 'stone', [7], [[-1.9, -3.2, 'blue', 0.92, 0.5], [-3.9, 2.4, 'blue', 0.92, 0.3], [1.0, 5.0, 'blue', 0.92, -0.1], [3.6, 0.3, 'blue', 0.92, -0.5], [2.6, -4.2, 'blue', 0.92, -0.3]]);
  w.b5 = stage(0, 0, 11.8, 'stone', [], [...ringCabins(10, 8.6, 'blue', 0.93), ...ringCabins(6, 4.8, 'blue', 0.93)]);
  w.gate = W.makeGatehouse();
  w.gate.position.set(-5.5, 0, -5.5);
  w.gate.scale.setScalar(1.2);
  w.gate.rotation.y = Math.PI / 4;
  w.b4.group.add(w.gate);
  w.red = stage(RX, RZ, 5.5, 'red', [6, 1], [[3.3, -2.7, 'city', 1.35, 0.1]], turn);
  w.redLate = stage(RX, RZ, 5.5, 'redband', [6, 1], [[3.3, -2.7, 'red', 1.35, 0.1]], turn);
  for (const st of [w.red, w.redLate]) {
    st.fence.scale.y = 0.82;
    for (const [x, z, s] of st === w.red ? [[-6.6, -3.6, 1.0], [-1.5, 1.0, 0.92]] : [[-3.4, -2.4, 0.8], [-4.4, 0.7, 0.85], [-1.7, 2.3, 0.9]]) {
      const p = W.makePine(1, s);
      p.position.set(x, 0, z);
      st.group.add(p);
    }
  }
  w.hA = { campfire: heater('campfire', 0, 0.2), base: heater('base', 0, 0), ring: heater('ring', 0, 0, 1.15), rust: heater('rust', 0, 0, 1.0), furnace1: heater('furnace1', 0, 0, 1.45), furnace2: heater('furnace2', 0, 0, 1.25), furnace3: heater('furnace3', 0, 0, 1.1), pad: heater('pad', 0, 0), dome: heater('dome', 0, 0), big: heater('city', 0, 0) };
  w.hR = heater('campfire', RX + 0.2, RZ + 1.0);
  w.pineA = prop(W.makePine(0, 0.85), 3.4, -3.0);
  w.pileA = prop(W.makeLogPile(10, 1.4, rng), 3.3, -2.9);
  w.pileBear = prop(W.makeLogPile(16, 2.4, rng), -3.4, -7.6);
  w.pileRed = prop(W.makeLogPile(22, 7, rng), RX, RZ);
  w.pileRed.add(W.makeWreck(5.5, rng));
  {
    // thin scatter of small pines on the plain around the two camps
    const around = [];
    for (let i = 0; i < 170; i++) {
      const a = rng() * Math.PI * 2;
      const r = 19 + rng() * 42;
      const x = Math.sin(a) * r;
      const z = Math.cos(a) * r * 0.8 - 4;
      if (Math.hypot(x - RX, z - RZ) < 11 || (x < -4 && x > RX - 6 && z > -24 && z < 3)) continue;
      around.push([x, z, 0.55 + rng() * 0.3]);
    }
    scene.add(W.makeForest(around));
  }
  w.pileMeat = prop(W.makeLogPile(16, 2.6, rng, 9), -5.7, -8.9);
  for (const [x, z, s] of [[RX - 5, RZ - 21, 1], [RX + 4, RZ - 22, 1.3], [RX + 9, RZ - 20, 0.9], [9, -15, 1.1], [-9, 12, 1.2]]) still(W.makeRock(x, s), x, z);
  for (const [x, z, s] of [[RX - 9, RZ - 22, 0.9], [RX + 1, RZ - 25, 0.95], [15, -13, 0.8], [16, 9, 0.85], [-12, 15, 0.75], [RX - 11, RZ + 9, 0.85]]) still(W.makePine(2, s), x, z);

  // --- set B: lone camp with scattered pines and a forest edge behind it
  w.c1 = stage(LX, 0, 5, 'wood', [3, 8]);
  w.c2 = stage(LX, 0, 6, 'wood', [8], [[-3.2, 1.9, 'gray', 1, 0.5], [3.3, 1.7, 'gray', 1, -0.5], [0.4, -3.6, 'gray', 1, 0]]);
  w.hB = { campfire: heater('campfire', LX, 0.3), base: heater('base', LX, 0), furnace1: heater('furnace1', LX, 0, 1.45), pad: heater('pad', LX, 0), dome: heater('dome', LX, 0, 0.85), next: heater('city', LX, 0, 0.8) };
  w.trees = TREE_AT.map(([x, z], i) => prop(W.makePine(i % 3), LX + x, z, TREE_S));
  w.pileB1 = prop(W.makeLogPile(9, 1.6, rng), LX + 5.2, -5.6);
  w.pileB2 = prop(W.makeLogPile(22, 2.8, rng, 12), LX - 7.2, 4.6);
  const sparse = [];
  const lone = [];
  for (let i = 0; i < 70; i++) {
    const x = (rng() - 0.5) * 90;
    const z = -14 + rng() * 60;
    if (Math.hypot(x, z) < 9.5 || (x < 0 && x > -14 && z > 0 && z < 13) || (Math.abs(x) < 18 && z < -4)) continue;
    const sc = 0.62 + rng() * 0.28;
    // the open ground left and below the camp is laid out by hand (next line) from the wide view at 54 s
    if (x > -21 && x < 7 && z > -6 && z < 17) continue;
    lone.push([LX + x, z, sc]);
  }
  lone.push([LX - 16.9, -2.2, 0.8], [LX - 12.6, 3.3, 0.78], [LX - 1.5, 13.3, 0.8]);
  lone.push([LX + 10.8, -15.4, 0.75], [LX + 12.4, -14.8, 0.7], [LX + 14.2, -20, 0.8], [LX + 16, -19.2, 0.72]);
  w.forestLone = W.makeForest(lone, 1);
  scene.add(w.forestLone);
  for (let i = 0; i < 420; i++) sparse.push([LX + (rng() - 0.5) * 170, -30 - rng() * 45, 1.3 + rng() * 0.9]);
  for (let i = 0; i < 260; i++) {
    const x = (rng() - 0.5) * 110;
    const z = -16 - rng() * 18;
    if (Math.abs(x) < 17 && z > -24) continue;
    sparse.push([LX + x, z, 0.6 + rng() * 0.35]);
  }
  w.forestFar = W.makeForest(sparse);
  scene.add(w.forestFar);
  {
    // forest wall behind the lone camp, only shown in the low-angle shot
    const near = [];
    for (let i = 0; i < 900; i++) near.push([LX - 36 + rng() * 72, -31 - rng() * rng() * 40, 0.72 + rng() * 0.22]);
    w.forestNear = dyn(W.makeForest(near, 2));
  }

  // --- set C: walled town in a forested valley
  const kinds = ['town', 'town2', 'town4', 'town3', 'town', 'town4', 'town2'];
  const inner = [[5, 5.5], [71, 5.5], [135, 4.9], [213, 4.6], [291, 5.0]].map(([deg, r]) => [Math.sin((deg * Math.PI) / 180) * r, Math.cos((deg * Math.PI) / 180) * r, 'town', 1.36]);
  const houses = [...inner, ...ringCabins(10, 9.2, 'town', 1.3)].map(([x, z, , sc], i) => [
    x + Math.sin(i * 2.7) * (i < 5 ? 0 : 0.3),
    z + Math.cos(i * 1.9) * (i < 5 ? 0 : 0.3),
    kinds[(i * 3) % 7],
    sc * (0.9 + ((i * 5) % 4) * 0.08),
    Math.atan2(-x, -z) + Math.sin(i * 3.1) * 0.5 + (i % 4 === 1 ? Math.PI / 2 : 0),
  ]);
  w.v1 = stage(VX, 0, TR, 'town', [], houses);
  w.v1.floor.material = new THREE.MeshLambertMaterial({ color: 0x864a40, map: floorMat.map });
  w.hV = heater('city', VX, 0, 0.94);
  const valley = [];
  for (let i = 0; i < 17000; i++) {
    const x = (rng() - 0.5) * 240;
    const z = -37 + rng() * 137;
    // clearings: thin the trees out where a slow noise field dips
    const patch = Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.17 - 0.4) + 0.6 * Math.sin((x + z) * 0.11);
    if (Math.hypot(x, z) < TR + 2.0 || z < x * 0.19 - 24.5 || rng() * 1.6 - 1.05 > patch) continue;
    valley.push([VX + x, z, (0.7 + rng() * 0.4) * 0.82]);
  }
  // a second, independent scatter thickens the forest without disturbing the layout drawn from the shared generator
  const rng2 = mulberry32(977);
  for (let i = 0; i < 7000; i++) {
    const x = (rng2() - 0.5) * 240;
    const z = -37 + rng2() * 137;
    const patch = Math.sin(x * 0.21 + 1.3) * Math.cos(z * 0.17 - 0.4) + 0.6 * Math.sin((x + z) * 0.11);
    if (Math.hypot(x, z) < TR + 2.4 || z < x * 0.19 - 24.5 || rng2() * 1.6 - 1.05 > patch) continue;
    valley.push([VX + x, z, 0.45 + rng2() * 0.3]);
  }
  // the forest runs right up to the foot of the rock wall
  const rng3 = mulberry32(555);
  for (let i = 0; i < 5200; i++) {
    const x = (rng3() - 0.5) * 130;
    const z0 = W.cliffFront(x) + 2.6;
    const z = z0 + rng3() * Math.max(0, x * 0.19 - 24.5 - z0);
    if (rng3() > 0.62) continue;
    valley.push([VX + x, z, 0.45 + rng3() * 0.32]);
  }
  scene.add(W.makeForest(valley, 0, false));
  still(W.makeCliffs(mulberry32(4242)), VX, 0);

  // --- set D: end card
  w.backdrop = dyn(makeBackdrop());
  w.backdrop.position.set(EX, 0, 0);
  w.tower = makeTower();
  w.tower.group.position.set(EX + 0.85, 0, -18);
  w.tower.group.rotation.y = -0.22;
  w.tower.group.scale.setScalar(1.0);
  scene.add(w.tower.group);
  w.towerFlame = new Flame(2.2, 1.3);
  w.towerFlame.group.position.set(EX + 0.85, 12.65, -18);
  w.archFlame = new Flame(2.4, 1.2);
  w.archFlame.group.position.set(EX + 0.55, 1.9, -16.5);
  f.flames.push(w.towerFlame, w.archFlame);
  dyn(w.towerFlame.group);
  dyn(w.archFlame.group);
  w.hunter = makeHunter();
  w.hunter.group.rotation.y = Math.PI;
  dyn(w.hunter.group);
  for (const [x, z, r, sc] of [[-8.6, -3, 2.2, 2.6], [7.3, -2, -0.75, 2.3], [-13, -24, 0.4, 2.4], [15.5, -26, -0.3, 2.4], [-5.0, -30, 0.2, 2.2], [8, -33, -0.2, 2.2]]) {
    const c = W.makeCabin('snowy', sc);
    c.position.set(EX + x, 0, z);
    c.rotation.y = r;
    scene.add(c);
  }
  for (const [x, z, sc] of [[9.6, -12, 0.9], [-17, -30, 1.3]]) still(W.makePine(1, sc), EX + x, z);
  const endFence = W.makeFence('wood', 3.2, [3, 4, 5, 6, 7, 8, 9], rng);
  endFence.position.set(EX - 7.6, 0, 3.2);
  scene.add(endFence);

  // --- cast
  w.hero = actor(new Settler('blue', 0));
  w.rival = actor(new Settler('red', 1));
  w.blues = [0, 1, 2, 3, 4, 5].map((i) => actor(new Settler('blue', i + 2)));
  w.tans = [0, 1, 2, 3, 4].map((i) => actor(new Settler('tan', i + 8)));
  w.folk = ['tan', 'teal', 'rose', 'olive', 'teal', 'tan', 'rose', 'olive', 'tan', 'teal'].map((s, i) => actor(new Settler(s, i + 13)));
  w.bearA = actor(new Bear());
  w.bearS = actor(new Bear(true));
  w.bearB = actor(new Bear());
  w.bearA.baseScale = 1.05;
  w.bearS.baseScale = 1.85;
  w.bearS.material.color.set(0x8f8b92);
  w.bearB.baseScale = 1.4;
  // The rival camp once the gate has shut behind the hero (built last so the random layout above is unchanged).
  w.redShut = stage(RX, RZ, 5.5, 'redband', [], [[3.3, -2.7, 'red', 1.35, 0.1]], turn);
  w.redShut.fence.scale.y = 0.82;
  for (const [x, z, sc] of [[-6.6, -3.6, 1.0], [-1.5, 1.0, 0.92]]) {
    const p = W.makePine(1, sc);
    p.position.set(x, 0, z);
    w.redShut.group.add(p);
  }
  return w;
}

// ---------------------------------------------------------------- shots

const FOLK_STYLES = ['tan', 'teal', 'rose', 'olive'];
/** Radius of the walled town's floor. */
const TR = 12.4;

export function buildShots(f) {
  const w = f.world;
  const hud = f.hud;
  const { hero, rival, blues, tans, folk, bearA, bearS, bearB } = w;

  /** Camera track over [[t, tx, tz, dist, pitch, yaw], ...] with eased segments. */
  const camK = (T, keys) => {
    let i = 0;
    while (i < keys.length - 2 && T >= keys[i + 1][0]) i++;
    const a = keys[i];
    const b = keys[Math.min(i + 1, keys.length - 1)];
    const k = sm(seg(T, a[0], b[0] === a[0] ? a[0] + 1 : b[0]));
    f.cam(lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k), lerp(a[4], b[4], k), lerp(a[5] || 0, b[5] || 0, k), lerp(a[6] || 30, b[6] || 30, k));
  };
  /** Same keys as camK but linear between them (steady pans). */
  const camLin = (T, keys) => {
    let i = 0;
    while (i < keys.length - 2 && T >= keys[i + 1][0]) i++;
    const a = keys[i];
    const b = keys[i + 1];
    const k = seg(T, a[0], b[0]);
    f.cam(lerp(a[1], b[1], k), lerp(a[2], b[2], k), lerp(a[3], b[3], k), lerp(a[4], b[4], k), 0, lerp(a[5], b[5], k));
  };
  const A = (actor, T, keys, dt) => {
    actor.group.visible = true;
    actor.pose = 'idle';
    actor.carry = false;
    if (actor.stack) actor.stack.scale.set(1.15, 1.4, 1.15);
    actor.lift = 0;
    return follow(actor, T, keys, dt);
  };
  const face = (actor, x, z) => {
    actor.yaw = Math.atan2(x - actor.pos.x, z - actor.pos.z);
  };
  const B = (bear, T, keys, dt) => {
    bear.group.visible = true;
    bear.rear = 0;
    bear.roar = 0;
    bear.flash = 0;
    bear.tilt = 0;
    bear.group.scale.setScalar(bear.baseScale);
    return follow(bear, T, keys, dt);
  };
  const above = (actor, dy = 1.5) => f.proj(actor.pos.x, dy, actor.pos.z);
  const emoji = (actor, text, dy = 1.9) => {
    const p = above(actor, dy);
    hud.sprite('emoji', p.x, p.y, { text });
  };
  const bubble = (x, z, top) => {
    const p = f.proj(x, top + 0.5, z);
    hud.sprite('bubble', p.x - 8, p.y, { ay: 100 });
  };
  const bubbleOk = (x, z, top) => {
    const p = f.proj(x, top + 0.5, z);
    hud.sprite('bubbleOk', p.x - 8, p.y, { ay: 100 });
  };
  /** Pointer hand over [[t, x, z], ...] in world space; fades in/out at the ends. */
  const hand = (T, keys) => {
    const t0 = keys[0][0];
    const t1 = keys[keys.length - 1][0];
    if (T < t0 || T > t1) return;
    let i = 0;
    while (i < keys.length - 2 && T >= keys[i + 1][0]) i++;
    const k = sm(seg(T, keys[i][0], keys[i + 1][0]));
    const p = f.proj(lerp(keys[i][1], keys[i + 1][1], k), 0.6, lerp(keys[i][2], keys[i + 1][2], k));
    hud.sprite('hand', p.x, p.y, { ax: 5, ay: 30, opacity: Math.min(1, (T - t0) / 0.15, (t1 - T) / 0.15) });
  };
  /** Pointer hand in screen px over [[refTime, x, y], ...] (fingertip position); t0 is the shot's start. */
  const handPx = (T, t0, keys) => {
    const ks = keys.map(([r, x, y]) => [r - LAG * Math.min(1, (r - t0) / 0.8), x, y]);
    const a = ks[0][0];
    const b = ks[ks.length - 1][0];
    if (T < a || T > b) return;
    let i = 0;
    while (i < ks.length - 2 && T >= ks[i + 1][0]) i++;
    const k = sm(seg(T, ks[i][0], ks[i + 1][0]));
    hud.sprite('hand', lerp(ks[i][1], ks[i + 1][1], k), lerp(ks[i][2], ks[i + 1][2], k), { ax: 5, ay: 30, opacity: Math.min(1, (T - a) / 0.12, (b - T) / 0.12) });
  };
  /** Show a heater; lit 0 = cold, 1 = burning (red = smouldering pit). */
  const fire = (key, h, x, intensity, lit = 1, red = false) => {
    f.show(h.group);
    h.setLit(lit, red);
    f.light(x, h.flameY + 1, 0.3, intensity * lit);
    if (h.flame && lit > 0.5 && h.kind !== 'campfire') f.smoke(key, x, h.flameY + 1.2 * h.group.scale.y, 0, 0.5 + h.flameY * 0.2);
    return h;
  };
  const fireA = (T, kind, intensity, lit = 1, red = false) => fire('A', w.hA[kind], 0, intensity, lit, red);
  const fireB = (kind, intensity, lit = 1, red = false) => fire('B', w.hB[kind], LX, intensity, lit, red);
  const rise = (st, k) => {
    f.show(st.group);
    st.fence.scale.y = Math.max(0.001, easeOutBack(k));
  };
  /** New structures arrive iced over and thaw between a and b. */
  const ice = (T, a, b) => {
    frost.value = 1 - sm(seg(T, a, b));
  };
  /** Orange burst at a furnace when it lights. */
  const ignite = (T, t0, x, y, z, size) => {
    const k = seg(T, t0, t0 + 0.4);
    if (k <= 0 || k >= 1) return;
    f.star(x, y, z, size * (0.3 + 0.7 * easeOut(k)), 0.7 * (1 - k * k), 0xff7a30, T * 2);
    f.star(x, y, z, size * (0.18 + 0.3 * easeOut(k)), 0.8 * (1 - k), 0xffb060, -T * 3);
    if (f.hit(t0)) f.puff(x, y, z, 14, 4, 0.25, 0xff9a40, 0.95, 3, 0.5, 2.5);
  };
  const muzzleAt = new THREE.Vector3();
  /** Rifle fire: periodic muzzle flashes and a tracer puff. */
  const shoot = (s, T, phase, rate = 3.2) => {
    s.pose = 'aim';
    const k = (T * rate + phase) % 1;
    if (k < 0.16) {
      s.group.updateMatrixWorld(true);
      s.muzzle(muzzleAt);
      f.star(muzzleAt.x, muzzleAt.y, muzzleAt.z, 1.1 - k * 3, 1, 0xffd070, phase * 5);
    }
  };
  const sparks = (T, x, y, z, rate = 9) => {
    const p = f.proj(x, y, z);
    const i = Math.floor(T * rate);
    hud.sprite('spark', p.x + ((i * 37) % 40) - 20, p.y + ((i * 53) % 30) - 15, { scale: 0.5 + ((i * 17) % 5) * 0.12, rot: i * 40 });
  };

  /** Lone camp: as the fire runs low the snow closes in on the floor from the fence inwards. */
  const chill = (T) => {
    const keys = [[33.5, 5.6], [36.0, 4.9], [38.0, 4.5], [39.4, 4.0], [40.2, 2.6], [41.3, 1.4]];
    if (T <= keys[0][0]) return;
    let i = 0;
    while (i < keys.length - 2 && T >= keys[i + 1][0]) i++;
    f.snowIn(LX, 0.3, lerp(keys[i][1], keys[i + 1][1], seg(T, keys[i][0], keys[i + 1][0])));
  };

  const shots = [];
  const shot = (t1, update, lag = LAG) =>
    shots.push({
      t1,
      lag,
      update: (T, dt) => {
        const g = gradeAt(T);
        if (g) f.grade = g;
        w.trees.forEach((t, i) => {
          t.scale.setScalar(TREE_S);
          t.rotation.z = 0;
          t.position.set(LX + TREE_AT[i][0], 0, TREE_AT[i][1]);
        });
        w.forestLone.visible = true;
        w.forestFar.visible = true;
        w.c1.fence.scale.y = 1;
        setStyleGlow(FOLK_STYLES, 0);
        w.c2.group.position.set(LX, 0, 0);
        w.c2.fence.visible = true;
        w.redLate.group.position.x = RX;
        w.b3.group.position.x = 0;
        w.hR.group.position.x = RX + 0.2;
        update(T, dt);
      },
    });

  // 1. rival camp: the hero is thrown out
  shot(2.57, (T, dt) => {
    camK(T, [[0, RX + 0.1, RZ - 7.5, 31.5, 30.5, 0, 26], [2.57, RX + 0.2, RZ - 7.7, 31.5, 30.5, 0, 26]]);
    f.show(T < 1.64 ? w.red.group : w.redShut.group, w.hR.group);
    if (T > 1.6) {
      const env = Math.sin(Math.PI * seg(T, 1.6, 2.2) ** 0.7);
      f.aura(RX, RZ, 5.25, 3.6, Math.min(1, env * 1.3), 0xffa488);
      f.ember(RX, RZ, 5.9, 0.4 * env, 0xf0a8a0);
    }
    f.shade = 0.62;
    f.light(RX + 0.2, 1.2, RZ + 1.0, 8);
    f.glow(RX + 0.2, RZ + 1.0, 1.6, 0.16);
    A(rival, T, [[0, RX + 1.0, RZ - 9.9], [0.44, RX + 1.0, RZ - 5.0], [0.78, RX + 1.0, RZ - 3.3], [1.5, RX + 0.8, RZ - 3.5], [2.0, RX + 0.7, RZ - 3.8], [2.6, RX + 0.7, RZ - 3.8]], dt);
    if (T < 0.5) {
      rival.pose = 'arms';
      rival.yaw = 0;
      const p = above(rival, 1.3);
      hud.sprite('wait', p.x + 36, p.y - 54, { scale: 0.8 + 0.04 * Math.sin(T * 30) });
    }
    if (T > 1.66) {
      rival.pose = 'cheer';
      face(rival, RX, RZ - 9);
      emoji(rival, '😛');
    }
    A(hero, T, [[0, RX - 0.3, RZ - 3.2], [1.0, RX - 0.3, RZ - 3.2], [1.15, RX + 0.1, RZ - 3.6], [1.25, RX + 0.1, RZ - 3.6], [1.62, RX + 0.9, RZ - 8.5], [2.6, RX + 1.0, RZ - 8.7]], dt);
    if (T < 1.0) hero.yaw = 0.55;
    if (T > 1.25) {
      hero.lift = Math.sin(Math.PI * seg(T, 1.25, 1.62)) * 1.7;
      if (T > 1.62) face(hero, RX, RZ + 9);
      emoji(hero, T < 2.1 ? '😵' : '😟', 1.9 + hero.lift);
    }
    B(bearA, T, [[0, RX - 2.6, RZ - 21.0], [2.3, RX - 0.5, RZ - 11.1], [2.6, RX - 0.4, RZ - 10.9]], dt);
    if (T > 2.25) {
      face(bearA, RX + 0.9, RZ - 8.5);
      bearA.rear = sm(seg(T, 2.3, 2.55));
      bearA.roar = bearA.rear;
    }
  });

  // 2. he runs for his own camp
  shot(4.0, (T, dt) => {
    f.show(w.redShut.group, w.hR.group, w.b0.group, w.pineA, w.hA.campfire.group);
    f.shade = 0.62;
    f.light(0, 1.2, 0.2, 12);
    f.glow(0, 0.2, 2.4, 0.2);
    A(hero, T, [[2.57, RX + 1.0, RZ - 8.7], [3.05, -18.2, -8.2], [3.68, -2.3, -5.7], [3.8, -2.1, -5.1]], dt);
    {
      // the camera rides with the runner while pulling back and tilting down
      const k = seg(T, 2.57, 3.78);
      f.cam(hero.pos.x - lerp(0.6, 1.6, k), hero.pos.z + lerp(0, 0.7, k), lerp(41, 46, sm(k)), lerp(41, 45, sm(k)), 0, 26);
    }
    hero.pose = 'flee';
    emoji(hero, '😱');
    A(rival, T, [[2.5, RX + 0.7, RZ - 3.8], [2.6, RX + 0.7, RZ - 3.8]], dt);
    rival.pose = 'cheer';
    B(bearA, T, [[2.57, RX - 0.4, RZ - 10.9], [2.9, RX - 0.6, RZ - 11.1], [3.8, -13.5, -12.6]], dt);
    bearA.rear = 1 - sm(seg(T, 2.57, 2.9));
  });

  // 3. blizzard, first tree, first fuel
  shot(8.0, (T, dt) => {
    camK(T, [[4.0, -3.7, -4.4, 46, 45, 0, 26], [4.3, -0.9, -4.3, 46, 45, 0, 26], [8.0, -0.9, -4.3, 46, 45, 0, 26]]);
    f.show(T < 4.66 ? w.b0.group : w.b1.group, w.hA.campfire.group);
    w.b1.fence.scale.y = 1;
    f.light(0, 1.2, 0.2, 6);
    f.glow(0, 0.2, 2.0, 0.12);
    f.mist(0, 0, seg(T, 4.55, 5.1), 5, 0.12, 0.3);
    if (T < 7.0) {
      f.show(w.pineA);
      w.pineA.rotation.z = T > 6.0 ? Math.sin(T * 40) * 0.05 : 0;
    } else if (T < 7.9) f.show(w.pileA);
    A(hero, T, [[4.0, -2.1, -5.1], [4.3, -1.5, -3.6], [4.75, -0.7, -2.3], [5.6, -0.7, -2.3], [6.0, 2.3, -2.5], [8.0, 2.3, -2.5]], dt);
    if (T >= 6.0 && T < 7.1) {
      hero.pose = 'chop';
      face(hero, 3.4, -3.0);
      f.floats(T, 6.0, 7.05, 6, 3.7, 2.2, -3.0);
    }
    B(bearA, T, [[4.0, -11, -12.6], [4.6, -3.6, -9.0], [5.6, -3.5, -8.8], [6.3, -3.3, -7.6], [8.0, -3.0, -7.0]], dt);
    if (T > 4.6) face(bearA, 0, 0);
    bearA.rear = Math.max(sm(seg(T, 4.5, 4.75)) * (1 - sm(seg(T, 5.6, 5.9))), sm(seg(T, 7.4, 7.8)));
    bearA.roar = bearA.rear;
    if (T > 5.45 && T < 7.95) bubble(0, 0.2, 1.3);
    f.arc(T, 7.25, 8.0, above(hero, 1.2), f.proj(0, 0.8, 0.2), 12, 'logGlow', 90);
  });

  // 4. the first furnace
  shot(9.5, (T, dt) => {
    camK(T, [[8.0, -0.9, -4.3, 46, 45, 0, 26], [8.6, -0.5, -3.4, 46, 45, 0, 26], [9.15, -0.5, -3.4, 46, 45, 0, 26], [9.5, -1.6, -4.6, 45, 45, 0, 26]]);
    const F1 = w.hA.furnace1;
    if (T < 8.62) {
      f.show(w.b1.group);
      w.b1.fence.scale.y = 1;
      if (T < 8.3) f.show(w.hA.base.group);
      else {
        fireA(T, 'furnace1', 0, 0);
        F1.group.scale.setScalar(1.45 * easeOutBack(seg(T, 8.3, 8.5)));
      }
    } else {
      F1.group.scale.setScalar(1.45);
      fireA(T, 'furnace1', 40);
      ignite(T, 8.62, 0, F1.flameY + 0.4, 0, 5);
      f.glow(0, 0, 7.5, 0.5 - 0.2 * seg(T, 8.8, 9.5));
      f.ember(0, 0, 6.6, 0.7 - 0.3 * seg(T, 8.9, 9.5));
      f.bloom(0, F1.flameY, 0, 7, 0.75 * (1 - 0.6 * seg(T, 8.8, 9.4)));
      f.mist(0, 0, seg(T, 8.7, 9.46), 6.2, 0.15);
      if (T > 8.72) {
        rise(w.b2, seg(T, 8.72, 8.88));
        ice(T, 9.05, 9.5);
      } else {
        f.show(w.b1.group);
        w.b1.fence.scale.y = 0.001;
      }
    }
    A(hero, T, [[8.0, 2.3, -2.5], [8.4, 2.3, -1.6], [9.0, 2.3, -1.6], [9.5, -2.2, -2.0]], dt);
    if (T > 9.2) {
      A(blues[0], T, [[9.2, -1.0, 2.6], [9.5, -2.4, 1.2]], dt);
      A(blues[1], T, [[9.2, 3.4, 0.4], [9.5, 2.2, -1.4]], dt);
    }
    B(bearA, T, [[8.0, -3.0, -7.0], [9.5, -2.6, -7.6]], dt);
    if (T > 9.35) bubble(0, 0, F1.top);
  }, 0);

  // 5. bear at the fence, the haul goes into the furnace
  shot(14.0, (T, dt) => {
    camK(T, [[9.5, -1.6, -4.6, 45, 45, 0, 26], [9.9, -2.6, -5.3, 39, 45, 0, 26], [11.5, -2.6, -5.3, 39, 45, 0, 26], [12.5, -1.3, -2.0, 48, 45, 0, 26], [13.9, -1.3, -2.0, 48, 45, 0, 26], [14.0, -0.5, 0.3, 49, 45, 0, 26]]);
    f.show(w.b2.group);
    w.b2.fence.scale.y = 1;
    const h = T < 13.1 ? fireA(T, 'furnace1', 40) : fireA(T, 'pad', 10, 0.4, true);
    f.glow(0, 0, 7.2, 0.3);
    const fight = T < 10.9;
    if (fight) {
      B(bearA, T, [[9.5, -2.6, -7.6], [9.8, -2.6, -7.6]], dt);
      face(bearA, 0, 0);
      bearA.rear = 0.6 + 0.4 * Math.sin(T * 9);
      bearA.roar = 1;
      bearA.flash = (T * 4) % 1 < 0.3 ? 0.8 : 0;
      sparks(T, -2.2, 1.3, -6.6);
      f.bar(-2.6, 3.6, -7.6, 1 - seg(T, 9.7, 10.85), '#e2333d');
    } else if (T < 11.9) f.show(w.pileBear);
    f.floats(T, 11.15, 11.9, 8, -3.4, 1.2, -7.4);
    const spots = [[-2.2, -4.2], [-1.2, -4.4], [-3.0, -3.6]];
    [hero, blues[0], blues[1]].forEach((s, i) => {
      const [x, z] = spots[i];
      A(s, T, [[9.5, i === 0 ? -2.2 : i === 1 ? -2.4 : 2.2, i === 0 ? -2.0 : i === 1 ? 1.2 : -1.4], [9.9, x, z], [10.95, x, z], [11.4, -3.0 + i * 0.8, -7.0 - i * 0.2], [11.7, -3.0 + i * 0.8, -7.0 - i * 0.2], [12.4, -3.0 + i * 0.45, -0.4 + i * 1.0], [14, -3.0 + i * 0.45, -0.4 + i * 1.0]], dt);
      if (T > 9.9 && fight) {
        face(s, -2.6, -7.6);
        shoot(s, T, i * 0.37);
      }
      if (T > 11.6 && T < 13.3) s.carry = true;
      if (T > 12.4) face(s, 0, 0);
    });
    if (T < 13.1) bubble(0, 0, h.top);
    f.arc(T, 12.85, 13.65, above(blues[0], 2.2), f.proj(0, T < 13.1 ? h.top - 0.6 : 1.0, 0), 26, 'logGlow', 120, 60);
  });

  // 6. second furnace, the squad heads out
  shot(16.0, (T, dt) => {
    camK(T, [[14.0, -0.5, 0.3, 49, 45, 0, 26], [14.35, -0.5, 0.3, 49, 45, 0, 26], [14.85, -0.2, 0.3, 50, 45, 0, 26], [15.08, -0.8, 0.5, 51, 45, 0, 26], [15.78, -9.5, -2, 58, 45, 0, 26]]);
    if (T < 14.15) {
      f.show(w.b2.group);
      w.b2.fence.scale.y = 1;
    } else {
      rise(w.b3, seg(T, 14.15, 14.5));
      ice(T, 14.3, 14.7);
    }
    fireA(T, 'furnace2', 60);
    ignite(T, 14.02, 0, w.hA.furnace2.flameY + 0.4, 0, 6);
    f.glow(0, 0, 8.2, 0.32 + 0.22 * (1 - seg(T, 14.0, 14.6)));
    f.mist(0, 0, seg(T, 14.22, 14.82), 7.2, 0.45);
    if (T > 14.95 && T < 15.5) bubble(0, 0, w.hA.furnace2.top);
    [hero, ...blues.slice(0, 4)].forEach((s, i) => {
      A(s, T, [[14.0, -3.0 - i * 0.5, 0.9 + (i % 2) * 0.7], [15.1, -3.0 - i * 0.5, 0.9 + (i % 2) * 0.7], [15.45, -7.4 + i * 0.4, -1.6 + (i % 2) * 0.5], [15.8, -10.8 - i * 0.7, -1.4 + (i % 2) * 0.6]], dt);
    });
    w.redLate.fence.visible = true;
    w.redLate.group.scale.setScalar(1);
    // the pan already finds the rival camp at the frame edge: it stands in here closer than its own set does
    w.redLate.group.position.x = RX + 10;
    w.hR.group.position.x = RX + 10.2;
    f.show(w.redLate.group, w.hR.group);
  });

  // 7. the rival's camp falls
  shot(21.5, (T, dt) => {
    // settles on the rival camp, pushes in as the raid starts, then swings after the carriers; the cut lands mid-swing
    camK(T, [[16.0, RX + 7.0, RZ + 0.6, 46, 45], [16.42, RX + 0.4, RZ - 0.5, 44, 45], [18.78, RX + 0.4, RZ - 0.5, 44, 45], [19.28, RX - 1.1, RZ - 2.0, 41, 45], [20.85, RX - 1.1, RZ - 2.0, 41, 45]]);
    if (T > 20.85) camLin(T, [[20.85, RX - 1.1, RZ - 2.0, 41, 45, 30], [20.98, RX + 2.7, RZ - 0.3, 39.5, 45.3, 30], [21.18, RX + 4.9, RZ + 0.9, 35.5, 45.8, 30], [21.28, RX + 5.5, RZ + 0.9, 33.5, 46, 30], [21.6, RX + 7, RZ + 0.9, 33, 46, 30]]);
    const razed = T >= 20.2;
    if (T < 16.22) {
      // the home camp is still at the frame edge while the pan settles
      w.b3.group.position.x = RX + 17;
      w.b3.fence.scale.y = 1;
      f.show(w.b3.group);
    }
    w.redLate.fence.visible = true;
    w.redLate.group.scale.setScalar(1);
    if (!razed) {
      f.show(w.redLate.group, w.hR.group);
      f.light(RX + 0.2, 1.2, RZ + 1.0, 14);
      f.glow(RX + 0.2, RZ + 1.0, 2.6, 0.3);
      A(rival, T, [[16, RX - 0.6, RZ - 3.4], [19, RX - 0.6, RZ - 3.4], [19.8, RX - 3.5, RZ + 1.5], [20.4, RX - 9, RZ + 6]], dt);
      if (T < 19) {
        rival.pose = 'arms';
        face(rival, RX - 4.6, RZ - 9.5);
      }
    } else if (T < 20.97) {
      // the palisade lies flattened around the stripped camp, then the whole site closes up
      const k = Math.max(0.001, 1 - sm(seg(T, 20.8, 20.97)));
      f.show(w.redLate.group, w.pileRed);
      w.redLate.fence.visible = false;
      w.redLate.group.scale.setScalar(k);
      w.pileRed.scale.setScalar(k);
    }
    // the bear paces at the fence: up on its hind legs to roar, down on all fours between
    B(bearS, T, [[16.0, RX - 4.9, RZ - 9.4], [16.38, RX - 4.3, RZ - 9.6], [16.78, RX - 4.3, RZ - 9.5], [17.28, RX - 4.2, RZ - 9.2], [18.28, RX - 3.9, RZ - 8.2], [18.78, RX - 4.1, RZ - 10.6], [19.28, RX - 3.8, RZ - 9.4], [19.58, RX - 4.1, RZ - 10.2], [19.98, RX - 5.2, RZ - 9.0], [20.28, RX - 3.25, RZ - 9.3], [20.58, RX - 4.1, RZ - 6.8], [20.75, RX - 3.1, RZ - 5.8], [21.5, RX - 3.1, RZ - 5.8]], dt);
    face(bearS, RX, RZ);
    bearS.pos.z += 1.3;
    bearS.pos.x += 0.5;
    bearS.rear = 0.42 * Math.max(1 - sm(seg(T, 16.12, 16.3)), sm(seg(T, 16.98, 17.2)) * (1 - sm(seg(T, 18.5, 18.7))), sm(seg(T, 19.78, 19.93)) * (1 - sm(seg(T, 20.13, 20.25))), sm(seg(T, 20.4, 20.53)) * (1 - sm(seg(T, 20.63, 20.76))));
    if (T < 20.4) {
      const hitK = (T * 3) % 1;
      bearS.flash = 0;
      bearS.roar = bearS.rear;
      f.star(RX - 3.4, 1.6, RZ - 6.3, 3.4 - hitK * 1.6, 0.75 * (1 - hitK), 0xff4038, T);
      sparks(T, RX - 3.6, 1.2, RZ - 6.6, 7);
    }
    // the squad torches the palisade
    if (T > 17.75 && T < 18.85) {
      for (let j = 0; j < 3; j++) {
        const fl = 0.75 + 0.25 * Math.sin(T * 31 + j * 2.1);
        f.star(RX + 2.2 + j * 0.9, 1.3 + 0.3 * j, RZ + 5.0 - j * 0.55, 2.6 * fl, 0.85, j === 1 ? 0xffc050 : 0xff7a28, T * 2 + j);
      }
      if ((T * 12) % 1 < dt * 12) f.puff(RX + 3.1, 1.4, RZ + 4.6, 3, 1.6, 0.5, 0xff9a40, 0.8, 2.2, 0.4, 2);
    }
    const posts = [[4.6, 6.4], [3.4, 6.9], [5.6, 5.6], [2.6, 7.6], [6.3, 6.6]];
    const inside = [[-2.6, 1.0], [-0.4, 3.0], [2.2, 1.6], [1.0, -2.2], [-2.8, -2.0]];
    // the carriers hold their place on screen while the camera swings after them
    const leave = [
      [[0.84, 4.27], [2.11, 4.3], [2.87, 4.15]],
      [[3.1, 1.65], [4.16, 3.5], [4.62, 3.9]],
      [[4.14, 4.57], [6.19, 5.06], [6.72, 5.1]],
    ];
    [hero, ...blues.slice(0, 4)].forEach((s, i) => {
      const [px, pz] = posts[i];
      const [ix, iz] = inside[i];
      const keys = [[16.0, RX + 9 + i * 0.8, RZ + 4.6 + (i % 2)], [16.5, RX + px, RZ + pz], [18.95, RX + px, RZ + pz], [19.45, RX + ix, RZ + iz], [20.6, RX + ix, RZ + iz]];
      if (i < 3) keys.push([20.98, RX + leave[i][0][0], RZ + leave[i][0][1]], [21.18, RX + leave[i][1][0], RZ + leave[i][1][1]], [21.28, RX + leave[i][2][0], RZ + leave[i][2][1]], [21.6, RX + leave[i][2][0] + 2, RZ + leave[i][2][1]]);
      else keys.push([20.9, RX - 1.0 + (i - 3) * 2.05, RZ - 1.4], [21.6, RX - 1.0 + (i - 3) * 2.05, RZ - 1.4]);
      if (i >= 3 && T > 21.06) return;
      A(s, T, keys, dt);
      if (T > 17 && T < 18.95) face(s, RX, RZ);
      if (T > 19.45 && T < 20.4) {
        s.pose = 'chop';
        face(s, RX + ix * 1.4, RZ + iz * 1.4 - 0.5);
        f.floats(T, 19.45, 20.4, 5, RX + ix, 1.6, RZ + iz, '+100', 'plus', 70);
      }
      if (i < 3 && T > 20.55) s.carry = true;
      if (i >= 3 && T > 20.9) {
        s.pose = 'arms';
        s.yaw = 0;
      }
    });
    if (T > 16.8 && T < 17.65) {
      const p = above(hero, 2.1);
      hud.sprite('say', p.x + 10, p.y, { text: '• • • • • •' });
      if (T > 17.2) hud.sprite('say', p.x + 34, p.y + 22, { text: '• • •' });
    }
    if (T > 17.7 && T < 18.95) emoji(hero, '😛', 2.0);
  });

  // 8. the haul fuels the furnace
  shot(23.57, (T, dt) => {
    // picks the swing up from the other side of the cut and rides it into the home camp
    camLin(T, [[21.5, -10.6, -7.6, 33, 46, 30], [21.57, -9.3, -7.1, 33, 46, 30], [21.645, -7.5, -6.65, 32, 46, 30], [21.72, -5.8, -6.0, 30.5, 46, 30], [21.79, -4.0, -5.2, 29.5, 46, 30], [21.86, -3.0, -3.8, 29, 46, 30], [21.935, -2.1, -2.4, 29, 46, 30], [22.05, -0.9, -1.0, 30.5, 46, 30], [22.18, 0, -0.9, 33.5, 46, 30], [22.4, 0, -1.3, 35.5, 46, 30], [23.4, 0, -1.3, 35.5, 46, 30], [23.57, 0.4, -0.4, 44, 46, 30]]);
    f.show(w.b3.group);
    w.b3.fence.scale.y = 1;
    // once the haul is in, the furnace comes down to its foundation ring and the next one starts to rise
    if (T < 22.93) fireA(T, 'furnace2', 60);
    else if (T < 23.22) {
      f.show(w.hA.ring.group);
      w.hA.ring.group.scale.set(1.15, 1.15 * (0.3 + 0.7 * sm(seg(T, 23.0, 23.15))), 1.15);
      if (T < 23.1) f.ember(0, 0, 3.2, 0.6 * (1 - seg(T, 22.93, 23.1)));
    } else {
      // the stove's riveted shell swells up out of the footing; the finished stove takes over on the cut
      f.show(w.hA.rust.group);
      w.hA.rust.group.scale.setScalar(0.5 + 0.55 * easeOutBack(seg(T, 23.22, 23.42)));
    }
    f.glow(0, 0, 8.2, 0.32);
    const haul = [
      [[21.5, -13.2, -4.4], [21.645, -10.25, -3.3], [21.79, -7.46, -2.2], [21.935, -5.0, 0.2], [22.25, -3.2, 0.6], [23.6, -3.2, 0.6]],
      [[21.5, -11.46, -4.6], [21.645, -8.9, -3.45], [21.79, -5.55, -1.76], [21.935, -3.3, 0.0], [22.25, -2.9, 1.5], [23.6, -2.9, 1.5]],
      [[21.5, -9.4, -3.45], [21.645, -6.46, -2.8], [21.79, -2.96, -1.27], [21.935, -2.4, 0.6], [22.25, -2.6, 2.4], [23.6, -2.6, 2.4]],
    ];
    [hero, blues[0], blues[1]].forEach((s, i) => {
      A(s, T, haul[i], dt);
      s.carry = T < 22.9;
      if (T > 22.25) face(s, 0, 0);
    });
    if (T < 22.93) bubble(0, 0, w.hA.furnace2.top);
    else if (T < 23.36) bubbleOk(0, 0, 2.6);
    f.arc(T, 22.3, 23.25, above(blues[0], 2.2), f.proj(0, T < 22.93 ? w.hA.furnace2.top - 0.8 : 1.2, 0), 34, 'logGlow', 130, 90);
  });

  // 9. stone walls, turrets, and the big expansion
  shot(CUT, (T, dt) => {
    const wide = T < 24.31;
    const out = T >= 27.35;
    if (wide) camK(T, [[23.57, 0.6, 0.1, 50, 47], [23.85, 1.2, 0.3, 74, 47], [24.4, 1.2, 0.3, 74, 47]]);
    else camK(T, [[24.31, -2.2, -3.6, 48, 46], [25.4, -3.6, -5.0, 40, 46], [27.3, -3.6, -5.0, 40, 46], [27.45, 0, -1.5, 84, 48], [CUT, 0, -1.5, 84, 48]]);
    w.hA.furnace3.group.scale.setScalar(1.1);
    w.hA.base.group.scale.setScalar(1);
    if (T < 23.8) {
      f.show(w.b3.group);
      fireA(T, 'furnace3', 70);
      f.ember(0, 0, 11.5, 0.62, 0xb07a74);
    } else if (!out) {
      rise(w.b4, seg(T, 23.8, 24.2));
      ice(T, 24.0, 24.4);
      frostIce.value = 0.72;
      frostBase.value = 0.42;
      if (T < 27.0) fireA(T, 'furnace3', 45);
      else if (T < 27.14) fireA(T, 'pad', 20, 0.6, true);
      else fireA(T, 'dome', 14, 0.7, true);
      ignite(T, 23.62, 0, w.hA.furnace3.flameY + 0.4, 0, 7);
      f.ember(0, 0, 11.5, 0.62 * (1 - seg(T, 23.8, 24.3)), 0xb07a74);
    } else {
      if (T < 27.45) {
        f.show(w.b4.group);
        w.b4.fence.scale.y = 1;
      } else {
        rise(w.b5, seg(T, 27.45, 27.85));
        ice(T, 27.85, 28.3);
        frostIce.value = 0.6;
        frostBase.value = 0.5;
      }
      fireA(T, 'big', 300, T < 27.5 ? 0 : 1);
      ignite(T, 27.5, 0, 5.6, 0, 6);
      f.mist(0, 0, seg(T, 27.5, 28.45), 11.8, 0.6);
    }
    f.glow(0, 0, out ? 15 : 9, 0.32 + (wide ? 0.15 * (1 - seg(T, 23.6, 24.3)) : 0));
    f.mist(0, 0, seg(T, 23.68, 24.5), 8, 0.6);
    if (!wide && !out) {
      const alive = T < 26.0;
      if (alive) {
        B(bearA, T, [[24.4, -8.2, -12.5], [25.0, -7.6, -9.2], [26, -7.6, -9.2]], dt);
        bearA.group.scale.setScalar(1.6);
        face(bearA, -4, -4);
        bearA.flash = (T * 5) % 1 < 0.35 ? 0.8 : 0;
        bearA.rear = 0.7 + 0.3 * Math.abs(Math.sin(T * 6));
        f.bar(-7.6, 5.2, -9.2, 1 - seg(T, 24.5, 25.9), '#e2333d');
        sparks(T, -7.2, 2.2, -8.4, 10);
        f.puff(-5.2, 4.0, -5.8, (T * 8) % 1 < dt * 8 ? 1 : 0, 0.6, 0.7, 0xd8c8b8, 0.6, 1.2);
      } else if (T < 27.25) {
        f.show(w.pileMeat);
        w.pileMeat.position.set(-7.4, 0, -9.4);
      }
      blues.slice(0, 3).forEach((s, i) => {
        A(s, T, [[24, -7.2 + i * 1.7, -3.8 - i * 1.7], [25, -7.2 + i * 1.7, -3.8 - i * 1.7]], dt);
        s.lift = 2.8;
        face(s, -7.6, -9.2);
        if (alive && T > 24.45) shoot(s, T, i * 0.31, 4);
      });
      A(hero, T, [[24, -1.8, 0.6], [25, -1.8, 0.6]], dt);
      A(blues[3], T, [[24, -1.5, 1.6], [25, -1.5, 1.6]], dt);
      f.arc(T, 26.35, 27.3, f.proj(-7.4, 0.6, -9.4), f.proj(0, 3.4, 0), 36, ['logGlow', 'meatGlow'], 120, 80);
    }
  });

  // 10. another camp: a bear looms over the fence
  shot(32.0, (T, dt) => {
    const lowShot = T < 30.38;
    if (T < 30.11) camLin(T, [[28.55, LX - 4.6, -9.9, 40, 18, 20], [28.876, LX - 2.2, -9.9, 40.5, 18, 20], [29.166, LX + 0.46, -9.7, 42, 18, 20], [29.58, LX + 3.85, -8.0, 41.1, 18, 20], [30.11, LX + 3.85, -8.0, 41.1, 18, 20]]);
    else if (lowShot) {
      // cranes up from the low angle to the top-down view, holding the camp at the same size
      const k = sm(seg(T, 30.11, 30.38));
      const fov = lerp(20, 30, k);
      f.cam(lerp(LX + 3.85, LX + 1.6, k), lerp(-8.0, -7.2, k), 7.24 / Math.tan((fov * Math.PI) / 360), lerp(18, 50, k), 0, fov);
    } else camK(T, [[30.38, LX + 1.6, -7.2, 27, 50, 0], [30.85, LX + 1.6, -7.2, 27.5, 50, 0], [31.62, LX + 1.6, -7.2, 27.5, 50, 0], [31.78, LX + 1.18, -5.4, 31.85, 48.8, 0]]);
    if (lowShot) {
      // low angle: a misty forest wall closes the background, the open ground in between is bare
      const k = sm(seg(T, 30.11, 30.38));
      f.show(w.forestNear);
      w.forestLone.visible = false;
      w.forestFar.visible = k > 0.5;
      f.haze = lerp(1.15, 1, k);
      f.hazeTone = [0xaab0c4, 1 - k];
      w.c1.fence.scale.y = lerp(0.7, 1, k);
      w.trees[1].scale.setScalar(lerp(0.85, TREE_S, k));
      w.trees[0].scale.setScalar(lerp(0.8, TREE_S, k));
      w.trees[0].position.set(LX + lerp(8.8, 7.8, k), 0, lerp(-5.0, -7.6, k));
    }
    f.show(w.c1.group, ...w.trees);
    fireB('campfire', 13);
    f.glow(LX, 0.3, 3.4, 0.32);
    // charges in from the trees, prowls along the back of the fence, then looms over it behind the settler
    B(bearB, T, [[28.2, LX - 5.5, -13.5], [28.55, LX - 5.0, -12.0], [28.876, LX - 4.0, -10.0], [29.166, LX - 1.2, -9.5], [29.45, LX + 2.2, -8.4], [29.58, LX + 2.7, -8.0], [29.78, LX + 4.4, -7.4], [30.11, LX + 4.6, -7.2], [30.38, LX + 1.45, -7.7], [30.7, LX + 1.45, -7.7], [30.98, LX + 2.26, -9.0], [31.28, LX + 2.3, -10.8], [31.58, LX + 3.3, -11.3], [31.78, LX + 3.8, -11.7]], dt);
    A(tans[0], T, [[28.2, LX - 1.6, -3.8], [28.876, LX - 1.0, -3.8], [29.166, LX + 1.6, -3.5], [29.58, LX + 3.4, -2.9], [29.78, LX + 2.95, -2.9], [30.11, LX + 3.0, -2.8], [30.38, LX + 1.1, -4.1], [32.0, LX + 1.1, -4.1]], dt);
    if (T > 29.45 && T < 30.7) {
      face(bearB, tans[0].pos.x, tans[0].pos.z);
      bearB.rear = T < 30.38 ? sm(seg(T, 29.85, 30.0)) * 0.15 * (1 - sm(seg(T, 30.11, 30.38))) : 0;
      bearB.roar = T < 30.38 ? 1 : 0.6 + 0.4 * Math.sin(T * 9);
    } else if (T >= 30.7 && T < 31.3) bearB.yaw = lerp(0.1, 1.85, sm(seg(T, 30.7, 31.2)));
    else if (T > 29.0 && T <= 29.45) bearB.roar = 1;
    // low angle: he backs away with his eyes on the fire side; from above he has turned to face the bear
    if (T > 29.45 && T < 30.2) face(tans[0], tans[0].pos.x - 2, tans[0].pos.z + 4);
    else if (T >= 30.2) face(tans[0], bearB.pos.x, bearB.pos.z);
    if (T > 30.11) {
      A(tans[1], T, [[28, LX - 0.9, 0.5], [29, LX - 0.9, 0.5]], dt);
      face(tans[1], LX, 0.3);
    }
  });

  // 11. a lone lumberjack is caught by the bear
  shot(40.0, (T, dt) => {
    camK(T, [[32.0, LX + 1.18, -5.4, 31.85, 48.8], [32.3, LX, -0.15, 45.5, 46], [33.98, LX, -0.15, 45.5, 46], [34.4, LX + 5.75, -7.4, 42, 46], [35.85, LX + 5.75, -7.4, 42, 46], [36.5, LX + 7.6, -8.9, 42, 46], [39.0, LX + 7.6, -8.9, 42, 46], [39.42, LX - 0.2, -1.35, 50.5, 46], [39.85, LX - 0.2, -1.35, 50.5, 46]]);
    f.show(w.c1.group, ...w.trees);
    // the pine is felled as soon as the lumberjack reaches it
    if (T > 34.82) w.trees[0].visible = false;
    fireB('campfire', 13);
    f.glow(LX, 0.3, 3.4, 0.32);
    chill(T);
    if (T > 32.4) bubble(LX, 0.3, 1.3);
    const alive = T < 37.9;
    if (alive) {
      A(tans[0], T, [[32.0, LX + 1.1, -4.1], [32.25, LX + 1.1, -4.1], [33.0, LX + 0.9, -0.2], [34.2, LX + 0.9, -0.2], [34.4, LX + 3.9, -1.9], [34.7, LX + 5.8, -6.1], [38, LX + 5.8, -6.1]], dt);
      if (T > 34.6 && T < 35.65) {
        tans[0].pose = 'chop';
        face(tans[0], LX + 5.9, -7.0);
        f.floats(T, 34.6, 35.65, 6, LX + 5.9, 1.8, -6.8);
        w.trees[0].rotation.z = Math.sin(T * 40) * 0.05;
      }
      if (T >= 36.0) {
        face(tans[0], LX + 8.2, -9.0);
        f.bar(LX + 5.8, 2.3, -6.1, 1 - seg(T, 36.0, 37.9), '#7be33a');
        f.floats(T, 36.05, 37.9, 3, LX + 6.0, 1.2, -5.8, '-100', 'minus', 34);
        sparks(T, LX + 6.2, 1.0, -6.3, 6);
      }
    } else f.show(w.pileB1);
    A(tans[1], T, [[32, LX - 0.9, 0.5], [33, LX - 0.9, 0.5]], dt);
    face(tans[1], LX, 0.3);
    B(bearB, T, [[32.0, LX + 3.8, -11.7], [32.29, LX + 4.6, -13.2], [34.4, LX + 12, -19.5], [34.58, LX + 11.45, -18.4], [35.28, LX + 9.0, -12.0], [35.9, LX + 8.2, -9.0], [38.1, LX + 8.2, -9.0], [39.1, LX + 8.6, -6.6], [39.95, LX + 10, -2.5]], dt);
    if (T >= 35.9 && T < 38.1) {
      face(bearB, LX + 5.8, -6.1);
      bearB.rear = 0.25 * Math.abs(Math.sin(T * 7));
      f.bar(LX + 8.2, 3.6, -9.0, 1 - 0.12 * seg(T, 36, 37.9), '#e2333d');
    }
    hand(T, [[33.4, LX + 0.6, 0.2], [33.65, LX + 0.6, 0.2], [34.5, LX + 6.3, -6.6], [34.75, LX + 6.3, -6.6]]);
  });

  // 12. the survivor gathers wood and feeds the fire
  shot(44.0, (T, dt) => {
    camK(T, [[40.0, LX - 0.2, -1.35, 50.5, 46], [40.56, LX - 0.2, -1.35, 50.5, 46], [41.0, LX - 7.0, -0.6, 55, 46], [42.36, LX - 7.0, -0.6, 55, 46], [42.8, LX - 0.2, -1.35, 50.5, 46], [44.0, LX - 0.2, -1.35, 50.5, 46]]);
    f.show(w.c1.group, ...w.trees.slice(T > 41.05 ? 2 : 1));
    fireB('campfire', 13);
    f.glow(LX, 0.3, 3.4, 0.32);
    chill(T);
    bubble(LX, 0.3, 1.3);
    A(tans[1], T, [[40.0, LX - 0.9, 0.5], [40.45, LX - 0.9, 0.5], [40.9, LX - 5.5, -0.3], [42.0, LX - 5.5, -0.3], [42.8, LX - 1.1, 0.4], [44, LX - 1.1, 0.4]], dt);
    if (T > 40.9 && T < 42.0) {
      tans[1].pose = 'chop';
      face(tans[1], LX - 6.3, -0.4);
      f.floats(T, 40.9, 42.0, 6, LX - 6.2, 1.8, -0.4);
      w.trees[1].rotation.z = Math.sin(T * 40) * 0.05;
    }
    if (T > 42.8) face(tans[1], LX, 0.3);
    if (T > 41.0) B(bearB, T, [[41.0, LX + 5, 17], [41.38, LX + 1.9, 12.0], [42.18, LX - 7.7, 4.4], [42.78, LX - 9.1, 3.8], [43.38, LX - 7.3, 3.0], [44.0, LX - 7.3, 2.8]], dt);
    handPx(T, 40.0, [[40.0, 305, 435], [40.2, 320, 450], [40.4, 225, 418], [40.6, 158, 486], [40.8, 145, 500], [41.0, 353, 517], [41.2, 518, 527], [41.6, 500, 527], [41.8, 463, 496], [42.0, 387, 462], [42.2, 373, 479], [42.4, 497, 393], [42.6, 552, 445], [42.78, 552, 445]]);
    f.arc(T, 42.9, 43.95, above(tans[1], 1.2), f.proj(LX, 0.8, 0.3), 14, 'logGlow', 80);
  });

  // 13. furnace and new settlers
  shot(46.5, (T, dt) => {
    camK(T, [[44.0, LX - 0.2, -1.35, 50.5, 46], [46.2, LX, 1.0, 56, 46], [46.5, LX, 1.0, 56, 46]]);
    f.show(...w.trees.slice(2));
    if (T < 44.22) {
      chill(T);
      f.show(w.c1.group, w.hB.base.group);
    } else {
      const h = fireB('furnace1', 40);
      ignite(T, 44.22, LX, h.flameY + 0.4, 0, 5.5);
      f.glow(LX, 0, 7.2, 0.5 - 0.2 * seg(T, 44.6, 45.6));
      f.ember(LX, 0, 6.4, 0.7 - 0.3 * seg(T, 44.9, 45.6));
      f.bloom(LX, h.flameY, 0, 7, 0.75 * (1 - 0.6 * seg(T, 44.7, 45.4)));
      f.mist(LX, 0, seg(T, 44.6, 45.5), 6, 0.25);
      if (T < 44.72) f.show(w.c1.group);
      else {
        rise(w.c2, seg(T, 44.72, 45.0));
        ice(T, 45.3, 45.8);
      }
    }
    A(tans[1], T, [[44, LX - 1.3, 0.6], [44.2, LX - 2.4, 1.1], [46.5, LX - 2.4, 1.1]], dt);
    face(tans[1], LX, 0);
    if (T > 45.3) {
      A(tans[2], T, [[45.3, LX - 2.6, 2.2], [45.9, LX + 2.3, 1.6], [46.5, LX + 2.3, 1.6]], dt);
      A(tans[3], T, [[45.3, LX + 2.7, 2.0], [45.9, LX + 0.9, -2.6], [46.5, LX + 0.9, -2.6]], dt);
    }
    if (T > 45.8) A(tans[4], T, [[45.8, LX + 0.3, -2.9], [46.3, LX - 2.3, -1.7], [46.5, LX - 2.3, -1.7]], dt);
    B(bearB, T, [[44.0, LX - 8.2, 0.2], [46.5, LX - 9.6, -3.8]], dt);
  });

  // 14. logging party, then the hunt
  const home = [[-2.4, 1.1], [2.3, 1.6], [0.9, -2.6], [-2.3, -1.7]];
  const chopAt = [[-4.2, 9.2], [-2.0, 7.2], [-9.5, 8.2], [-3.4, 7.9]];
  const fightAt = [[-8.5, 5.4], [-6.1, 5.7], [-7.3, 6.2], [-5.9, 4.3]];
  shot(54.0, (T, dt) => {
    camK(T, [[46.5, LX, 1.0, 56, 46], [46.8, LX, 1.0, 56, 46], [47.05, LX - 7.7, 4.7, 61, 46], [50.45, LX - 7.7, 4.7, 61, 46], [51.0, LX - 8.2, 4.4, 34, 48], [53.6, LX - 8.2, 4.4, 34, 48], [54.0, LX - 4.4, -1.3, 72, 46]]);
    f.show(w.c2.group, ...w.trees.slice(2));
    w.c2.fence.scale.y = 1;
    fireB('furnace1', 40);
    f.glow(LX, 0, 7.2, 0.3);
    const bearAlive = T < 52.05;
    tans.slice(1).forEach((s, i) => {
      const [hx, hz] = home[i];
      const [cx, cz] = chopAt[i];
      const [fx, fz] = fightAt[i];
      A(s, T, [[46.5, LX + hx, hz], [46.9, LX + hx, hz], [47.15, LX - 5.4, -1.2], [47.45, LX + cx, cz], [49.4, LX + cx, cz], [49.85, LX + fx, fz], [53.5, LX + fx, fz], [54.0, LX + fx + 0.6, fz - 0.6]], dt);
      if (T > 47.45 && T < 49.4) {
        s.pose = 'chop';
        const tree = w.trees[2 + (i % 3)];
        face(s, tree.position.x, tree.position.z);
        f.floats(T, 47.45 + i * 0.07, 49.4, 3, LX + cx, 1.8, cz, '+100', 'plus', 30);
      }
      if (T > 49.3) {
        // a small bundle on the back during the fight, the full load once the bear is down
        s.carry = true;
        const load = sm(seg(T, 52.15, 52.55));
        s.stack.scale.set(lerp(0.85, 1.15, load), lerp(0.42, 1.2, load), lerp(0.85, 1.15, load));
      }
      if (T > 49.85 && bearAlive) {
        s.pose = 'chop';
        face(s, LX - 7.2, 4.5);
      }
      if (T > 49.85 && T < 52.25) f.bar(LX + fx, 2.9, fz, 0.95 - 0.5 * seg(T, 49.9, 52.05) * (0.5 + i * 0.25), '#7be33a');
    });
    if (bearAlive) {
      B(bearB, T, [[46.5, LX - 9.6, -3.8], [48.4, LX - 11.5, -4.5], [49.6, LX - 7.2, 4.5], [52.4, LX - 7.2, 4.5]], dt);
      if (T > 49.6) {
        face(bearB, LX - 7.2, 9);
        bearB.rear = 0.2 * Math.abs(Math.sin(T * 7));
        bearB.flash = (T * 5) % 1 < 0.3 ? 0.7 : 0;
        f.bar(LX - 7.2, 3.9, 4.5, 1 - seg(T, 49.85, 51.9), '#e2333d');
        sparks(T, LX - 7.0, 1.0, 5.3, 8);
      }
    } else {
      f.show(w.pileB2);
      w.pileB2.visible = T < 53.45;
      f.floats(T, 52.6, 53.45, 9, LX - 7.2, 1.2, 4.6, '+100', 'plus', 90);
    }
    if (T > 51.8) f.arc(T, 51.8, 52.5, f.proj(LX - 7.2, 1.5, 4.5), f.proj(LX - 8.5, 4.5, 3.5), 6, 'meat', 40, 120);
    handPx(T, 46.5, [[46.68, 505, 484], [46.8, 505, 484], [47.0, 463, 492], [47.2, 497, 569], [47.4, 540, 480], [47.6, 590, 416], [47.8, 421, 586], [48.0, 455, 480], [48.2, 463, 416], [48.4, 357, 437], [48.6, 357, 480], [48.8, 484, 387], [49.0, 378, 387], [49.2, 188, 514], [49.4, 323, 641], [49.6, 400, 759], [49.8, 400, 759], [50.0, 378, 632], [50.2, 336, 569], [50.4, 472, 569], [50.6, 440, 540], [50.8, 400, 526], [50.92, 400, 526]]);
  });

  // 15. everything goes into the furnace; upgrade
  const around = [[-2.6, 1.2], [2.5, 1.3], [-0.6, 2.8], [1.0, -2.6]];
  shot(58.0, (T, dt) => {
    if (T >= 57.51) {
      // the camp becomes the town: the same pull-back carries on into the valley set
      townRise(T + LAG);
      return;
    }
    camK(T, [[54.0, LX - 4.4, -1.3, 72, 46], [55.5, LX - 4.4, -1.3, 72, 46], [56.2, LX, 1.0, 47, 46], [58.0, LX, 1.0, 47, 46]]);
    f.show(w.c2.group, w.trees[4]);
    const h = T < 56.95 ? fireB('furnace1', 40) : T < 57.1 ? fireB('pad', 30, 1, true) : T < 57.27 ? fireB('dome', 20, 0.8, true) : fireB('next', 55, 1);
    f.glow(LX, 0, 7.2, T < 56.95 ? 0.3 : T < 57.27 ? 0.45 : 0.6);
    if (T >= 57.3) {
      const k = seg(T, 57.3, 57.37);
      f.ember(LX, 0, 6.4, 0.8 * k, 0xff9a48);
      f.bloom(LX, 0.9, 2.4, 9, 0.9 * k);
    }
    tans.slice(1).forEach((s, i) => {
      const [fx, fz] = fightAt[i];
      const [ax, az] = around[i];
      A(s, T, [[54.0, LX + fx + 0.6, fz - 0.6], [55.3, LX - 5.6, -1.3], [55.9, LX + ax, az], [58, LX + ax, az]], dt);
      s.carry = T < 56.4;
      if (T > 55.9) face(s, LX, 0);
    });
    hand(T, [[54.0, LX - 8.5, 5.5], [54.3, LX - 8.5, 5.5], [55.4, LX - 1.5, 0.8], [55.8, LX - 1.5, 0.8]]);
    f.arc(T, 56.0, 56.95, f.proj(LX - 1.2, 1.4, 1.4), f.proj(LX, 3.4, 0), 44, ['logGlow', 'meatGlow'], 110, 230);
    void h;
    if (T > 56.3 && T < 57.25) {
      const p = f.proj(LX, 0, 2.3);
      const k = easeOutBack(seg(T, 56.3, 56.5));
      hud.sprite('btnRepair', p.x - 26, p.y + 14, { scale: k });
      hud.sprite('btnUpgrade', p.x + 34, p.y + 28, { scale: k * (T > 56.8 && T < 56.95 ? 0.88 : 1) });
      hand(T, [[56.5, LX + 2.6, 4.2], [56.75, LX + 0.9, 3.0], [57.25, LX + 0.9, 3.0]]);
    }
  });

  // 16. the valley: a town rises
  const town = (T, close = false) => {
    f.show(w.v1.group);
    w.v1.floor.scale.setScalar(1);
    w.hV.group.scale.setScalar(0.94);
    w.v1.fence.visible = true;
    for (const c of w.v1.cabins) c.scale.setScalar(c.userData.scale);
    fire('V', w.hV, VX, close ? 45 : 150);
    f.glow(VX, 0, close ? 7 : 11.5, close ? 0.35 : 0.2);
  };
  /** R = reference time. The camera pulls back from the lone camp's furnace while the floor spreads, houses pop up iced, and the wall rises. */
  function townRise(R) {
    // pull-back measured off the reference: the camp shrinks on screen first, then the floor spreads to town size
    const pull = [[57.73, 0], [57.8, 0.17], [57.9, 0.43], [58.0, 0.75], [58.1, 0.96], [58.16, 1]];
    let zz = 1;
    for (let i = 0; i < pull.length - 1; i++) {
      if (R < pull[i + 1][0]) {
        zz = lerp(pull[i][1], pull[i + 1][1], seg(R, pull[i][0], pull[i + 1][0]));
        break;
      }
    }
    const dist = 47 * Math.pow(112 / 47, zz);
    f.cam(VX, lerp(1.0, -1.2, zz), dist, lerp(46, 47, zz));
    town(R);
    const grow = sm(seg(R, 57.9, 58.2));
    w.v1.floor.scale.setScalar(lerp(6, TR, grow) / TR);
    w.hV.group.scale.setScalar(lerp(0.8, 0.94, grow));
    w.v1.cabins.forEach((c, i) => c.scale.setScalar(Math.max(0.001, c.userData.scale * easeOutBack(seg(R, 58.0 + (i % 5) * 0.02, 58.16 + (i % 5) * 0.02)))));
    const up = seg(R, 58.3, 58.75);
    w.v1.fence.visible = up > 0;
    w.v1.fence.scale.y = Math.max(0.001, easeOutBack(up));
    ice(R, 58.62, 59.0);
    if (R < 58.02) {
      // the lone camp is still standing as the camera leaves; its palisade goes first
      f.show(w.c2.group);
      w.c2.group.position.set(VX, 0.02, 0);
      w.c2.fence.visible = R < 57.88;
      frost.value = 0;
    }
    const flare = 1 - seg(R, 57.85, 58.5);
    f.glow(VX, 0, lerp(5, 12.5, zz), lerp(0.4, 0.14, 1 - flare));
    f.ember(VX, 0, 1.5 * TR * w.v1.floor.scale.x, 0.62 * (1 - seg(R, 58.0, 58.3)), 0xb07a74);
    f.bloom(VX, lerp(0.9, 2.5, zz), lerp(2.4, 0, zz), lerp(9, 15, zz), flare * lerp(0.9, 0.55, zz));
    f.mist(VX, 0, seg(R, 58.04, 59.2), TR, 0.4, 0.5);
  }
  shot(59.53, (T) => {
    // this shot's clock is still easing into its lag for the first 0.8 s; R is the reference time
    townRise(T < 58.58 ? 58 + (T - 58) / 0.725 : T + LAG);
  });

  // 17. town close-up
  shot(60.9, (T, dt) => {
    f.cam(VX, 0.3, lerp(31.5, 30, seg(T, 59.53, 60.9)), 52);
    town(T, true);
    w.v1.fence.scale.y = 1;
    f.vignette = 0.6;
    setStyleGlow(FOLK_STYLES, 0.16);
    folk.forEach((s, i) => {
      const a = (i / folk.length) * Math.PI * 2 + 0.3;
      const r = 2.9 + (i % 3) * 0.4;
      f.star(VX + Math.sin(a) * r, 0.9, Math.cos(a) * r, 2.2, 0.2, 0xffb040, 0.4);
      A(s, T, [[59, VX + Math.sin(a) * r, Math.cos(a) * r], [60, VX + Math.sin(a) * r, Math.cos(a) * r]], dt);
      s.group.scale.setScalar(1.2);
      face(s, VX, 0);
    });
  });

  // 18. gathering parties fan out
  const parties = [
    { at: [-8.1, -19.6], go: 61.6, cast: blues.slice(0, 3) },
    { at: [-12.1, 13.2], go: 62.2, cast: tans.slice(0, 3) },
    { at: [9.7, 13.9], go: 62.7, cast: [...blues.slice(3, 5), tans[3]] },
  ];
  shot(END, (T, dt) => {
    f.cam(VX, -1.2, 112, 47);
    town(T);
    for (const { at, go, cast } of parties) {
      if (T < go) continue;
      cast.forEach((s, i) => {
        const ox = (i - 1) * 2.2;
        const oz = (i % 2) * 1.6;
        A(s, T, [[go, VX + at[0] * 0.25, at[1] * 0.25], [go + 0.8, VX + at[0] + ox, -1.2 + at[1] + oz], [65, VX + at[0] + ox, -1.2 + at[1] + oz]], dt);
        s.group.scale.setScalar(1.0);
        if (T > go + 0.8) s.pose = 'chop';
        const p = above(s, 3.6);
        hud.sprite('marker', p.x, p.y, {});
      });
    }
    hand(T, [[61.2, VX - 6, -13], [61.6, VX - 6, -13], [61.95, VX, 0.5], [62.3, VX, 0.5], [62.6, VX + 6, 1], [63.2, VX + 6, 1], [63.6, VX + 20, -9], [64.3, VX + 20, -9]]);
  });

  // 19. end card: the hunter looses a burning arrow, the frozen tower thaws and lights up
  const hunter = w.hunter;
  const bowBasis = new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 0, -1), new THREE.Vector3(1, 0, 0), new THREE.Vector3(0, -1, 0));
  hunter.bow.quaternion.setFromRotationMatrix(bowBasis);
  const v3 = new THREE.Vector3();
  const TX = EX + 0.85;
  const TZ = -18;
  const TS = 1.0;
  const TOP = [TX, 12.5 * TS, TZ];
  shot(Infinity, (T, dt) => {
    const e = T - END;
    // low camera looking up; whips in from the upper left, then drifts left while the hunter celebrates
    const zoom = easeOut(seg(e, 0, 0.55));
    const drift = sm(seg(e, 0.7, 2.4));
    const cx = EX - 1.0 * drift;
    f.camPose([cx, 2.05, 15.5], [cx - 6 * (1 - zoom), 2.05 + 36 * Math.tan(0.197) + 5 * (1 - zoom), -20.5], lerp(27, 38.5, zoom), 30);
    f.night = 1;
    f.sunDir = [-0.55, 0.75, 0.8];
    f.show(w.backdrop, hunter.group);
    const lit = seg(e, 1.3, 1.6);
    const thaw = sm(seg(e, 1.4, 1.75));
    frost.value = 1 - thaw;
    frostBase.value = 0.06;
    frostIce.value = 0;
    w.tower.snow.scale.y = 1 - 0.999 * thaw;
    w.tower.snow.visible = thaw < 0.98;
    const glow = sm(seg(e, 1.3, 1.75));
    w.tower.coreMat.color.setRGB(0.05 + 0.95 * glow, 0.04 + 0.4 * glow, 0.06 + 0.02 * glow);
    w.tower.halos[0].material.opacity = 0.32 * glow;
    w.tower.halos[1].material.opacity = 0.4 * lit;
    if (lit > 0) {
      f.show(w.towerFlame.group);
      const k = easeOutBack(lit);
      w.towerFlame.group.scale.set(1.9 * k, 3.4 * k, 1.9 * k);
      f.smoke('T', TOP[0], TOP[1] + 3, TOP[2], 2);
    }
    if (glow > 0.2) {
      f.show(w.archFlame.group);
      w.archFlame.group.scale.setScalar(2.9 * easeOutBack(seg(e, 1.4, 1.8)));
    }
    f.light(TX, 3.6, TZ, 70 * glow);
    f.light2(TX - 1.5, 6, TZ + 7, 90 * glow);

    // hunter: aim, loose, then turn to the tower and raise the bow in triumph
    const loose = 0.55;
    const lower = sm(seg(e, 1.6, 2.05));
    const cheer = easeOutBack(seg(e, 1.95, 2.4));
    const sway = Math.sin(T * 2.1) * 0.02;
    hunter.group.position.set(EX - 3.1, 0.12 * Math.abs(Math.sin(e * 9)) * seg(e, 1.9, 2.1) * (1 - seg(e, 2.5, 2.9)), 0);
    hunter.group.scale.setScalar(1.22);
    hunter.body.rotation.y = lerp(-1.2, -0.12, lower) + sway;
    hunter.head.rotation.x = lerp(-0.5, -0.36, lower);
    hunter.head.rotation.y = lerp(-0.9, -0.5, lower);
    hunter.armR.shoulder.rotation.set(0, lerp(-1.5, 0, lower), lerp(lerp(1.8, 1.0, lower), 2.75, cheer));
    hunter.armR.elbow.rotation.set(0, 0, lerp(0, -0.5, lower) * (1 - cheer));
    const draw = e < loose ? 1 : 1 - sm(seg(e, loose, loose + 0.12));
    hunter.armL.shoulder.rotation.set(lerp(-0.2, -1.25, draw), 0, lerp(-0.15, 0.6, draw));
    hunter.armL.elbow.rotation.set(lerp(-0.25, -1.7, draw), 0, 0);
    hunter.group.updateMatrixWorld(true);
    hunter.bow.getWorldPosition(v3);
    const fly = seg(e, loose, 1.08);
    if (fly < 1) {
      const k = e < loose ? 0 : fly;
      const x = lerp(v3.x, TOP[0], k);
      const y = lerp(v3.y + 0.3, TOP[1], k) + Math.sin(Math.PI * k) * 2.2;
      const z = lerp(v3.z, TOP[2], k);
      const size = lerp(1.3, 1.5, k) * (1 + 0.15 * Math.sin(T * 50));
      f.star(x, y, z, size * 1.5, 0.9, 0xff7a30, T * 9);
      f.star(x, y, z, size * 0.75, 1, 0xffe9a8, -T * 7);
      if (k > 0) f.spawn({ x, y, z, size: 0.45 + k * 0.5, color: 0xff6040, opacity: 0.8, life: 0.4, grow: -1.5, additive: true });
    } else if (e < 1.4) {
      f.star(TOP[0], TOP[1], TOP[2], 2 + 5 * seg(e, 1.08, 1.4), 1 - seg(e, 1.08, 1.4), 0xffb060, T * 3);
    }
    folk.slice(0, 5).forEach((s, i) => {
      const [x, z] = [[-0.7, 1.2], [2.3, 1.0], [2.9, 1.6], [3.5, 0.9], [1.2, -8]][i];
      A(s, T, [[END, EX + x - 0.5, z], [END + 1.2, EX + x, z], [END + 9, EX + x, z]], dt);
      s.group.scale.setScalar(0.55);
      if (e > 1.2) {
        face(s, TOP[0], TOP[2]);
        if (e > 1.8) s.pose = 'cheer';
      }
    });
  }, 0);

  return shots;
}
