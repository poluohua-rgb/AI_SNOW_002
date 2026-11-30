import * as THREE from 'three';
import { mulberry32 } from './util.js';

function canvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  return [c, c.getContext('2d')];
}

function texture(c) {
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function softDotTexture(inner = 'rgba(255,255,255,1)', outer = 'rgba(255,255,255,0)', mid = null) {
  const [c, ctx] = canvas(64, 64);
  const grad = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  grad.addColorStop(0, inner);
  if (mid) grad.addColorStop(0.45, mid);
  grad.addColorStop(1, outer);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  return texture(c);
}

/** Teardrop used for every flame tongue; tinted per sprite. */
let flameTex;
export function flameTexture() {
  if (flameTex) return flameTex;
  const [c, ctx] = canvas(64, 96);
  const grad = ctx.createRadialGradient(32, 66, 2, 32, 60, 34);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.55, 'rgba(255,255,255,0.95)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(32, 2);
  ctx.bezierCurveTo(40, 26, 62, 44, 60, 66);
  ctx.bezierCurveTo(58, 86, 44, 94, 32, 94);
  ctx.bezierCurveTo(20, 94, 6, 86, 4, 66);
  ctx.bezierCurveTo(2, 44, 24, 26, 32, 2);
  ctx.fill();
  flameTex = texture(c);
  return flameTex;
}

/** Many-pointed burst used for ignition flashes and muzzle flashes. */
export function starTexture() {
  const [c, ctx] = canvas(128, 128);
  ctx.translate(64, 64);
  const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 64);
  grad.addColorStop(0, 'rgba(255,255,255,1)');
  grad.addColorStop(0.3, 'rgba(255,255,255,0.85)');
  grad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  const points = 9;
  for (let i = 0; i < points * 2; i++) {
    const a = (i / (points * 2)) * Math.PI * 2;
    const r = i % 2 ? 16 : 44 + ((i * 7) % 5) * 5;
    ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  ctx.closePath();
  ctx.fill();
  return texture(c);
}

/** Tileable soft blotches that break up the flat snow field. */
export function snowTexture() {
  const size = 512;
  const [c, ctx] = canvas(size, size);
  const rng = mulberry32(77);
  ctx.fillStyle = '#f4f6fb';
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 260; i++) {
    const x = rng() * size;
    const y = rng() * size;
    const r = 18 + rng() * 70;
    const light = rng() > 0.45;
    const a = 0.05 + rng() * 0.09;
    for (const ox of [-size, 0, size]) {
      for (const oy of [-size, 0, size]) {
        if (x + ox < -r || x + ox > size + r || y + oy < -r || y + oy > size + r) continue;
        const grad = ctx.createRadialGradient(x + ox, y + oy, 0, x + ox, y + oy, r);
        grad.addColorStop(0, light ? `rgba(255,255,255,${a * 2})` : `rgba(196,208,236,${a})`);
        grad.addColorStop(1, light ? 'rgba(255,255,255,0)' : 'rgba(196,208,236,0)');
        ctx.fillStyle = grad;
        ctx.fillRect(x + ox - r, y + oy - r, r * 2, r * 2);
      }
    }
  }
  const tex = texture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

/** Trampled dirt for the camp floors: faintly mottled, darker towards the rim. */
export function dirtTexture() {
  const size = 256;
  const [c, ctx] = canvas(size, size);
  const rng = mulberry32(5);
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.1, size / 2, size / 2, size * 0.5);
  grad.addColorStop(0, '#ffffff');
  grad.addColorStop(0.85, '#f4eeee');
  grad.addColorStop(1, '#e2dce2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 420; i++) {
    const r = 1.5 + rng() * 5;
    ctx.fillStyle = rng() > 0.5 ? `rgba(255,255,255,${0.03 + rng() * 0.05})` : `rgba(120,95,95,${0.025 + rng() * 0.04})`;
    ctx.beginPath();
    ctx.ellipse(rng() * size, rng() * size, r * 1.6, r, rng() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  return texture(c);
}

/** Night sky for the end card: deep blue with wind-drawn banks of pale cloud. */
export function skyTexture() {
  const w = 1024;
  const h = 640;
  const [c, ctx] = canvas(w * 2, h * 2);
  ctx.scale(2, 2);
  const rng = mulberry32(31);
  const grad = ctx.createLinearGradient(0, 0, 0, h);
  grad.addColorStop(0, '#1a2c4e');
  grad.addColorStop(0.4, '#34507c');
  grad.addColorStop(0.75, '#4c6a98');
  grad.addColorStop(1, '#7f9bc2');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, h);
  // blobs are stretched along the wind direction (rising to the right)
  const blob = (x, y, r, color, a, stretch = 2.6) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.3);
    ctx.scale(stretch, 1);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, `rgba(${color},${a})`);
    g.addColorStop(0.6, `rgba(${color},${a * 0.45})`);
    g.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(-r, -r, r * 2, r * 2);
    ctx.restore();
  };
  const bank = (cx, cy, spreadX, spreadY, n, color, a0, a1, r0, r1) => {
    for (let i = 0; i < n; i++) blob(cx + (rng() - 0.5) * spreadX, cy + (rng() - 0.5) * spreadY, r0 + rng() * (r1 - r0), color, a0 + rng() * (a1 - a0));
  };
  // The end card sees roughly x 350..675, y 130..570 of this texture.
  bank(430, 265, 560, 200, 22, '120,150,196', 0.06, 0.13, 50, 110);
  bank(440, 270, 250, 130, 34, '160,186,222', 0.05, 0.14, 16, 44);
  bank(410, 250, 170, 90, 20, '190,210,236', 0.05, 0.12, 9, 24);
  bank(640, 380, 150, 110, 16, '150,176,214', 0.06, 0.15, 18, 50);
  bank(190, 170, 300, 100, 14, '140,166,208', 0.05, 0.14, 16, 46);
  bank(830, 330, 300, 240, 22, '14,26,56', 0.1, 0.22, 36, 90);
  bank(630, 200, 150, 120, 12, '18,30,60', 0.08, 0.18, 30, 70);
  bank(360, 150, 120, 60, 8, '16,28,58', 0.08, 0.16, 26, 60);
  bank(120, 430, 260, 120, 14, '16,30,62', 0.08, 0.2, 30, 80);
  bank(470, 430, 360, 70, 12, '30,48,84', 0.06, 0.13, 26, 70);
  bank(512, 70, 1000, 110, 22, '12,22,50', 0.07, 0.15, 44, 110);
  bank(512, 560, 1000, 80, 26, '140,166,206', 0.06, 0.14, 26, 70);
  bank(400, 240, 260, 150, 30, '178,200,232', 0.1, 0.22, 18, 52);
  bank(560, 330, 200, 120, 18, '170,194,228', 0.08, 0.2, 16, 46);
  for (let i = 0; i < 80; i++) blob(rng() * w, 120 + rng() * 380, 5 + rng() * 12, '196,214,240', 0.04 + rng() * 0.09, 4);
  return texture(c);
}

/**
 * Lambert material that can be dusted with snow: `frost.value` 1 = iced over in patches, 0 = clear.
 * All materials made here share one uniform.
 */
export const frost = { value: 0 };
/** Share of the surface that ices over evenly; the rest of the frost arrives as snow patches. */
export const frostBase = { value: 0.38 };
/** How strongly frosted surfaces also turn to blue ice (camp upgrades); 0 = plain snow dusting. */
export const frostIce = { value: 0 };
export function frostMaterial(smooth = false) {
  const m = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: !smooth });
  m.onBeforeCompile = (shader) => {
    shader.uniforms.uFrost = frost;
    shader.uniforms.uFrostBase = frostBase;
    shader.uniforms.uFrostIce = frostIce;
    shader.vertexShader = shader.vertexShader
      .replace('#include <common>', '#include <common>\nvarying vec3 vFrostPos;\nvarying vec3 vFrostN;')
      .replace(
        '#include <begin_vertex>',
        '#include <begin_vertex>\nvFrostPos = (modelMatrix * vec4(transformed, 1.0)).xyz;\nvFrostN = normalize(mat3(modelMatrix) * objectNormal);',
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
uniform float uFrost;
uniform float uFrostBase;
uniform float uFrostIce;
varying vec3 vFrostPos;
varying vec3 vFrostN;
float fhash(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
float fnoise(vec3 p) {
  vec3 i = floor(p);
  vec3 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(mix(fhash(i), fhash(i + vec3(1, 0, 0)), f.x), mix(fhash(i + vec3(0, 1, 0)), fhash(i + vec3(1, 1, 0)), f.x), f.y),
    mix(mix(fhash(i + vec3(0, 0, 1)), fhash(i + vec3(1, 0, 1)), f.x), mix(fhash(i + vec3(0, 1, 1)), fhash(i + vec3(1, 1, 1)), f.x), f.y),
    f.z);
}`,
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
float fn = fnoise(vFrostPos * 1.3) * 0.62 + fnoise(vFrostPos * 3.4) * 0.38;
float fm = smoothstep(0.43 + 0.1 * uFrostIce, 0.6 + 0.08 * uFrostIce, fn + 0.3 * vFrostN.y * (1.0 - uFrostIce));
float fb = uFrostBase * (1.0 - 0.75 * uFrostIce);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.45, 0.86), uFrost * uFrostIce);
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.95, 0.97, 1.0), vec3(0.86, 0.91, 1.0), uFrostBase * 2.6), uFrost * (fb + (1.0 - fb) * fm));`,
      );
  };
  return m;
}

const FLAME_COLORS = [0xff5a1c, 0xff8a1f, 0xffb52e, 0xffe27a, 0xfff6cf];

/** Billboard fire: layered tongues that flicker, plus a soft additive halo standing in for bloom. */
export class Flame {
  constructor(size = 1, halo = 1) {
    this.group = new THREE.Group();
    this.seed = Math.random() * 10;
    const tex = flameTexture();
    this.tongues = [];
    const layout = [
      [0, 0, 1.0, 0],
      [-0.2, 0.02, 0.72, 0],
      [0.2, 0.0, 0.76, 1],
      [0.02, 0.03, 0.74, 2],
      [-0.08, 0.05, 0.5, 3],
      [0.07, 0.06, 0.34, 4],
    ];
    layout.forEach(([x, y, s, colorIndex], i) => {
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, color: FLAME_COLORS[colorIndex], transparent: true, depthWrite: false }));
      sprite.center.set(0.5, 0.04);
      sprite.position.set(x * 0.55, y, 0.001 * i);
      sprite.renderOrder = 5 + i;
      this.group.add(sprite);
      this.tongues.push({ sprite, x: x * 0.55, s, phase: i * 1.9 });
    });
    this.halo = new THREE.Sprite(
      new THREE.SpriteMaterial({ map: softDotTexture('rgba(255,170,70,0.9)', 'rgba(255,120,40,0)', 'rgba(255,140,50,0.35)'), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.3 * halo }),
    );
    this.halo.position.y = 0.35;
    this.halo.scale.setScalar(2.6);
    this.halo.renderOrder = 4;
    this.haloLevel = 0.3 * halo;
    this.group.add(this.halo);
    this.group.scale.setScalar(size);
  }

  update(t) {
    const tt = t + this.seed;
    for (const { sprite, x, s, phase } of this.tongues) {
      const a = Math.sin(tt * 11 + phase) * 0.5 + Math.sin(tt * 17.3 + phase * 2.1) * 0.3 + Math.sin(tt * 29 + phase) * 0.2;
      sprite.scale.set(0.62 * s * (1 - 0.08 * a), 1.15 * s * (1 + 0.22 * a), 1);
      sprite.position.x = x + Math.sin(tt * 7 + phase) * 0.035;
    }
    this.halo.material.opacity = this.haloLevel * (0.9 + 0.1 * Math.sin(tt * 13));
  }
}
