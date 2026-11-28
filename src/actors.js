import * as THREE from 'three';
import { angleLerp, clock } from './util.js';
import { part, merged, plainSmooth, plainFlat, makePlankStack, box, cyl, cone, ball, torus, lathe } from './world.js';

const SKIN = 0xf1c9a5;
const DARK = 0x3b3550;

export const STYLES = {
  blue: { coat: 0x2f86e0, hood: 0x2a78d0, fur: 0xf4f6fa, mitt: 0x2b2b33, boot: 0x4a3326, strap: 0x7a4a2e, beard: 0x6b4630, trousers: 0x2b3a66 },
  red: { coat: 0xc8363c, hood: 0xc8363c, fur: 0xa62c32, mitt: 0x8a2228, boot: 0x5a3a28, strap: 0x7a2a2a, beard: 0, trousers: 0xa62c32 },
  tan: { coat: 0xb9803f, hood: 0x8a5a36, fur: 0xf3efe6, mitt: 0x4a3326, boot: 0x4a3326, strap: 0x6b4630, beard: 0x5a3a26, trousers: 0x5a4636 },
  teal: { coat: 0x2fa7b8, hood: 0x268c9c, fur: 0xf3efe6, mitt: 0x2b2b33, boot: 0x4a3326, strap: 0x6b4630, beard: 0, trousers: DARK },
  olive: { coat: 0x8a8f4a, hood: 0x6f5a3a, fur: 0xf3efe6, mitt: 0x4a3326, boot: 0x4a3326, strap: 0x6b4630, beard: 0x5a3a26, trousers: DARK },
  rose: { coat: 0xd0605a, hood: 0xb84e4a, fur: 0xf3efe6, mitt: 0x4a3326, boot: 0x4a3326, strap: 0x6b4630, beard: 0, trousers: DARK },
};

const geomCache = {};
function styleGeoms(name) {
  if (geomCache[name]) return geomCache[name];
  const s = STYLES[name];
  const body = [
    part(lathe([[0.001, 0.87], [0.13, 0.87], [0.2, 0.8], [0.215, 0.62], [0.25, 0.45], [0.3, 0.3], [0.26, 0.27], [0.001, 0.27]], 12), s.coat),
    part(torus(0.285, 0.052, 12, 6), s.fur, [0, 0.31, 0], [Math.PI / 2, 0, 0]),
    part(torus(0.228, 0.024, 12, 5), s.strap, [0, 0.56, 0], [Math.PI / 2, 0, 0]),
    part(box(0.05, 0.36, 0.03), s.strap, [0.09, 0.7, -0.19], [0.12, 0, 0.42]),
    part(box(0.05, 0.36, 0.03), s.strap, [-0.09, 0.7, -0.19], [0.12, 0, -0.42]),
    part(box(0.05, 0.34, 0.03), s.strap, [0.09, 0.7, 0.2], [-0.12, 0, -0.42]),
    part(torus(0.15, 0.055, 10, 6), s.fur, [0, 0.85, 0], [Math.PI / 2, 0, 0]),
    part(ball(0.2, 12, 9), s.hood, [0, 1.03, -0.025]),
    part(ball(0.15, 10, 8), SKIN, [0, 1.01, 0.075]),
    part(torus(0.15, 0.045, 12, 6), s.fur, [0, 1.02, 0.1]),
    part(ball(0.024, 5, 4), 0x2b2b33, [0.06, 1.03, 0.215]),
    part(ball(0.024, 5, 4), 0x2b2b33, [-0.06, 1.03, 0.215]),
  ];
  if (s.beard) body.push(part(ball(0.1, 8, 6), s.beard, [0, 0.945, 0.13], [0, 0, 0], [1.15, 0.9, 0.8]));
  const arm = merged([
    part(cyl(0.062, 0.07, 0.3, 7), s.coat, [0, -0.15, 0]),
    part(ball(0.075, 7, 5), s.coat, [0, 0, 0]),
    part(cyl(0.085, 0.085, 0.07, 7), s.fur, [0, -0.3, 0]),
    part(ball(0.075, 7, 6), s.mitt, [0, -0.37, 0]),
  ]);
  const leg = merged([part(cyl(0.075, 0.068, 0.26, 6), s.trousers, [0, -0.13, 0]), part(box(0.13, 0.11, 0.21), s.boot, [0, -0.29, 0.03])]);
  geomCache[name] = { body: merged(body), arm, leg };
  return geomCache[name];
}

let axeGeom;
let gunGeom;

/** Keyframe-driven puppet: callers set position/yaw, `moving`, `pose` and `carry`. */
export class Settler {
  constructor(styleName = 'blue', index = 0) {
    const geoms = styleGeoms(styleName);
    this.phase = index * 1.7;
    this.index = index;
    this.moving = false;
    this.pose = 'idle';
    this.yaw = 0;
    this.lift = 0;
    this.spin = 0;

    this.group = new THREE.Group();
    this.group.scale.setScalar(1.35);
    this.inner = new THREE.Group();
    this.group.add(this.inner);
    const add = (geom, x, y) => {
      const m = new THREE.Mesh(geom, plainSmooth);
      m.castShadow = true;
      m.position.set(x, y, 0);
      this.inner.add(m);
      return m;
    };
    this.body = add(geoms.body, 0, 0);
    this.legL = add(geoms.leg, -0.09, 0.36);
    this.legR = add(geoms.leg, 0.09, 0.36);
    this.armL = add(geoms.arm, -0.25, 0.77);
    this.armR = add(geoms.arm, 0.25, 0.77);

    if (!axeGeom) {
      axeGeom = merged([
        part(cyl(0.02, 0.02, 0.5, 5), 0x6f4a2e, [0, 0, 0.2], [Math.PI / 2, 0, 0]),
        part(box(0.04, 0.2, 0.15), 0xcfd6e2, [0, -0.06, 0.42]),
      ]);
      gunGeom = merged([
        part(box(0.045, 0.06, 0.62), 0x4a3326, [0, 0, 0.16]),
        part(cyl(0.018, 0.018, 0.4, 5), 0x2b2b33, [0, 0.02, 0.6], [Math.PI / 2, 0, 0]),
      ]);
    }
    this.axe = new THREE.Mesh(axeGeom, plainFlat);
    this.axe.position.set(0, -0.37, 0);
    this.axe.visible = false;
    this.armR.add(this.axe);
    this.gun = new THREE.Mesh(gunGeom, plainFlat);
    this.gun.position.set(-0.08, -0.37, 0);
    this.gun.rotation.x = Math.PI / 2 - 0.1;
    this.gun.visible = false;
    this.armR.add(this.gun);
    this.stack = makePlankStack();
    this.stack.position.set(0, 0.52, -0.34);
    this.stack.visible = false;
    this.inner.add(this.stack);
  }

  get pos() {
    return this.group.position;
  }

  set carry(v) {
    this.stack.visible = v;
  }

  /** World position of the rifle muzzle (valid in the 'aim' pose). */
  muzzle(out) {
    return this.gun.localToWorld(out.set(0, 0.02, 0.82));
  }

  update(dt) {
    this.group.rotation.y = this.yaw;
    this.axe.visible = this.pose === 'chop';
    this.gun.visible = this.pose === 'aim';
    const t = clock.t;
    let bob = 0;
    let lean = 0;
    let legs = 0;
    let aL = 0;
    let aR = 0;
    let zL = 0.08;
    let zR = -0.08;
    if (this.moving) {
      this.phase += dt * 13;
      const s = Math.sin(this.phase);
      legs = s * 0.95;
      aL = -s * 0.75;
      aR = s * 0.75;
      bob = Math.abs(Math.cos(this.phase)) * 0.06;
      lean = 0.2;
    } else {
      bob = Math.sin(t * 2.2 + this.index) * 0.006;
    }
    if (this.pose === 'chop') {
      const k = (t * 2 + this.index * 0.37) % 1;
      const swing = k < 0.6 ? -1.0 - (k / 0.6) * 1.8 : -2.8 + ((k - 0.6) / 0.4) * 2.4;
      aR = swing;
      aL = swing * 0.85;
      zL = -0.35;
      zR = 0.35;
      lean = k < 0.6 ? -0.12 : 0.24;
    } else if (this.pose === 'cheer') {
      bob = Math.abs(Math.sin(t * 7 + this.index)) * 0.24;
      aL = aR = -2.75;
      zL = -0.3 + Math.sin(t * 14) * 0.15;
      zR = 0.3 - Math.sin(t * 14) * 0.15;
    } else if (this.pose === 'arms') {
      aL = aR = -2.9;
      zL = -0.45 + Math.sin(t * 16 + this.index) * 0.2;
      zR = 0.45 - Math.sin(t * 16 + this.index) * 0.2;
    } else if (this.pose === 'flee') {
      aL = -2.7 + Math.sin(this.phase) * 0.3;
      aR = -2.7 - Math.sin(this.phase) * 0.3;
      zL = -0.5;
      zR = 0.5;
      lean = 0.28;
    } else if (this.pose === 'aim') {
      const kick = Math.max(0, 1 - ((t * 5 + this.index * 0.31) % 1) * 4);
      aR = -1.5 + kick * 0.14;
      aL = -1.35 + kick * 0.1;
      zL = -0.5;
      zR = 0.12;
      lean = -0.05 - kick * 0.06;
    } else if (this.stack.visible) {
      aL = aR = this.moving ? -0.5 : -0.35;
      lean += 0.12;
    }
    this.legL.rotation.x = legs;
    this.legR.rotation.x = -legs;
    this.armL.rotation.set(aL, 0, zL);
    this.armR.rotation.set(aR, 0, zR);
    this.inner.rotation.x = lean + this.spin;
    this.inner.position.y = this.spin ? 0.5 : 0;
    this.group.position.y = bob + this.lift;
    this.moving = false;
  }
}

const FUR = 0xf7f8fc;
const FUR_SHADE = 0xdfe5f2;
const FUR_GREY = 0xbcc3d4;

let bearGeoms;
function buildBearGeoms() {
  const body = [
    part(ball(0.75, 14, 10), FUR, [0, 1.0, -0.12], [0, 0, 0], [0.98, 0.92, 1.5]),
    part(ball(0.62, 12, 9), FUR, [0, 1.14, 0.5], [0, 0, 0], [1.0, 0.95, 1.0]),
    part(ball(0.66, 12, 9), FUR, [0, 1.02, -0.72], [0, 0, 0], [1.0, 0.95, 1.0]),
    part(ball(0.6, 12, 8), FUR_SHADE, [0, 0.78, -0.1], [0, 0, 0], [0.9, 0.6, 1.5]),
    part(ball(0.46, 10, 8), FUR, [0, 1.18, 0.9]),
    part(ball(0.14, 7, 5), FUR, [0, 1.05, -1.3]),
  ];
  const head = [
    part(ball(0.37, 12, 9), FUR, [0, 0, 0.12], [0, 0, 0], [1.0, 0.9, 1.08]),
    part(ball(0.21, 10, 7), FUR_SHADE, [0, -0.04, 0.46], [0, 0, 0], [0.92, 0.7, 1.25]),
    part(ball(0.075, 7, 5), 0x23232b, [0, 0.0, 0.72]),
    part(ball(0.035, 5, 4), 0x23232b, [0.16, 0.1, 0.4]),
    part(ball(0.035, 5, 4), 0x23232b, [-0.16, 0.1, 0.4]),
    part(ball(0.11, 7, 5), FUR_SHADE, [0.25, 0.3, 0.05]),
    part(ball(0.11, 7, 5), FUR_SHADE, [-0.25, 0.3, 0.05]),
    part(ball(0.15, 8, 6), 0x7a1f2a, [0, -0.13, 0.4], [0, 0, 0], [0.85, 0.5, 1.3]),
  ];
  const jaw = [
    part(ball(0.17, 8, 6), FUR_SHADE, [0, -0.02, 0.24], [0, 0, 0], [0.85, 0.5, 1.4]),
    part(cone(0.025, 0.08, 4), 0xffffff, [0.08, 0.06, 0.4]),
    part(cone(0.025, 0.08, 4), 0xffffff, [-0.08, 0.06, 0.4]),
  ];
  const leg = [part(cyl(0.25, 0.2, 0.78, 8), FUR, [0, -0.36, 0]), part(ball(0.25, 8, 6), FUR, [0, 0, 0]), part(ball(0.23, 8, 6), FUR_SHADE, [0, -0.72, 0.07], [0, 0, 0], [1, 0.5, 1.3])];
  for (const x of [-0.1, 0, 0.1]) leg.push(part(cone(0.03, 0.12, 4), 0x33333b, [x, -0.76, 0.34], [Math.PI / 2, 0, 0]));
  const spikes = [];
  for (let i = 0; i < 9; i++) {
    const z = -0.95 + i * 0.25;
    for (const x of [-0.2, 0.2]) spikes.push(part(cone(0.1, 0.5 + (i % 3) * 0.1, 5), i % 2 ? 0x6b6f80 : 0x565a6c, [x + (i % 2 ? 0.05 : -0.05), 1.62 - Math.abs(i - 4.5) * 0.05, z], [-0.35, 0, x * 0.9]));
  }
  for (let i = 0; i < 6; i++) spikes.push(part(ball(0.3, 7, 5), FUR_GREY, [0, 1.4, -0.8 + i * 0.3], [0, 0, 0], [1.6, 0.5, 1]));
  return { body: merged(body), head: merged(head), jaw: merged(jaw), leg: merged(leg), spikes: merged(spikes) };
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
    this.head = add(bearGeoms.head, this.inner, 0, 1.2, 1.05);
    this.jaw = add(bearGeoms.jaw, this.head, 0, -0.14, 0.18);
    this.legs = [
      [-0.4, 0.5],
      [0.4, 0.5],
      [-0.4, -0.72],
      [0.4, -0.72],
    ].map(([x, z]) => add(bearGeoms.leg, this.inner, x, 0.8, z));
  }

  get pos() {
    return this.group.position;
  }

  update(dt) {
    const t = clock.t;
    this.group.rotation.y = this.yaw;
    if (this.moving) this.phase += dt * 9;
    const run = this.moving ? 1 : 0;
    const front = Math.sin(this.phase) * 0.75 * run;
    const hind = Math.sin(this.phase + 2.3) * 0.75 * run;
    const rear = this.rear;
    const paw = rear * (-1.2 + Math.sin(t * 9) * 0.45);
    this.legs[0].rotation.x = front + paw;
    this.legs[1].rotation.x = front * 0.9 + rear * (-1.2 + Math.sin(t * 9 + 1.6) * 0.45);
    this.legs[2].rotation.x = hind + rear * 1.0;
    this.legs[3].rotation.x = hind * 0.9 + rear * 1.0;
    const shake = rear > 0.5 ? Math.sin(t * 14) * 0.04 : 0;
    this.inner.rotation.x = -rear * 1.1 + shake + Math.sin(this.phase + 0.8) * 0.07 * run;
    this.inner.position.y = rear * 0.75 + Math.abs(Math.sin(this.phase)) * 0.08 * run + Math.sin(t * 2) * 0.01;
    this.inner.position.z = -rear * 0.5;
    this.inner.rotation.z = this.tilt * 1.5;
    const open = Math.max(this.roar, rear * (0.6 + 0.4 * Math.abs(Math.sin(t * 5))));
    this.jaw.rotation.x = open * 0.7;
    this.head.rotation.x = rear * 0.75 - open * 0.25 + Math.sin(t * 1.7) * 0.04;
    this.head.rotation.y = rear > 0.3 ? Math.sin(t * 6) * 0.12 : Math.sin(t * 0.9) * 0.1 * (1 - run);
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
  const x = a[1] + (b[1] - a[1]) * k;
  const z = a[2] + (b[2] - a[2]) * k;
  const dx = b[1] - a[1];
  const dz = b[2] - a[2];
  const active = t >= keys[0][0] && t < keys[keys.length - 1][0] && Math.hypot(dx, dz) > 0.05 && k < 1 && t >= a[0];
  actor.pos.x = x;
  actor.pos.z = z;
  if (active) {
    actor.moving = true;
    actor.yaw = angleLerp(actor.yaw, Math.atan2(dx, dz), Math.min(1, dt * 12));
  }
  return active;
}
