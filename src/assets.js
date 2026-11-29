import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
// Third-party assets are compiled into the bundle (binary / data-URL loaders), so the page still runs from file://.
import settlerGlb from '../assets/models/settler.glb';
import settlerPalette from '../assets/models/settler_palette.png';

export const assets = { settler: null, palette: null };

const ARM = /upperarm|lowerarm|wrist|hand/;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

/** Parse the embedded models once; everything built afterwards clones from here. */
export async function loadAssets() {
  const bytes = settlerGlb;
  const buffer = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const [gltf, palette] = await Promise.all([new GLTFLoader().parseAsync(buffer, ''), loadImage(settlerPalette)]);
  const clips = {};
  for (const clip of gltf.animations) clips[clip.name] = clip;
  // split clips so a run cycle can carry another clip's arms (fleeing with hands in the air)
  const run = clips.Running_A;
  clips.RunLegs = new THREE.AnimationClip('RunLegs', run.duration, run.tracks.filter((t) => !ARM.test(t.name)));
  clips.CheerArms = new THREE.AnimationClip('CheerArms', clips.Cheer.duration, clips.Cheer.tracks.filter((t) => ARM.test(t.name)));
  const box = new THREE.Box3();
  gltf.scene.updateMatrixWorld(true);
  gltf.scene.traverse((o) => {
    if (o.isMesh && /Body|Head|Leg/.test(o.name)) box.expandByObject(o);
  });
  assets.settler = { scene: gltf.scene, clips, height: box.max.y - box.min.y };
  assets.palette = palette;
}

const paletteCache = {};
/**
 * The character uses one gradient-swatch atlas. Its green cloth swatches are remapped to the team's
 * coat colour (dark to light), and the leather swatches optionally to a second colour.
 */
export function teamTexture(key, coatDark, coatLight, leather = null) {
  if (paletteCache[key]) return paletteCache[key];
  const img = assets.palette;
  const c = document.createElement('canvas');
  c.width = img.width;
  c.height = img.height;
  const ctx = c.getContext('2d');
  ctx.drawImage(img, 0, 0);
  const data = ctx.getImageData(0, 0, c.width, c.height);
  const d = data.data;
  const lo = new THREE.Color(coatDark);
  const hi = new THREE.Color(coatLight);
  const lt = leather ? new THREE.Color(leather) : null;
  // canvas pixels are sRGB; work on them directly
  const lo8 = [lo.r, lo.g, lo.b].map((v) => Math.pow(v, 1 / 2.2) * 255);
  const hi8 = [hi.r, hi.g, hi.b].map((v) => Math.pow(v, 1 / 2.2) * 255);
  const lt8 = lt ? [lt.r, lt.g, lt.b].map((v) => Math.pow(v, 1 / 2.2) * 255) : null;
  for (let i = 0; i < d.length; i += 4) {
    const r = d[i];
    const g = d[i + 1];
    const b = d[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const sat = max ? (max - min) / max : 0;
    if (g === max && sat > 0.3 && b < g * 0.95 && r < g * 0.75) {
      const k = Math.min(1, Math.max(0, (max - 40) / 150));
      for (let j = 0; j < 3; j++) d[i + j] = lo8[j] + (hi8[j] - lo8[j]) * k;
    } else if (lt8 && r === max && sat > 0.25 && sat < 0.62 && max < 215 && g > b) {
      const k = max / 200;
      for (let j = 0; j < 3; j++) d[i + j] = Math.min(255, lt8[j] * k);
    }
  }
  ctx.putImageData(data, 0, 0);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.flipY = false;
  paletteCache[key] = tex;
  return tex;
}
