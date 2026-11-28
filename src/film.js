import * as THREE from 'three';
import { clock, mulberry32, clamp } from './util.js';
import * as W from './world.js';
import { softDotTexture, snowTexture, starTexture, frost, frostBase } from './fx.js';
import { Hud } from './hud.js';
import { VIEW_W, VIEW_H, DURATION } from './config.js';
import { buildWorld, buildShots, hudState } from './shots.js';

const rgb = (r, g, b) => new THREE.Color().setRGB(r, g, b);
// Light rigs (linear RGB). Day: cool sky fill with a warm low sun from behind-right, so shadows read blue.
const DAY = { sky: rgb(0.7, 0.79, 1.0), ground: rgb(0.56, 0.62, 0.88), hemi: 2.25, sun: rgb(1.0, 0.88, 0.68), sunI: 2.3, bg: new THREE.Color(0xdde5f5) };
const NIGHT = { sky: rgb(0.5, 0.62, 1.0), ground: rgb(0.3, 0.38, 0.7), hemi: 1.5, sun: rgb(0.9, 0.92, 1.0), sunI: 2.0, bg: new THREE.Color(0x5f7dab) };
const DAY_SUN = [0.58, 0.66, -0.48];

/**
 * Timeline player. Every frame hides all dynamic objects, then the active shot shows and poses
 * what it needs as a function of the timeline position T, so playback is deterministic.
 */
export class Film {
  constructor({ canvas, hudRoot }) {
    this.T = 0;
    this.prevLocal = 0;
    this.local = 0;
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
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.scene = new THREE.Scene();
    this.scene.background = DAY.bg.clone();
    this.scene.fog = new THREE.Fog(DAY.bg.getHex(), 80, 260);
    this.camera = new THREE.PerspectiveCamera(30, VIEW_W / VIEW_H, 1, 1200);
    this.camState = { tx: 0, tz: 0, dist: 40 };

    this.hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, DAY.hemi);
    this.sun = new THREE.DirectionalLight(0xffffff, DAY.sunI);
    this.sun.castShadow = true;
    this.sun.shadow.mapSize.set(2048, 2048);
    this.sun.shadow.bias = -0.0005;
    this.sun.shadow.normalBias = 0.06;
    this.sun.shadow.radius = 3.5;
    this.fire = new THREE.PointLight(0xff9a4d, 0, 0, 2);
    this.fire2 = new THREE.PointLight(0xffa860, 0, 0, 2);
    this.scene.add(this.hemi, this.sun, this.sun.target, this.fire, this.fire2);

    const snowMap = snowTexture();
    snowMap.repeat.set(2400 / 46, 1200 / 46);
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(2400, 1200), new THREE.MeshLambertMaterial({ color: W.C.ground, map: snowMap }));
    ground.rotation.x = -Math.PI / 2;
    ground.position.x = 300;
    ground.receiveShadow = true;
    this.scene.add(ground);

    this.dot = softDotTexture();
    this.starTex = starTexture();
    const flat = (geom, mat, y) => {
      const m = new THREE.Mesh(geom, mat);
      m.rotation.x = -Math.PI / 2;
      m.position.y = y;
      m.visible = false;
      this.scene.add(m);
      this.dynamic.push(m);
      return m;
    };
    this.waveRing = flat(new THREE.RingGeometry(0.72, 1, 72), new THREE.MeshBasicMaterial({ map: softRingTexture(), color: 0xffc890, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }), 0.1);
    this.mistRing = flat(new THREE.RingGeometry(0.62, 1.12, 72), new THREE.MeshBasicMaterial({ map: softRingTexture(), color: 0xffffff, transparent: true, depthWrite: false }), 0.5);
    this.glowDisc = flat(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({
        map: softDotTexture('rgba(255,150,70,1)', 'rgba(255,120,50,0)', 'rgba(255,135,60,0.55)'),
        transparent: true,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
      0.08,
    );
    this.flashDisc = flat(
      new THREE.CircleGeometry(1, 48),
      new THREE.MeshBasicMaterial({ map: softDotTexture('rgba(255,240,200,1)', 'rgba(255,190,110,0)', 'rgba(255,214,150,0.7)'), transparent: true, depthWrite: false }),
      0.5,
    );
    this.stars = [];
    for (let i = 0; i < 12; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.starTex, color: 0xffc070, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
      s.visible = false;
      s.renderOrder = 20;
      this.scene.add(s);
      this.dynamic.push(s);
      this.stars.push(s);
    }
    this.starCount = 0;

    this.snowLayers = [
      [900, 0.0075, 0.9],
      [40, 0.03, 0.45],
    ].map(([n, size, opacity], layer) => {
      const seeds = new Float32Array(n * 3);
      for (let i = 0; i < n * 3; i++) seeds[i] = this.rng();
      const geom = new THREE.BufferGeometry();
      geom.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
      const points = new THREE.Points(geom, new THREE.PointsMaterial({ map: this.dot, color: 0xffffff, size: 0.4, transparent: true, opacity, depthWrite: false, fog: false }));
      points.frustumCulled = false;
      points.renderOrder = 15 + layer;
      this.scene.add(points);
      return { points, seeds, size, opacity };
    });

    this.world = buildWorld(this);
    this.shots = buildShots(this);
  }

  // ------------------------------------------------------------ per-frame API used by shots

  show(...objects) {
    for (const o of objects) o.visible = true;
  }

  /** True on the frame where the shot's local time crosses t0 (one-shot effects). */
  hit(t0) {
    return this.prevLocal < t0 && this.local >= t0;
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

  light2(x, y, z, intensity) {
    this.fire2.position.set(x, y, z);
    this.fire2Level = intensity;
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

  /** Additive star burst facing the camera (ignition, muzzle flashes, hits). */
  star(x, y, z, size, opacity = 1, color = 0xffc070, spin = 0) {
    const s = this.stars[this.starCount++ % this.stars.length];
    s.visible = opacity > 0.01;
    s.position.set(x, y, z);
    s.scale.setScalar(size);
    s.material.opacity = opacity;
    s.material.color.set(color);
    s.material.rotation = spin;
  }

  /** Expanding heat ring; k in 0..1. */
  wave(x, z, k, radius) {
    if (k <= 0 || k >= 1) return;
    this.waveRing.visible = true;
    this.waveRing.position.set(x, 0.1, z);
    this.waveRing.scale.setScalar(radius * (0.25 + 1.2 * k));
    this.waveRing.material.opacity = 0.8 * (1 - k);
  }

  /** White vapour hugging a fence line; k in 0..1. Also throws up puffs and sparkling streaks. */
  mist(x, z, k, radius) {
    if (k <= 0 || k >= 1) return;
    this.mistRing.visible = true;
    this.mistRing.position.set(x, 0.5, z);
    this.mistRing.scale.setScalar(radius * (0.98 + 0.22 * k));
    this.mistRing.material.opacity = 0.9 * Math.sin(Math.PI * Math.min(1, k * 1.15));
    const n = Math.round(clamp(radius * 2.2, 8, 40) * clock.dt * 6 * (1 - k * 0.6));
    for (let i = 0; i < n; i++) {
      const a = this.rng() * Math.PI * 2;
      const r = radius * (0.96 + this.rng() * 0.16);
      const px = x + Math.sin(a) * r;
      const pz = z + Math.cos(a) * r;
      if (this.rng() < 0.55) {
        this.spawn({ x: px, y: 0.4, z: pz, vx: Math.sin(a) * 0.8, vy: 0.7 + this.rng(), vz: Math.cos(a) * 0.8, size: radius * 0.09 + 0.5 + this.rng() * 0.6, opacity: 0.7, life: 0.7 + this.rng() * 0.5, grow: 1.4 });
      } else {
        this.spawn({ x: px, y: 0.8 + this.rng() * 0.6, z: pz, vy: 3.5 + this.rng() * 3, size: 0.07 + radius * 0.006, stretch: 9 + this.rng() * 8, opacity: 0.95, life: 0.3 + this.rng() * 0.3, grow: 0, additive: true });
      }
    }
  }

  smoke(key, x, y, z, size) {
    const left = (this.smokeTimers[key] || 0) - clock.dt;
    if (left > 0) {
      this.smokeTimers[key] = left;
      return;
    }
    this.smokeTimers[key] = 0.13;
    this.spawn({ x, y, z, vx: 0.45 + this.rng() * 0.3, vy: 1.6 + size + this.rng(), vz: -0.25, size: size * (0.7 + this.rng() * 0.6), color: 0xb9bfcc, opacity: 0.3, life: 1.6 + this.rng() * 1.2, drag: 0.2, grow: 0.9 });
  }

  puff(x, y, z, count, spread, size, color = 0xffffff, opacity = 0.85, rise = 0.6, life = 0.8, drag = 2.2, wind = 0) {
    for (let i = 0; i < count; i++) {
      const a = this.rng() * Math.PI * 2;
      const speed = spread * (0.5 + this.rng() * 0.7);
      this.spawn({ x, y: y + this.rng() * 0.3, z, vx: Math.sin(a) * speed + wind, vy: rise * (0.5 + this.rng()), vz: Math.cos(a) * speed, size: size * (0.6 + this.rng() * 0.8), color, opacity, life: life * (0.7 + this.rng() * 0.6), drag });
    }
  }

  spawn({ x, y, z, vx = 0, vy = 0, vz = 0, size = 1, stretch = 1, color = 0xffffff, opacity = 0.85, life = 0.8, drag = 2.2, grow = 1.2, additive = false, gravity = 0 }) {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.dot, color, transparent: true, opacity, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending }));
    sprite.position.set(x, y, z);
    sprite.scale.set(size, size * stretch, 1);
    sprite.renderOrder = 10;
    this.scene.add(sprite);
    this.particles.push({ sprite, vx, vy, vz, life: 0, max: life, opacity, drag, grow, gravity });
  }

  clearParticles() {
    for (const p of this.particles) {
      this.scene.remove(p.sprite);
      p.sprite.material.dispose();
    }
    this.particles.length = 0;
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

  /** Jump to a point on the timeline without replaying what lies between. */
  seek(t) {
    this.T = clamp(t, 0, DURATION);
    this.jumped = true;
    this.clearParticles();
  }

  restart() {
    this.seek(0);
  }

  step(dt) {
    clock.dt = dt;
    clock.t += dt;
    this.T = Math.min(DURATION, this.T + dt);
    const T = this.T;
    const index = Math.max(0, this.shots.findIndex((s) => T < s.t1));
    const shot = this.shots[index];
    const t0 = index ? this.shots[index - 1].t1 : 0;
    const local = T - shot.lag * Math.min(1, (T - t0) / 0.8);
    this.prevLocal = this.jumped ? local : this.local;
    this.local = local;
    this.jumped = false;

    for (const o of this.dynamic) o.visible = false;
    this.fireLevel = 0;
    this.fire2Level = 0;
    this.night = 0;
    this.sunDir = DAY_SUN;
    this.gust = 0;
    this.starCount = 0;
    frost.value = 0;
    frostBase.value = 0.3;
    this.hud.begin();
    shot.update(local, dt);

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
      p.vy -= p.gravity * dt;
      p.sprite.position.x += p.vx * dt;
      p.sprite.position.y += p.vy * dt;
      p.sprite.position.z += p.vz * dt;
      p.sprite.scale.multiplyScalar(1 + p.grow * dt);
      p.sprite.material.opacity = p.opacity * (1 - k) * Math.min(1, k * 8);
      return true;
    });

    const flicker = 1 + 0.1 * Math.sin(clock.t * 13) + 0.06 * Math.sin(clock.t * 29.7);
    this.fire.intensity = this.fireLevel * flicker;
    this.fire2.intensity = this.fire2Level * flicker;
    const night = this.night;
    this.scene.background.copy(DAY.bg).lerp(NIGHT.bg, night);
    this.scene.fog.color.copy(this.scene.background);
    this.hemi.color.copy(DAY.sky).lerp(NIGHT.sky, night);
    this.hemi.groundColor.copy(DAY.ground).lerp(NIGHT.ground, night);
    this.hemi.intensity = DAY.hemi + (NIGHT.hemi - DAY.hemi) * night;
    this.sun.color.copy(DAY.sun).lerp(NIGHT.sun, night);
    this.sun.intensity = DAY.sunI + (NIGHT.sunI - DAY.sunI) * night;

    const { tx, tz, dist } = this.camState;
    this.camera.updateProjectionMatrix();
    this.camera.updateMatrixWorld();
    const [sx, sy, sz] = this.sunDir;
    this.sun.position.set(tx + sx * dist, sy * dist, tz + sz * dist);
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
    this.updateSnow(clock.t, dist);

    this.hud.setState(hudState(T));
    this.hud.finish();
    this.renderer.render(this.scene, this.camera);
  }

  /** Flakes live in a box in front of the lens, so every shot gets the same density whatever its framing. */
  updateSnow(t, dist) {
    const cam = this.camera;
    const e = cam.matrixWorld.elements;
    const gust = this.gust;
    const depth = Math.min(dist, 60);
    const halfH = Math.tan((cam.fov * Math.PI) / 360);
    for (const { points, seeds, size, opacity } of this.snowLayers) {
      const pos = points.geometry.attributes.position;
      points.material.size = depth * size;
      points.material.opacity = opacity * (1 + gust * 0.1);
      for (let i = 0; i < pos.count; i++) {
        const sa = seeds[i * 3];
        const sb = seeds[i * 3 + 1];
        const scd = seeds[i * 3 + 2];
        const d = depth * (0.45 + scd * 0.55);
        const fall = (sb + t * (0.1 + sa * 0.06) * (1 + gust * 1.5)) % 1;
        const drift = (sa + t * (0.02 + gust * 0.35) + Math.sin(t * 0.7 + scd * 30) * 0.015) % 1;
        const px = (drift - 0.5) * 2.4 * d * halfH * (VIEW_W / VIEW_H) * 1.25;
        const py = (0.5 - fall) * 2.4 * d * halfH;
        pos.setXYZ(i, cam.position.x + e[0] * px + e[4] * py - e[8] * d, cam.position.y + e[1] * px + e[5] * py - e[9] * d, cam.position.z + e[2] * px + e[6] * py - e[10] * d);
      }
      pos.needsUpdate = true;
    }
  }
}

let ringTex;
/** Radial falloff along a ring's width (RingGeometry maps v across the band via its UV layout). */
function softRingTexture() {
  if (ringTex) return ringTex;
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 128 * 0.6, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.55, 'rgba(255,255,255,1)');
  grad.addColorStop(0.8, 'rgba(255,255,255,0.8)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  ringTex = new THREE.CanvasTexture(c);
  ringTex.colorSpace = THREE.SRGBColorSpace;
  return ringTex;
}
