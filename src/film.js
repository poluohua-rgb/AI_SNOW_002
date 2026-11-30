import * as THREE from 'three';
import { clock, mulberry32, clamp } from './util.js';
import * as W from './world.js';
import { softDotTexture, snowTexture, starTexture, frost, frostBase, frostIce } from './fx.js';
import { Hud } from './hud.js';
import { VIEW_W, VIEW_H, DURATION } from './config.js';
import { buildWorld, buildShots, hudState } from './shots.js';

const rgb = (r, g, b) => new THREE.Color().setRGB(r, g, b);
// Light rigs (linear RGB), solved from reference pixels: lit snow reads (217, 226, 239) and snow in shadow
// (176, 205, 232), so a broad cyan sky fill carries most of the light and a weak orange sun adds the rest.
const DAY = { sky: rgb(0.555, 0.77, 1.0), ground: rgb(0.36, 0.44, 0.66), hemi: 2.62, sun: rgb(1.0, 0.58, 0.22), sunI: 1.3, bg: new THREE.Color(0xd9e2ef) };
const NIGHT = { sky: rgb(0.56, 0.68, 1.0), ground: rgb(0.3, 0.38, 0.7), hemi: 1.72, sun: rgb(0.94, 0.95, 1.0), sunI: 2.7, bg: new THREE.Color(0x5f7dab) };
const DAY_SUN = [0.58, 0.66, -0.48];

const POST_VERT = 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
// warm pixels (fire, embers, lit windows) feed the glow; snow does not
const BRIGHT_FRAG = `
uniform sampler2D tScene; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tScene, vUv).rgb;
  float warm = smoothstep(0.1, 0.45, c.r - c.b) * smoothstep(0.25, 0.7, c.r);
  gl_FragColor = vec4(c * warm, 1.0);
}`;
const BLUR_FRAG = `
uniform sampler2D tScene; uniform vec2 uDir; varying vec2 vUv;
void main() {
  vec3 c = texture2D(tScene, vUv).rgb * 0.227;
  c += (texture2D(tScene, vUv + uDir * 1.385).rgb + texture2D(tScene, vUv - uDir * 1.385).rgb) * 0.316;
  c += (texture2D(tScene, vUv + uDir * 3.231).rgb + texture2D(tScene, vUv - uDir * 3.231).rgb) * 0.07;
  gl_FragColor = vec4(c, 1.0);
}`;
// final pass: glow, then a per-shot grade applied to display-referred colour (lift + gain * c^gamma, saturation)
const GRADE_FRAG = `
uniform sampler2D tScene; uniform sampler2D tGlow; uniform float uGlow;
uniform vec3 uLift; uniform vec3 uGamma; uniform vec3 uGain; uniform float uSat; uniform float uVig;
varying vec2 vUv;
void main() {
  vec3 c = texture2D(tScene, vUv).rgb + texture2D(tGlow, vUv).rgb * uGlow;
  c = clamp(c, 0.0, 1.0);
  c = mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
  c = uLift + uGain * pow(c, uGamma);
  float l = dot(c, vec3(0.299, 0.587, 0.114));
  c = mix(vec3(l), c, uSat);
  vec2 q = (vUv - 0.5) * vec2(1.0, 1.1);
  c *= 1.0 - uVig * smoothstep(0.28, 0.78, length(q));
  gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
}`;
function auraTexture() {
  const c = document.createElement('canvas');
  c.width = 256;
  c.height = 64;
  const g = c.getContext('2d');
  const grad = g.createLinearGradient(0, 0, 0, 64);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.35)');
  grad.addColorStop(1, 'rgba(255,255,255,1)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 256, 64);
  // rising streaks: some columns burn brighter and reach higher than the even glow
  const rng = mulberry32(73);
  for (let x = 0; x < 256; x += 1 + ((rng() * 3) | 0)) {
    const reach = 10 + rng() * 44;
    const streak = g.createLinearGradient(0, 64 - reach, 0, 64);
    streak.addColorStop(0, 'rgba(255,255,255,0)');
    streak.addColorStop(1, `rgba(255,255,255,${0.25 + rng() * 0.55})`);
    g.fillStyle = streak;
    g.fillRect(x, 64 - reach, 1, reach);
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.repeat.x = 2;
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

const NO_GRADE = { lift: [0, 0, 0], gamma: [1, 1, 1], gain: [1, 1, 1], sat: 1, glow: 0.35 };

/**
 * Timeline player. Every frame hides all dynamic objects, then the active shot shows and poses
 * what it needs as a function of the timeline position T, so playback is deterministic.
 */
const TMP_COLOR = new THREE.Color();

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

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false });
    this.grade = NO_GRADE;
    this.buildPost();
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
    this.sun.shadow.radius = 4;
    this.sun.shadow.intensity = 1;
    this.fire = new THREE.PointLight(0xff9a4d, 0, 12, 2);
    this.fire2 = new THREE.PointLight(0xffa860, 0, 12, 2);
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
    this.waveRing = flat(new THREE.RingGeometry(0.72, 1, 72), new THREE.MeshBasicMaterial({ map: softRingTexture(), color: 0xeef5ff, transparent: true, depthWrite: false }), 0.1);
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
      new THREE.MeshBasicMaterial({ map: softDotTexture('rgba(250,252,255,1)', 'rgba(214,230,255,0)', 'rgba(236,244,255,0.7)'), transparent: true, depthWrite: false }),
      0.5,
    );
    // firelight soaking a camp floor: tints towards ember red instead of washing out like the additive glow
    this.emberDisc = flat(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: softDotTexture('rgba(236,104,48,1)', 'rgba(170,52,40,0)', 'rgba(214,84,46,0.95)'), transparent: true, depthWrite: false }), 0.07);
    // snow creeping back over a camp floor as its fire dies down; the hole is the ground the fire still keeps clear
    this.snowDisc = flat(new THREE.CircleGeometry(1, 64), new THREE.MeshLambertMaterial({ color: W.C.ground, map: snowHoleTexture(), transparent: true, depthWrite: false }), 0.09);
    this.snowDisc.receiveShadow = true;
    this.snowDisc.renderOrder = 2;
    this.bloomSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: softDotTexture('rgba(255,190,90,1)', 'rgba(255,110,30,0)', 'rgba(255,140,50,0.45)'), transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
    this.bloomSprite.visible = false;
    this.bloomSprite.renderOrder = 19;
    this.scene.add(this.bloomSprite);
    this.dynamic.push(this.bloomSprite);
    // frozen vapour over a camp while it ices up: thinner in the middle so the furnace glow shows through
    this.veilDisc = flat(new THREE.CircleGeometry(1, 48), new THREE.MeshBasicMaterial({ map: veilTexture(), color: 0xf2f7ff, transparent: true, depthWrite: false }), 0.6);
    this.veilDisc.renderOrder = 8;
    // bank of vapour standing on the fence line
    this.bankMat = new THREE.SpriteMaterial({ map: softDotTexture('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 'rgba(255,255,255,0.75)'), color: 0xf4f8ff, transparent: true, depthWrite: false });
    this.bank = [];
    for (let i = 0; i < 44; i++) {
      const sp = new THREE.Sprite(this.bankMat);
      sp.visible = false;
      sp.renderOrder = 9;
      this.scene.add(sp);
      this.dynamic.push(sp);
      this.bank.push(sp);
    }
    this.auraWall = new THREE.Mesh(
      new THREE.CylinderGeometry(1, 1, 1, 48, 1, true),
      new THREE.MeshBasicMaterial({ map: auraTexture(), color: 0xff3a30, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }),
    );
    this.auraWall.visible = false;
    this.auraWall.renderOrder = 6;
    this.scene.add(this.auraWall);
    this.dynamic.push(this.auraWall);
    this.stars = [];
    for (let i = 0; i < 28; i++) {
      const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: this.starTex, color: 0xffc070, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
      s.visible = false;
      s.renderOrder = 20;
      this.scene.add(s);
      this.dynamic.push(s);
      this.stars.push(s);
    }
    this.starCount = 0;

    this.snowLayers = [
      [320, 0.0052, 0.75],
      [12, 0.022, 0.3],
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
    this.glowDisc.material.opacity = opacity * 0.6;
  }

  /** Snow closing in on a camp floor, leaving `hole` units clear around (x, z). */
  snowIn(x, z, hole) {
    this.snowDisc.visible = true;
    this.snowDisc.position.set(x, 0.09, z);
    this.snowDisc.scale.setScalar(hole / 0.16);
  }

  /** Ember-red wash over a floor of the given radius (a furnace flaring up). */
  ember(x, z, radius, opacity, tone = 0xffffff) {
    this.emberDisc.visible = opacity > 0.01;
    this.emberDisc.material.color.set(tone);
    this.emberDisc.position.set(x, 0.07, z);
    this.emberDisc.scale.setScalar(radius);
    this.emberDisc.material.opacity = opacity;
  }

  /** Soft orange bloom around a flaring furnace. */
  bloom(x, y, z, size, opacity) {
    this.bloomSprite.visible = opacity > 0.01;
    this.bloomSprite.position.set(x, y, z);
    this.bloomSprite.scale.setScalar(size);
    this.bloomSprite.material.opacity = opacity;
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

  /** Coloured light rising off a fence line (camp upgrades). */
  aura(x, z, radius, height, opacity, color = 0xff3a30) {
    this.auraWall.visible = opacity > 0.01;
    this.auraWall.position.set(x, height / 2, z);
    this.auraWall.scale.set(radius, height, radius);
    this.auraWall.material.opacity = opacity;
    this.auraWall.material.color.set(color);
  }

  /** Expanding heat ring; k in 0..1. */
  wave(x, z, k, radius) {
    if (k <= 0 || k >= 1) return;
    this.waveRing.visible = true;
    this.waveRing.position.set(x, 0.1, z);
    this.waveRing.scale.setScalar(radius * (0.25 + 1.2 * k));
    this.waveRing.material.opacity = 0.55 * (1 - k);
  }

  /**
   * A camp icing over: vapour banked up on the fence line, a thin veil over the floor, and ice needles
   * shooting up along the fence. k in 0..1; veil = how much of the inside whites out.
   */
  mist(x, z, k, radius, veil = 0.45, ring = 1) {
    if (k <= 0 || k >= 1) return;
    const env = Math.min(1, k * 6) * (1 - Math.max(0, (k - 0.3) / 0.7) ** 1.15);
    this.mistRing.visible = true;
    this.mistRing.position.set(x, 0.5, z);
    this.mistRing.scale.setScalar(radius * (0.97 + 0.08 * k));
    this.mistRing.material.opacity = 0.42 * env * ring;
    this.veilDisc.visible = true;
    this.veilDisc.position.set(x, 0.6, z);
    this.veilDisc.scale.setScalar(radius * (1.12 + 0.12 * k));
    this.veilDisc.material.opacity = veil * env;
    this.bankMat.opacity = 0.95 * env * ring * (1 - 0.5 * Math.max(0, (k - 0.3) / 0.7));
    const size = clamp(radius * 0.5, 2.2, 4.4);
    this.bank.forEach((sp, i) => {
      const a = (i / this.bank.length) * Math.PI * 2 + Math.sin(i * 2.3) * 0.05;
      const r = radius * ((i % 2 ? 0.9 : 1.02) + 0.04 * Math.sin(i * 1.7) + 0.1 * k);
      sp.visible = true;
      sp.position.set(x + Math.sin(a) * r, size * (0.22 + 0.12 * ((i * 3) % 4) / 3) + k * 0.5, z + Math.cos(a) * r);
      sp.scale.setScalar(size * (0.8 + 0.35 * ((i * 7) % 5) / 4) * (0.75 + 0.5 * k));
    });
    this.aura(x, z, radius, 1.4 + radius * 0.14, 0.5 * env, 0xb4d6ff);
    const n = k > 0.55 ? 0 : Math.round(clamp(radius * 4, 16, 60) * clock.dt * 6 * (1 - k));
    for (let i = 0; i < n; i++) {
      const a = this.rng() * Math.PI * 2;
      const r = radius * (0.95 + this.rng() * 0.14);
      const px = x + Math.sin(a) * r;
      const pz = z + Math.cos(a) * r;
      if (this.rng() < 0.2) {
        this.spawn({ x: px, y: 0.4, z: pz, vx: Math.sin(a) * 0.8, vy: 0.7 + this.rng(), vz: Math.cos(a) * 0.8, size: radius * 0.09 + 0.5 + this.rng() * 0.6, opacity: 0.7, life: 0.7 + this.rng() * 0.5, grow: 1.4 });
      } else {
        this.spawn({ x: px, y: 0.8 + this.rng() * 1.4, z: pz, vy: 3 + this.rng() * 4 + radius * 0.15, size: 0.17 + radius * 0.018, stretch: 6 + this.rng() * 6, opacity: 0.6, life: 0.2 + this.rng() * 0.2, grow: 0 });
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
    this.haze = 1;
    this.hazeTone = null;
    this.starCount = 0;
    this.vignette = 0;
    this.shade = 1;
    frost.value = 0;
    frostBase.value = 0.3;
    frostIce.value = 0.85;
    this.hud.begin();
    this.grade = shot.grade || NO_GRADE;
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
    this.fire.intensity = this.fireLevel * flicker * 0.6;
    this.fire2.intensity = this.fire2Level * flicker * 0.6;
    const night = this.night;
    this.scene.background.copy(DAY.bg).lerp(NIGHT.bg, night);
    this.scene.fog.color.copy(this.scene.background);
    if (this.hazeTone) this.scene.fog.color.lerp(TMP_COLOR.set(this.hazeTone[0]), this.hazeTone[1]);
    this.hemi.color.copy(DAY.sky).lerp(NIGHT.sky, night);
    this.hemi.groundColor.copy(DAY.ground).lerp(NIGHT.ground, night);
    this.hemi.intensity = DAY.hemi + (NIGHT.hemi - DAY.hemi) * night;
    this.sun.color.copy(DAY.sun).lerp(NIGHT.sun, night);
    this.sun.intensity = DAY.sunI + (NIGHT.sunI - DAY.sunI) * night;
    this.sun.shadow.intensity = this.shade;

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
    this.scene.fog.near = dist * 1.3 * this.haze;
    this.scene.fog.far = dist * 3.4 * this.haze;
    this.updateSnow(clock.t, dist);

    this.hud.setState(hudState(T));
    this.hud.finish();
    this.draw();
  }

  buildPost() {
    const target = (w, h, samples) => {
      const rt = new THREE.WebGLRenderTarget(w, h, { samples, depthBuffer: samples > 0 });
      rt.texture.colorSpace = THREE.SRGBColorSpace;
      rt.texture.minFilter = rt.texture.magFilter = THREE.LinearFilter;
      rt.texture.generateMipmaps = false;
      return rt;
    };
    this.sceneRT = target(VIEW_W, VIEW_H, 4);
    this.glowRT = [target(VIEW_W / 4, VIEW_H / 4, 0), target(VIEW_W / 4, VIEW_H / 4, 0)];
    const mat = (fragmentShader, uniforms) => new THREE.ShaderMaterial({ vertexShader: POST_VERT, fragmentShader, uniforms, depthTest: false, depthWrite: false });
    this.brightMat = mat(BRIGHT_FRAG, { tScene: { value: null } });
    this.blurMat = mat(BLUR_FRAG, { tScene: { value: null }, uDir: { value: new THREE.Vector2() } });
    this.gradeMat = mat(GRADE_FRAG, {
      tScene: { value: null },
      tGlow: { value: null },
      uGlow: { value: 0.5 },
      uLift: { value: new THREE.Vector3() },
      uGamma: { value: new THREE.Vector3(1, 1, 1) },
      uGain: { value: new THREE.Vector3(1, 1, 1) },
      uSat: { value: 1 },
      uVig: { value: 0 },
    });
    this.postQuad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.brightMat);
    this.postQuad.frustumCulled = false;
    this.postScene = new THREE.Scene();
    this.postScene.add(this.postQuad);
    this.postCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  }

  /** Size the canvas and the off-screen targets; ratio = device pixels per stage pixel. */
  setSize(ratio) {
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(VIEW_W, VIEW_H, false);
    const w = Math.round(VIEW_W * ratio);
    const h = Math.round(VIEW_H * ratio);
    this.sceneRT.setSize(w, h);
    for (const rt of this.glowRT) rt.setSize(Math.round(w / 4), Math.round(h / 4));
  }

  draw() {
    const r = this.renderer;
    const pass = (material, input, output) => {
      material.uniforms.tScene.value = input.texture;
      this.postQuad.material = material;
      r.setRenderTarget(output);
      r.render(this.postScene, this.postCam);
    };
    r.setRenderTarget(this.sceneRT);
    r.render(this.scene, this.camera);
    const [a, b] = this.glowRT;
    pass(this.brightMat, this.sceneRT, a);
    for (let i = 0; i < 2; i++) {
      this.blurMat.uniforms.uDir.value.set((1 + i) / a.width, 0);
      pass(this.blurMat, a, b);
      this.blurMat.uniforms.uDir.value.set(0, (1 + i) / a.height);
      pass(this.blurMat, b, a);
    }
    const g = this.grade;
    const u = this.gradeMat.uniforms;
    u.tGlow.value = a.texture;
    u.uGlow.value = g.glow;
    u.uLift.value.fromArray(g.lift);
    u.uGamma.value.fromArray(g.gamma);
    u.uGain.value.fromArray(g.gain);
    u.uSat.value = g.sat;
    u.uVig.value = this.vignette;
    pass(this.gradeMat, this.sceneRT, null);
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

function snowHoleTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  grad.addColorStop(0, 'rgba(255,255,255,0)');
  grad.addColorStop(0.1, 'rgba(255,255,255,0)');
  grad.addColorStop(0.22, 'rgba(255,255,255,1)');
  grad.addColorStop(0.9, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function veilTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, 'rgba(255,255,255,0.3)');
  grad.addColorStop(0.45, 'rgba(255,255,255,0.7)');
  grad.addColorStop(0.8, 'rgba(255,255,255,1)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 128, 128);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  return t;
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
