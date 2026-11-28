import * as THREE from 'three';
import { clock, mulberry32, clamp } from './util.js';
import * as W from './world.js';
import { Hud } from './hud.js';
import { VIEW_W, VIEW_H, DURATION } from './config.js';
import { buildWorld, buildShots, hudState } from './shots.js';

/**
 * Timeline player. Every frame hides all dynamic objects, then the active shot shows and poses
 * what it needs as a function of the timeline position T, so playback is deterministic.
 */
export class Film {
  constructor({ canvas, hudRoot }) {
    this.T = 0;
    this.rng = mulberry32(20261128);
    this.dynamic = [];
    this.actors = [];
    this.flames = [];
    this.particles = [];
    this.smokeTimers = {};
    this.tmp = new THREE.Vector3();
    this.hud = new Hud(hudRoot);

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.scene = new THREE.Scene();
    this.dayColor = new THREE.Color(0xd9e2f2);
    this.nightColor = new THREE.Color(0x3a4f78);
    this.scene.background = this.dayColor.clone();
    this.scene.fog = new THREE.Fog(0xd9e2f2, 80, 260);
    this.camera = new THREE.PerspectiveCamera(30, VIEW_W / VIEW_H, 1, 1200);
    this.camState = { tx: 0, tz: 0, dist: 40 };

    this.hemi = new THREE.HemisphereLight(0xf2f6ff, 0xaec3ea, 1.6);
    this.sun = new THREE.DirectionalLight(0xfff1df, 1.9);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0006;
    this.sun.shadow.normalBias = 0.05;
    this.fire = new THREE.PointLight(0xff9a4d, 0, 0, 2);
    this.scene.add(this.hemi, this.sun, this.sun.target, this.fire);

    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1200), new THREE.MeshLambertMaterial({ color: W.C.ground }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = 300;
    ground.receiveShadow = true;
    this.scene.add(ground);

    this.dot = W.softDotTexture();
    const flat = (geom, mat, y) => {
      const m = new THREE.Mesh(geom, mat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
      m.visible = false;
      this.scene.add(m);
      this.dynamic.push(m);
      return m;
    };
    this.waveRing = flat(new THREE.RingGeometry(0.82, 1, 72), new THREE.MeshBasicMaterial({ color: 0xffb46e, transparent: true, depthWrite: false }), 0.1);
    this.mistRing = flat(new THREE.RingGeometry(0.7, 1, 72), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, depthWrite: false }), 0.6);
    this.glowDisc = flat(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({
        map: W.softDotTexture('rgba(255,170,90,1)', 'rgba(255,140,60,0)'),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      0.08,
    );
    this.flashDisc = flat(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({ map: W.softDotTexture('rgba(255,236,190,1)', 'rgba(255,200,120,0)'), transparent: true, depthWrite: false }),
      0.5,
    );

    const n = 900;
    this.snowSeeds = new Float32Array(n * 3);
    for (let i = 0; i < n * 3; i++) this.snowSeeds[i] = this.rng();
    const geom = new THREE.BufferGeometry();
    geom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    this.snow = new THREE.Points(geom, new THREE.PointsMaterial({ map: this.dot, color: 0xffffff, size: 0.4, transparent: true, opacity: 0.9, depthWrite: false }));
    this.snow.frustumCulled = false;
    this.scene.add(this.snow);

    this.world = buildWorld(this);
    this.shots = buildShots(this);
  }

  // ------------------------------------------------------------ per-frame API used by shots

  show(...objects) {
    for (const o of objects) o.visible = true;
  }

  /** Orbit camera: look at (tx, 0, tz) from `dist` away at the given pitch/yaw (degrees). */
  cam(tx, tz, dist, pitch = 52, yaw = 0, fov = 30) {
    const p = (pitch * Math.PI) / 180;
    const y = (yaw * Math.PI) / 180;
    this.camera.fov = fov;
    this.camera.position.set(tx + Math.sin(y) * Math.cos(p) * dist, Math.sin(p) * dist, tz + Math.cos(y) * Math.cos(p) * dist);
    this.camera.lookAt(tx, 0.6, tz);
    this.camState = { tx, tz, dist };
  }

  camPose(pos, look, fov, dist = 40) {
    this.camera.fov = fov;
    this.camera.position.set(...pos);
    this.camera.lookAt(...look);
    this.camState = { tx: look[0], tz: look[2], dist };
  }

  proj(x, y, z) {
    this.tmp.set(x, y, z).project(this.camera);
    return { x: (this.tmp.x * 0.5 + 0.5) * VIEW_W, y: (-this.tmp.y * 0.5 + 0.5) * VIEW_H };
  }

  light(x, y, z, intensity) {
    this.fire.position.set(x, y, z);
    this.fireLevel = intensity;
  }

  glow(x, z, radius, opacity) {
    this.glowDisc.visible = true;
    this.glowDisc.position.set(x, 0.08, z);
    this.glowDisc.scale.setScalar(radius);
    this.glowDisc.material.opacity = opacity;
  }

  flash(x, z, radius, opacity) {
    this.flashDisc.visible = opacity > 0.01;
    this.flashDisc.position.set(x, 0.5, z);
    this.flashDisc.scale.setScalar(radius);
    this.flashDisc.material.opacity = opacity;
  }

  /** Expanding heat ring; k in 0..1. */
  wave(x, z, k, radius) {
    if (k <= 0 || k >= 1) return;
    this.waveRing.visible = true;
    this.waveRing.position.set(x, 0.1, z);
    this.waveRing.scale.setScalar(radius * (0.25 + 1.25 * k));
    this.waveRing.material.opacity = 0.75 * (1 - k);
  }

  /** White vapour ring hugging a fence line; k in 0..1. */
  mist(x, z, k, radius) {
    if (k <= 0 || k >= 1) return;
    this.mistRing.visible = true;
    this.mistRing.position.set(x, 0.6, z);
    this.mistRing.scale.setScalar(radius * (0.95 + 0.35 * k));
    this.mistRing.material.opacity = 0.85 * Math.sin(Math.PI * k);
  }

  smoke(key, x, y, z, size) {
    const left = (this.smokeTimers[key] || 0) - clock.dt;
    if (left > 0) {
      this.smokeTimers[key] = left;
      return;
    }
    this.smokeTimers[key] = 0.16;
    this.puff(x, y, z, 1, 0.25, size, 0xc9cfda, 0.34, 1.8 + size, 1.9, 0.2, 0.5);
  }

  puff(x, y, z, count, spread, size, color = 0xffffff, opacity = 0.85, rise = 0.6, life = 0.8, drag = 2.2, wind = 0) {
    for (let i = 0; i < count; i++) {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.dot, color, transparent: true, opacity, depthWrite: false }));
      const a = this.rng() * Math.PI * 2;
      const speed = spread * (0.5 + this.rng() * 0.7);
      sprite.position.set(x, y + this.rng() * 0.3, z);
      sprite.scale.setScalar(size * (0.6 + this.rng() * 0.8));
      this.scene.add(sprite);
      this.particles.push({ sprite, vx: Math.sin(a) * speed + wind, vy: rise * (0.5 + this.rng()), vz: Math.cos(a) * speed, life: 0, max: life * (0.7 + this.rng() * 0.6), opacity, drag });
    }
  }

  // ------------------------------------------------------------ overlay helpers

  /** Stream of rising labels spawned at `rate` per second between t0 and t1 around a world point. */
  floats(T, t0, t1, rate, x, y, z, text = '+100', kind = 'plus', spread = 40) {
    const n = Math.floor((t1 - t0) * rate);
    for (let i = 0; i < n; i++) {
      const age = T - (t0 + i / rate);
      if (age < 0 || age > 0.7) continue;
      const p = this.proj(x, y, z);
      const jx = (((i * 37) % 9) / 8 - 0.5) * spread;
      const jy = (((i * 53) % 7) / 6 - 0.5) * spread * 0.6;
      this.hud.sprite(kind, p.x + jx, p.y + jy - age * 45, { opacity: age < 0.5 ? 1 : 1 - (age - 0.5) / 0.2, text, scale: 0.8 + 0.2 * Math.min(1, age * 6) });
    }
  }

  /** Icons flying in sequence along an arc between two stage points. */
  arc(T, t0, t1, from, to, count, kind, lift = 110, fan = 0) {
    const span = t1 - t0;
    const flight = span * 0.5;
    for (let i = 0; i < count; i++) {
      const start = t0 + (i / count) * (span - flight);
      const k = (T - start) / flight;
      if (k <= 0 || k >= 1) continue;
      const side = fan ? ((i % 7) / 6 - 0.5) * fan : 0;
      const mx = (from.x + to.x) / 2 + side;
      const my = Math.min(from.y, to.y) - lift - Math.abs(side) * 0.15;
      const x = (1 - k) * (1 - k) * from.x + 2 * (1 - k) * k * mx + k * k * to.x;
      const y = (1 - k) * (1 - k) * from.y + 2 * (1 - k) * k * my + k * k * to.y;
      this.hud.sprite(Array.isArray(kind) ? kind[i % kind.length] : kind, x, y, { scale: 0.75 + 0.2 * Math.sin(Math.PI * k), rot: k * 200 });
    }
  }

  bar(x, y, z, frac, color) {
    const p = this.proj(x, y, z);
    this.hud.sprite('bar', p.x, p.y, { frac, color });
  }

  // ------------------------------------------------------------ frame

  restart() {
    this.T = 0;
  }

  step(dt) {
    clock.dt = dt;
    clock.t += dt;
    this.T = Math.min(DURATION, this.T + dt);
    const T = this.T;
    const index = Math.max(0, this.shots.findIndex((s) => T < s.t1));
    const shot = this.shots[index];
    const t0 = index ? this.shots[index - 1].t1 : 0;

    for (const o of this.dynamic) o.visible = false;
    this.fireLevel = 0;
    this.night = 0;
    this.hud.begin();
    shot.update(T - shot.lag * Math.min(1, (T - t0) / 0.8), dt);

    for (const a of this.actors) if (a.group.visible) a.update(dt);
    for (const flame of this.flames) flame.update(clock.t);
    this.particles = this.particles.filter((p) => {
      p.life += dt;
      const k = p.life / p.max;
      if (k >= 1) {
        this.scene.remove(p.sprite);
        p.sprite.material.dispose();
        return false;
      }
      const damp = Math.max(0, 1 - p.drag * dt);
      p.vx *= damp;
      p.vz *= damp;
      p.sprite.position.x += p.vx * dt;
      p.sprite.position.y += p.vy * dt;
      p.sprite.position.z += p.vz * dt;
      p.sprite.scale.multiplyScalar(1 + 1.2 * dt);
      p.sprite.material.opacity = p.opacity * (1 - k);
      return true;
    });

    const flicker = 1 + 0.12 * Math.sin(clock.t * 13) + 0.07 * Math.sin(clock.t * 29.7);
    this.fire.intensity = this.fireLevel * flicker;
    const night = this.night;
    this.scene.background.copy(this.dayColor).lerp(this.nightColor, night);
    this.scene.fog.color.copy(this.scene.background);
    this.hemi.intensity = 1.7 - night * 0.9;
    this.sun.intensity = 1.9 - night * 1.2;

    const { tx, tz, dist } = this.camState;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    this.sun.position.set(tx - 0.5 * dist, 0.9 * dist, tz + 0.28 * dist);
    this.sun.target.position.set(tx, 0, tz);
    const s = clamp(dist * 0.6, 14, 90);
    const sc = this.sun.shadow.camera;
    sc.left = -s;
    sc.right = s;
    sc.top = s;
    sc.bottom = -s;
    sc.near = 1;
    sc.far = dist * 3;
    sc.updateProjectionMatrix();
    this.scene.fog.near = dist * 1.3;
    this.scene.fog.far = dist * 3.4;
    this.updateSnow(clock.t, tx, tz, dist);

    this.hud.setState(hudState(T));
    this.hud.finish();
    this.renderer.render(this.scene, this.camera);
  }

  updateSnow(t, tx, tz, dist) {
    const pos = this.snow.geometry.attributes.position;
    const seeds = this.snowSeeds;
    const span = dist * 0.8;
    const height = dist * 0.42;
    this.snow.material.size = dist * 0.011;
    for (let i = 0; i < pos.count; i++) {
      const fall = (seeds[i * 3 + 1] + t * (0.09 + seeds[i * 3] * 0.05)) % 1;
      const x = (((seeds[i * 3] + t * 0.02 + Math.sin(t * 0.7 + seeds[i * 3 + 2] * 30) * 0.02) % 1) - 0.5) * span;
      pos.setXYZ(i, tx + x, (1 - fall) * height, tz + dist * 0.08 + (seeds[i * 3 + 2] - 0.5) * span);
    }
    pos.needsUpdate = true;
  }
}
