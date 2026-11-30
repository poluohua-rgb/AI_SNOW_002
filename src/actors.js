import * as THREE from 'three';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { angleLerp, clock } from './util.js';
import { part, merged, plainSmooth, plainFlat, makePlankStack, box, cyl, cone, ball, torus } from './world.js';
import { assets, teamTexture } from './assets.js';

/** coat: [dark, light] range for the cloth; fur: hood trim; leather: optional tint for straps, boots and sleeves. */
export const STYLES = {
  blue: { coat: [0x123a7a, 0x3a8ff0], fur: 0xf4f6fa, leather: 0x3f63b4 },
  red: { coat: [0x6e1016, 0xd8424a], fur: 0xb8343c, leather: 0x8a2a2e },
  tan: { coat: [0x5a3a22, 0xc08a4c], fur: 0xf3efe6, leather: null, hood: [0x6e4c30, 0xc0915e] },
  teal: { coat: [0x0f4a55, 0x34b0c0], fur: 0xf3efe6, leather: null },
  olive: { coat: [0x3d4020, 0x969a52], fur: 0xf3efe6, leather: null },
  rose: { coat: [0x6a2422, 0xd66a62], fur: 0xf3efe6, leather: null },
};

// The rigged figure stands 1.25 units tall before the group scale, like the puppet it replaced.
const MODEL_H = 1.25;
const styleMats = {};
const PANTS = [0x2b1d15, 0x74523a];
/** Materials per body part: coat on torso and arms, pale fur hood, dark trousers (the red rival stays red all over). */
function styleMaterial(name, part = 'coat') {
  const s = STYLES[name];
  if (name === 'red' || (part === 'hood' && !s.hood)) part = 'coat';
  const key = `${name}:${part}`;
  if (!styleMats[key]) {
    const range = part === 'hood' ? s.hood : part === 'legs' ? PANTS : s.coat;
    styleMats[key] = new THREE.MeshLambertMaterial({ map: teamTexture(key, range[0], range[1], s.leather) });
  }
  return styleMats[key];
}

/** Warm rim light on every settler of the given styles (0 = off). */
export function setStyleGlow(names, level) {
  for (const key in styleMats) if (names.includes(key.split(':')[0])) styleMats[key].emissive.setRGB(0.5 * level, 0.33 * level, 0.08 * level);
}

let faceGeom;
let axeGeom;
let gunGeom;
const furGeoms = {};
function furGeom(color) {
  if (!furGeoms[color]) {
    furGeoms[color] = merged([
      part(torus(0.44, 0.105, 16, 7), color, [0, 0.4, 0.3], [-0.12, 0, 0], [1, 1.05, 1]),
      part(torus(0.4, 0.09, 14, 6), color, [0, -0.03, 0.02], [Math.PI / 2, 0, 0], [1, 0.95, 1]),
    ]);
  }
  return furGeoms[color];
}

// clip, playback rate, loop
const POSES = {
  idle: ['Idle', 1],
  run: ['Running_A', 1],
  chop: ['1H_Melee_Attack_Chop', 2.1],
  cheer: ['Cheer', 1.5],
  arms: ['Cheer', 2.2],
  aim: ['2H_Ranged_Aiming', 1],
  fleeLegs: ['RunLegs', 1],
  fleeArms: ['CheerArms', 2.4],
};

/** Rigged settler driven by keyframes: callers set position/yaw, `moving`, `pose` and `carry`. */
export class Settler {
  constructor(styleName = 'blue', index = 0) {
    const src = assets.settler;
    const style = STYLES[styleName];
    this.phase = index * 1.7;
    this.index = index;
    this.moving = false;
    this.pose = 'idle';
    this.yaw = 0;
    this.lift = 0;
    this.spin = 0;

    this.group = new THREE.Group();
    this.group.scale.setScalar(1.45);
    this.inner = new THREE.Group();
    this.group.add(this.inner);
    this.model = cloneSkinned(src.scene);
    this.model.scale.setScalar(MODEL_H / (src.height - 0.16));
    this.inner.add(this.model);
    const bones = {};
    this.model.traverse((o) => {
      if (o.isMesh) {
        o.material = styleMaterial(styleName, /Head/.test(o.name) ? 'hood' : /Leg/.test(o.name) ? 'legs' : 'coat');
        o.castShadow = true;
        o.frustumCulled = false;
        if (/Cape/.test(o.name)) o.visible = false;
      }
      if (o.isBone) bones[o.name] = o;
    });
    this.bones = bones;
    // the pack's heads are very large; a smaller one sits closer to the reference's proportions
    bones.head.scale.setScalar(0.85);

    const fur = new THREE.Mesh(furGeom(style.fur), plainSmooth);
    fur.castShadow = true;
    bones.head.add(fur);
    if (!faceGeom) {
      faceGeom = merged([
        part(ball(0.27, 10, 8), 0xd39c78, [0, 0.4, 0.17], [0, 0, 0], [1, 1.05, 0.62]),
        part(ball(0.042, 6, 5), 0x2a1c16, [-0.1, 0.45, 0.335]),
        part(ball(0.042, 6, 5), 0x2a1c16, [0.1, 0.45, 0.335]),
      ]);
    }
    bones.head.add(new THREE.Mesh(faceGeom, plainSmooth));

    if (!axeGeom) {
      axeGeom = merged([
        part(cyl(0.035, 0.035, 0.95, 5), 0x6f4a2e, [0, 0.3, 0]),
        part(box(0.3, 0.34, 0.07), 0xcfd6e2, [0.16, 0.66, 0]),
      ]);
      gunGeom = merged([
        part(box(1.1, 0.1, 0.08), 0x4a3326, [0.25, 0, 0]),
        part(cyl(0.03, 0.03, 0.7, 5), 0x2b2b33, [1.05, 0.02, 0], [0, 0, Math.PI / 2]),
      ]);
    }
    this.axe = new THREE.Mesh(axeGeom, plainFlat);
    this.axe.visible = false;
    this.axe.castShadow = true;
    bones.handslotr.add(this.axe);
    this.gun = new THREE.Mesh(gunGeom, plainFlat);
    this.gun.visible = false;
    bones.handslotr.add(this.gun);
    this.stack = makePlankStack();
    this.stack.position.set(0, 0.5, -0.36);
    this.stack.scale.set(1.15, 1.4, 1.15);
    this.stack.visible = false;
    this.inner.add(this.stack);

    this.mixer = new THREE.AnimationMixer(this.model);
    this.actions = {};
    this.weights = {};
    for (const [key, [clipName]] of Object.entries(POSES)) {
      const action = this.mixer.clipAction(src.clips[clipName].clone());
      action.play();
      action.setEffectiveWeight(key === 'idle' ? 1 : 0);
      this.actions[key] = action;
      this.weights[key] = key === 'idle' ? 1 : 0;
    }
  }

  get pos() {
    return this.group.position;
  }

  set carry(v) {
    this.stack.visible = v;
  }

  /** World position of the rifle muzzle (valid in the 'aim' pose). */
  muzzle(out) {
    return this.gun.localToWorld(out.set(1.45, 0.02, 0));
  }

  update(dt) {
    this.group.rotation.y = this.yaw;
    this.axe.visible = this.pose === 'chop';
    this.gun.visible = this.pose === 'aim';
    const t = clock.t;
    if (this.moving) this.phase += dt * 13;
    const cycle = this.phase / (Math.PI * 2);

    const want = {};
    if (this.pose === 'flee') {
      want.fleeLegs = 1;
      want.fleeArms = 1;
    } else if (this.pose !== 'idle') want[this.pose] = 1;
    else want[this.moving ? 'run' : 'idle'] = 1;
    // a jump on the timeline (or the first frame) lands on the pose directly, otherwise poses cross-fade
    const rate = dt > 0 && dt < 0.2 ? Math.min(1, dt / 0.09) : 1;
    let total = 0;
    for (const key in this.actions) {
      const w = this.weights[key] + ((want[key] || 0) - this.weights[key]) * rate;
      this.weights[key] = w;
      total += w;
    }
    for (const key in this.actions) {
      const action = this.actions[key];
      const w = this.weights[key];
      action.enabled = w > 0.001;
      action.setEffectiveWeight(w);
      const [, speed] = POSES[key];
      const dur = action.getClip().duration;
      let time;
      if (key === 'run' || key === 'fleeLegs') time = cycle * dur;
      else if (key === 'chop') time = ((t * 2 + this.index * 0.37) % 1) * dur;
      else time = (t + this.index * 0.41) * speed;
      action.time = ((time % dur) + dur) % dur;
    }
    void total;
    this.mixer.update(0);

    const lean = this.pose === 'flee' ? 0.22 : this.moving ? 0.1 : 0;
    this.inner.rotation.x = lean + this.spin;
    this.inner.position.y = this.spin ? 0.5 : 0;
    this.group.position.y = this.lift;
    this.moving = false;
  }
}

// ---------------------------------------------------------------- bear

const FUR = new THREE.Color(0xf6f6f8);
const FUR_LOW = new THREE.Color(0xd2d9e8);

/** Tube with elliptical cross-sections through [[z, y, rx, ry], ...]; closed at both ends. */
function loft(rings, seg = 14) {
  const pos = [];
  const idx = [];
  const n = rings.length;
  for (let i = 0; i < n; i++) {
    const [z, y, rx, ry] = rings[i];
    for (let j = 0; j < seg; j++) {
      const a = (j / seg) * Math.PI * 2;
      pos.push(Math.cos(a) * rx, y + Math.sin(a) * ry, z);
    }
  }
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < seg; j++) {
      const a = i * seg + j;
      const b = i * seg + ((j + 1) % seg);
      const c = a + seg;
      const d = b + seg;
      idx.push(a, b, c, b, d, c);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}

/** Tint a fur mesh so undersides and low parts fall into cool shade, as if lit from an overcast sky. */
function shadeFur(geom, yLow, yHigh) {
  const p = geom.attributes.position;
  const nrm = geom.attributes.normal;
  const col = geom.attributes.color;
  const c = new THREE.Color();
  for (let i = 0; i < p.count; i++) {
    c.fromBufferAttribute(col, i);
    if (c.r < 0.8 || c.b < 0.8) continue;
    const up = THREE.MathUtils.smoothstep(nrm.getY(i), -0.75, 0.45);
    const high = THREE.MathUtils.smoothstep(p.getY(i), yLow, yHigh);
    const k = 0.3 + 0.7 * up * (0.55 + 0.45 * high);
    c.copy(FUR_LOW).lerp(FUR, k);
    col.setXYZ(i, c.r, c.g, c.b);
  }
  return geom;
}

let bearGeoms;
function buildBearGeoms() {
  const W = 0xffffff;
  // torso: rump to shoulder hump, origin on the ground under the middle of the body
  const body = [
    part(
      loft([
        [-1.42, 0.98, 0.02, 0.02],
        [-1.36, 0.99, 0.3, 0.3],
        [-1.18, 1.02, 0.52, 0.52],
        [-0.85, 1.05, 0.66, 0.64],
        [-0.4, 1.02, 0.72, 0.66],
        [0.05, 1.0, 0.72, 0.64],
        [0.45, 1.06, 0.68, 0.64],
        [0.8, 1.13, 0.6, 0.6],
        [1.05, 1.14, 0.46, 0.48],
        [1.2, 1.12, 0.3, 0.32],
        [1.26, 1.1, 0.02, 0.02],
      ]),
      W,
    ),
    part(ball(0.1, 6, 5), W, [0, 1.1, -1.42], [0, 0, 0], [1, 1, 1.2]),
  ];
  const neck = [
    part(
      loft([
        [-0.3, 0.02, 0.02, 0.02],
        [-0.22, 0.02, 0.4, 0.42],
        [0.05, 0.0, 0.46, 0.46],
        [0.4, -0.05, 0.4, 0.4],
        [0.7, -0.1, 0.34, 0.34],
        [0.8, -0.1, 0.02, 0.02],
      ]),
      W,
    ),
  ];
  const head = [
    part(
      loft([
        [-0.32, 0.02, 0.02, 0.02],
        [-0.26, 0.02, 0.26, 0.25],
        [-0.08, 0.04, 0.35, 0.32],
        [0.14, 0.03, 0.34, 0.3],
        [0.34, -0.02, 0.25, 0.22],
        [0.56, -0.07, 0.18, 0.155],
        [0.72, -0.1, 0.14, 0.12],
        [0.78, -0.11, 0.02, 0.02],
      ]),
      W,
    ),
    part(ball(0.075, 8, 6), 0x202028, [0, -0.06, 0.77], [0, 0, 0], [1.1, 0.8, 0.8]),
    part(ball(0.036, 6, 5), 0x202028, [0.2, 0.13, 0.26]),
    part(ball(0.036, 6, 5), 0x202028, [-0.2, 0.13, 0.26]),
    part(ball(0.1, 8, 6), W, [0.27, 0.3, -0.06], [0, 0, 0], [0.9, 1, 0.55]),
    part(ball(0.1, 8, 6), W, [-0.27, 0.3, -0.06], [0, 0, 0], [0.9, 1, 0.55]),
    part(ball(0.055, 6, 5), 0xc9b9bd, [0.27, 0.29, -0.02], [0, 0, 0], [0.9, 1, 0.5]),
    part(ball(0.055, 6, 5), 0xc9b9bd, [-0.27, 0.29, -0.02], [0, 0, 0], [0.9, 1, 0.5]),
    part(ball(0.13, 8, 6), 0x6a1b26, [0, -0.17, 0.44], [0, 0, 0], [0.9, 0.35, 1.9]),
  ];
  for (const x of [-0.085, 0.085]) head.push(part(cone(0.028, 0.11, 5), 0xfffdf2, [x, -0.2, 0.68], [Math.PI, 0, 0]));
  const jaw = [
    part(
      loft([
        [-0.05, 0, 0.02, 0.02],
        [0.0, 0, 0.17, 0.06],
        [0.3, -0.01, 0.15, 0.07],
        [0.5, -0.01, 0.11, 0.055],
        [0.56, -0.01, 0.02, 0.02],
      ], 10),
      W,
    ),
    part(cone(0.026, 0.1, 5), 0xfffdf2, [0.07, 0.07, 0.47]),
    part(cone(0.026, 0.1, 5), 0xfffdf2, [-0.07, 0.07, 0.47]),
    part(ball(0.09, 6, 5), 0xd9808c, [0, 0.03, 0.27], [0, 0, 0], [0.9, 0.3, 2.0]),
  ];
  // legs hang from the hip/shoulder pivot; the lower leg bends at a knee pivot 0.42 below it
  const upper = [part(ball(0.33, 10, 8), W, [0, -0.12, 0], [0, 0, 0], [0.92, 1.35, 1.12]), part(cyl(0.24, 0.21, 0.3, 10), W, [0, -0.4, 0])];
  const lower = [
    part(cyl(0.215, 0.2, 0.42, 10), W, [0, -0.2, 0]),
    part(ball(0.215, 8, 6), W, [0, 0, 0]),
    part(ball(0.25, 10, 7), W, [0, -0.38, 0.09], [0, 0, 0], [1.02, 0.5, 1.4]),
  ];
  for (const x of [-0.12, -0.04, 0.04, 0.12]) lower.push(part(cone(0.026, 0.11, 4), 0x3a3a44, [x, -0.42, 0.42], [Math.PI / 2, 0, 0]));
  const spikes = [];
  for (let i = 0; i < 9; i++) {
    const z = -0.95 + i * 0.25;
    for (const x of [-0.2, 0.2]) spikes.push(part(cone(0.1, 0.5 + (i % 3) * 0.1, 5), i % 2 ? 0x6b6f80 : 0x565a6c, [x + (i % 2 ? 0.05 : -0.05), 1.66 - Math.abs(i - 4.5) * 0.04, z], [-0.35, 0, x * 0.9]));
  }
  return {
    body: shadeFur(merged(body), 0.4, 1.5),
    neck: shadeFur(merged(neck), -0.5, 0.3),
    head: shadeFur(merged(head), -0.3, 0.2),
    jaw: shadeFur(merged(jaw), -0.1, 0.05),
    upper: shadeFur(merged(upper), -0.9, 0.1),
    lower: shadeFur(merged(lower), -0.5, 0.2),
    spikes: merged(spikes),
  };
}

export class Bear {
  constructor(spiky = false) {
    if (!bearGeoms) bearGeoms = buildBearGeoms();
    this.yaw = 0;
    this.phase = 0;
    this.moving = false;
    this.rear = 0;
    this.roar = 0;
    this.flash = 0;
    this.tilt = 0;
    this.smoothPath = true;
    this.group = new THREE.Group();
    this.inner = new THREE.Group();
    this.group.add(this.inner);
    this.material = new THREE.MeshLambertMaterial({ vertexColors: true });
    const add = (geom, parent, x, y, z) => {
      const m = new THREE.Mesh(geom, this.material);
      m.castShadow = true;
      m.position.set(x, y, z);
      parent.add(m);
      return m;
    };
    this.body = add(bearGeoms.body, this.inner, 0, 0, 0);
    if (spiky) add(bearGeoms.spikes, this.inner, 0, 0, 0);
    this.neck = add(bearGeoms.neck, this.inner, 0, 1.16, 1.0);
    this.head = add(bearGeoms.head, this.neck, 0, -0.08, 0.86);
    this.jaw = add(bearGeoms.jaw, this.head, 0, -0.17, 0.18);
    this.legs = [
      [-0.42, 0.72],
      [0.42, 0.72],
      [-0.44, -0.9],
      [0.44, -0.9],
    ].map(([x, z]) => {
      const hip = add(bearGeoms.upper, this.inner, x, 0.92, z);
      const knee = add(bearGeoms.lower, hip, 0, -0.5, 0);
      return { hip, knee };
    });
  }

  get pos() {
    return this.group.position;
  }

  update(dt) {
    const t = clock.t;
    this.group.rotation.y = this.yaw;
    if (this.moving) this.phase += dt * 8;
    const run = this.moving ? 1 : 0;
    const rear = this.rear;
    // lateral-sequence walk: each leg swings forward quickly and pushes back slowly
    const stride = (offset) => {
      const p = this.phase + offset;
      return [Math.sin(p) * 0.6 * run, Math.max(0, Math.cos(p)) * 0.75 * run];
    };
    const offsets = [0, Math.PI, Math.PI * 0.5, Math.PI * 1.5];
    this.legs.forEach(({ hip, knee }, i) => {
      const [swing, bend] = stride(offsets[i]);
      const front = i < 2;
      if (front) {
        const paw = rear * (-1.25 + Math.sin(t * 9 + i * 1.6) * 0.45);
        hip.rotation.x = swing + paw;
        knee.rotation.x = -bend * 0.8 - rear * 0.35;
      } else {
        hip.rotation.x = swing + rear * 1.0;
        knee.rotation.x = bend * 0.9 - rear * 0.2;
      }
    });
    const shake = rear > 0.5 ? Math.sin(t * 14) * 0.04 : 0;
    this.inner.rotation.x = -rear * 1.1 + shake + Math.sin(this.phase * 2 + 0.8) * 0.03 * run;
    this.inner.position.y = rear * 0.95 + Math.abs(Math.sin(this.phase)) * 0.05 * run + Math.sin(t * 2) * 0.01;
    this.inner.position.z = -rear * 0.6;
    this.inner.rotation.z = this.tilt * 1.5 + Math.sin(this.phase) * 0.035 * run;
    const open = Math.max(this.roar, rear * (0.6 + 0.4 * Math.abs(Math.sin(t * 5))));
    this.jaw.rotation.x = open * 0.62;
    // head carried low when walking, thrown up and forward when roaring
    this.neck.rotation.x = 0.3 - rear * 0.25 - open * 0.3 + Math.sin(this.phase * 2) * 0.05 * run;
    this.neck.rotation.y = rear > 0.3 ? Math.sin(t * 6) * 0.1 : Math.sin(t * 0.9) * 0.12 * (1 - run);
    this.head.rotation.x = 0.1 + rear * 0.7 - open * 0.3 + Math.sin(t * 1.7) * 0.03;
    this.material.emissive.setRGB(this.flash * 0.9, this.flash * 0.2, this.flash * 0.15);
    this.moving = false;
  }
}

/** Move a puppet along [[t, x, z], ...]; faces the travel direction and animates the walk cycle. */
export function follow(actor, t, keys, dt) {
  let i = 0;
  while (i < keys.length - 2 && t >= keys[i + 1][0]) i++;
  const a = keys[i];
  const b = keys[Math.min(i + 1, keys.length - 1)];
  const span = b[0] - a[0];
  const k = span > 0 ? Math.min(1, Math.max(0, (t - a[0]) / span)) : 1;
  let x = a[1] + (b[1] - a[1]) * k;
  let z = a[2] + (b[2] - a[2]) * k;
  let dx = b[1] - a[1];
  let dz = b[2] - a[2];
  if (actor.smoothPath && span > 0 && Math.hypot(dx, dz) > 0.05) {
    // Hermite through the keys: speed carries across a key unless the actor stands still on either side of it
    const tangent = (j) => {
      const p = keys[j - 1];
      const q = keys[j + 1];
      const c = keys[j];
      if (!p || !q || Math.hypot(c[1] - p[1], c[2] - p[2]) < 0.05 || Math.hypot(q[1] - c[1], q[2] - c[2]) < 0.05) return [0, 0];
      return [(q[1] - p[1]) / (q[0] - p[0]), (q[2] - p[2]) / (q[0] - p[0])];
    };
    const m0 = tangent(i);
    const m1 = tangent(Math.min(i + 1, keys.length - 1));
    const k2 = k * k;
    const k3 = k2 * k;
    const h00 = 2 * k3 - 3 * k2 + 1;
    const h10 = k3 - 2 * k2 + k;
    const h01 = -2 * k3 + 3 * k2;
    const h11 = k3 - k2;
    x = h00 * a[1] + h10 * span * m0[0] + h01 * b[1] + h11 * span * m1[0];
    z = h00 * a[2] + h10 * span * m0[1] + h01 * b[2] + h11 * span * m1[1];
    const d00 = 6 * k2 - 6 * k;
    const d10 = 3 * k2 - 4 * k + 1;
    const d11 = 3 * k2 - 2 * k;
    const vx = (d00 * a[1] + d10 * span * m0[0] - d00 * b[1] + d11 * span * m1[0]) / span;
    const vz = (d00 * a[2] + d10 * span * m0[1] - d00 * b[2] + d11 * span * m1[1]) / span;
    if (Math.hypot(vx, vz) > 0.3) {
      dx = vx;
      dz = vz;
    }
  }
  const active = t >= keys[0][0] && t < keys[keys.length - 1][0] && Math.hypot(dx, dz) > 0.05 && k < 1 && t >= a[0];
  actor.pos.x = x;
  actor.pos.z = z;
  if (active) {
    actor.moving = true;
    actor.yaw = angleLerp(actor.yaw, Math.atan2(dx, dz), Math.min(1, dt * 12));
  }
  return active;
}
