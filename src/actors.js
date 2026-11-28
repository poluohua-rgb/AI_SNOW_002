import * as THREE from 'three';
import { angleLerp, clock } from './util.js';
import { part, merged, smoothMat, flatMat, makePlankStack } from './world.js';

const SKIN = 0xf1c9a5;
const DARK = 0x3b3550;

export const STYLES = {
  blue: { parka: 0x2f7fd6, hat: 0xf2f4f8, trim: 0xf2f4f8 },
  red: { parka: 0xc23a3a, hat: 0xc23a3a, trim: 0xa82f2f },
  tan: { parka: 0xd39a3f, hat: 0x8a5a36, trim: 0xf3efe6 },
  teal: { parka: 0x2fa7b8, hat: 0x2fa7b8, trim: 0xf3efe6 },
  olive: { parka: 0x8a8f4a, hat: 0x6f5a3a, trim: 0xf3efe6 },
  rose: { parka: 0xd0605a, hat: 0xf3efe6, trim: 0xf3efe6 },
};

function limb(w, h, d, color) {
  const m = new THREE.Mesh(part(new THREE.BoxGeometry(w, h, d), color, [0, -h / 2, 0]), smoothMat);
  m.castShadow = true;
  return m;
}

let axeGeom;

/** Keyframe-driven puppet: callers set position/yaw, `moving`, `pose` and `carry`. */
export class Settler {
  constructor(styleName = 'blue', index = 0) {
    const style = STYLES[styleName];
    this.phase = index * 1.7;
    this.index = index;
    this.moving = false;
    this.pose = 'idle';
    this.yaw = 0;
    this.lift = 0;

    const torso = merged([
      part(new THREE.CylinderGeometry(0.2, 0.27, 0.52, 8), style.parka, [0, 0.57, 0]),
      part(new THREE.CylinderGeometry(0.28, 0.29, 0.09, 8), style.trim, [0, 0.34, 0]),
      part(new THREE.CylinderGeometry(0.21, 0.22, 0.1, 8), style.trim, [0, 0.83, 0]),
      part(new THREE.SphereGeometry(0.17, 10, 8), SKIN, [0, 0.99, 0]),
      part(new THREE.SphereGeometry(0.2, 10, 6, 0, Math.PI * 2, 0, Math.PI * 0.62), style.hat, [0, 1.0, -0.02]),
      part(new THREE.SphereGeometry(0.025, 5, 4), DARK, [0.065, 0.99, 0.155]),
      part(new THREE.SphereGeometry(0.025, 5, 4), DARK, [-0.065, 0.99, 0.155]),
    ]);
    this.group = new THREE.Group();
    this.group.scale.setScalar(1.35);
    this.body = new THREE.Mesh(torso, smoothMat);
    this.body.castShadow = true;
    this.group.add(this.body);
    this.legL = limb(0.11, 0.32, 0.13, DARK);
    this.legR = limb(0.11, 0.32, 0.13, DARK);
    this.legL.position.set(-0.09, 0.33, 0);
    this.legR.position.set(0.09, 0.33, 0);
    this.armL = limb(0.09, 0.34, 0.1, style.parka);
    this.armR = limb(0.09, 0.34, 0.1, style.parka);
    this.armL.position.set(-0.28, 0.8, 0);
    this.armR.position.set(0.28, 0.8, 0);
    this.group.add(this.legL, this.legR, this.armL, this.armR);

    if (!axeGeom) {
      axeGeom = merged([
        part(new THREE.CylinderGeometry(0.02, 0.02, 0.5, 5), 0x6f4a2e, [0, 0, 0.2], [Math.PI / 2, 0, 0]),
        part(new THREE.BoxGeometry(0.04, 0.2, 0.14), 0xcfd6e2, [0, -0.06, 0.42]),
      ]);
    }
    this.axe = new THREE.Mesh(axeGeom, flatMat);
    this.axe.position.set(0, -0.32, 0);
    this.axe.visible = false;
    this.armR.add(this.axe);
    this.stack = makePlankStack();
    this.stack.position.set(0, 0.5, -0.32);
    this.stack.visible = false;
    this.group.add(this.stack);
  }

  get pos() {
    return this.group.position;
  }

  set carry(v) {
    this.stack.visible = v;
  }

  update(dt) {
    this.group.rotation.y = this.yaw;
    this.axe.visible = this.pose === 'chop';
    let bob = 0;
    this.body.rotation.x = 0;
    if (this.moving) {
      this.phase += dt * 12;
      const s = Math.sin(this.phase);
      this.legL.rotation.x = s * 0.8;
      this.legR.rotation.x = -s * 0.8;
      this.armL.rotation.x = -s * 0.6;
      this.armR.rotation.x = s * 0.6;
      bob = Math.abs(s) * 0.05;
    } else {
      this.legL.rotation.x = this.legR.rotation.x = 0;
      this.armL.rotation.x = this.armR.rotation.x = 0;
    }
    if (this.pose === 'chop') {
      const k = (clock.t * 2 + this.index * 0.37) % 1;
      this.armR.rotation.x = k < 0.55 ? -1.0 - (k / 0.55) * 1.7 : -2.7 + ((k - 0.55) / 0.45) * 2.3;
      this.body.rotation.x = k < 0.55 ? -0.1 : 0.16;
    } else if (this.pose === 'cheer') {
      const j = Math.abs(Math.sin(clock.t * 7 + this.index));
      bob = j * 0.22;
      this.armL.rotation.x = this.armR.rotation.x = -2.7;
    } else if (this.pose === 'arms') {
      this.armL.rotation.x = this.armR.rotation.x = -2.9;
      this.armL.rotation.z = -0.4;
      this.armR.rotation.z = 0.4;
    }
    if (this.pose !== 'arms') this.armL.rotation.z = this.armR.rotation.z = 0;
    this.group.position.y = bob + this.lift;
    this.moving = false;
  }
}

const FUR = 0xf4f3ee;
const FUR_SHADE = 0xdddbd3;

export class Bear {
  constructor(spiky = false) {
    this.yaw = 0;
    this.phase = 0;
    this.moving = false;
    this.rear = 0;
    this.flash = 0;
    this.tilt = 0;
    this.group = new THREE.Group();
    this.inner = new THREE.Group();
    this.group.add(this.inner);
    const parts = [
      part(new THREE.SphereGeometry(0.72, 12, 9), FUR, [0, 0.95, -0.1], [0, 0, 0], [0.86, 0.8, 1.4]),
      part(new THREE.SphereGeometry(0.5, 10, 8), FUR, [0, 1.12, 0.62], [0, 0, 0], [0.9, 0.85, 0.9]),
      part(new THREE.SphereGeometry(0.36, 10, 8), FUR, [0, 1.08, 1.12]),
      part(new THREE.SphereGeometry(0.19, 8, 6), FUR_SHADE, [0, 0.98, 1.44], [0, 0, 0], [1, 0.8, 1.2]),
      part(new THREE.SphereGeometry(0.07, 6, 5), 0x2b2b33, [0, 1.02, 1.66]),
      part(new THREE.SphereGeometry(0.035, 5, 4), 0x2b2b33, [0.15, 1.2, 1.4]),
      part(new THREE.SphereGeometry(0.035, 5, 4), 0x2b2b33, [-0.15, 1.2, 1.4]),
      part(new THREE.SphereGeometry(0.1, 6, 5), FUR_SHADE, [0.24, 1.4, 1.08]),
      part(new THREE.SphereGeometry(0.1, 6, 5), FUR_SHADE, [-0.24, 1.4, 1.08]),
      part(new THREE.SphereGeometry(0.13, 6, 5), FUR, [0, 1.05, -1.1]),
    ];
    if (spiky) {
      for (let i = 0; i < 7; i++) {
        parts.push(part(new THREE.ConeGeometry(0.11, 0.55, 5), 0x6b6f80, [(i % 2 ? 0.14 : -0.14), 1.62 - Math.abs(i - 3) * 0.05, -0.85 + i * 0.27], [-0.3, 0, 0]));
      }
    }
    this.material = smoothMat.clone();
    this.body = new THREE.Mesh(merged(parts), this.material);
    this.body.castShadow = true;
    this.inner.add(this.body);
    this.legs = [
      [-0.36, 0.5],
      [0.36, 0.5],
      [-0.36, -0.62],
      [0.36, -0.62],
    ].map(([x, z]) => {
      const leg = new THREE.Mesh(part(new THREE.CylinderGeometry(0.2, 0.17, 0.75, 7), FUR, [0, -0.36, 0]), this.material);
      leg.position.set(x, 0.74, z);
      leg.castShadow = true;
      this.inner.add(leg);
      return leg;
    });
  }

  get pos() {
    return this.group.position;
  }

  update(dt) {
    this.group.rotation.y = this.yaw;
    if (this.moving) this.phase += dt * 7;
    const s = this.moving ? Math.sin(this.phase) : 0;
    this.legs[0].rotation.x = this.legs[3].rotation.x = s * 0.55;
    this.legs[1].rotation.x = this.legs[2].rotation.x = -s * 0.55;
    const roar = this.rear > 0.5 ? Math.sin(clock.t * 14) * 0.04 : 0;
    this.inner.rotation.x = -this.rear * 1.15 + roar;
    this.inner.position.y = this.rear * 0.85;
    this.inner.position.z = -this.rear * 0.5;
    this.inner.rotation.z = this.tilt * 1.5;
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
