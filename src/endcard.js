import * as THREE from 'three';
import { part, merged, mesh, flatMat, smoothMat, plainSmooth, plainFlat, box, cyl, cone, ball, torus, lathe } from './world.js';
import { skyTexture, softDotTexture } from './fx.js';

const D1 = 0x67636c;
const D2 = 0x7a757c;
const D3 = 0x55515b;
const CR = 0xdcc8a0;
const CR2 = 0xc6ae86;
const CR3 = 0xeadab6;
const SNOW = 0xf4f8ff;

/** Stone watchtower with flying buttresses and a brazier cage on top (about 13.3 units tall). */
export function makeTower() {
  const stone = [];
  const snow = [];
  const glow = [];
  const cap = (w, d, x, y, z, turn = 0) => snow.push(part(box(w, 0.2, d), SNOW, [x, y, z], [0, turn, 0]));
  const icicle = (x, y, z, len = 0.5) => snow.push(part(cone(0.075, len, 5), 0xe6f1ff, [x, y - len / 2, z], [Math.PI, 0, 0]));
  /** Stack of slightly twisted dark blocks, as on every pier top. */
  const stack = (x, y, z, w, heights, tones = [D2, D1, D3]) => {
    let top = y;
    heights.forEach((h, i) => {
      const ww = w * (1 - i * 0.07);
      stone.push(part(box(ww, h, ww), tones[i % tones.length], [x + (i % 2 ? 0.05 : -0.03), top + h / 2, z + (i % 2 ? -0.04 : 0.03)], [0, (i % 2 ? -1 : 1) * 0.16, 0]));
      top += h;
    });
    cap(w * 0.86, w * 0.86, x, top + 0.06, z, 0.2);
    return top;
  };

  // stepped plinth with loose corner blocks
  stone.push(part(box(6.6, 0.55, 6.6), D3, [0, 0.28, 0]), part(box(5.5, 0.6, 5.5), D2, [0, 0.85, 0]), part(box(4.5, 0.6, 4.5), D1, [0, 1.42, 0]));
  cap(6.6, 0.55, 0, 0.6, 3.0);
  cap(0.55, 6.6, -3.0, 0.6, 0);
  cap(0.55, 6.6, 3.0, 0.6, 0);
  cap(5.5, 0.45, 0, 1.2, 2.5);
  const P = 1.38; // corner pillar offset
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const x = sx * P;
      const z = sz * P;
      stone.push(part(box(1.0, 0.85, 1.0), sx * sz > 0 ? D2 : D1, [x, 2.12, z]));
      stone.push(part(box(0.76, 5.3, 0.76), CR, [x, 4.9, z]));
      stone.push(part(box(0.88, 0.32, 0.88), CR2, [x, 3.7, z]));
      stone.push(part(box(0.88, 0.5, 0.88), CR3, [x, 6.9, z]));
      // loose dark blocks on the plinth corners
      stone.push(part(box(1.0, 0.95, 1.0), sx * sz > 0 ? D1 : D3, [sx * 2.5, 1.55 + (sx + sz) * 0.1, sz * 2.5], [0, 0.3 * sx, 0]));
      cap(1.0, 1.0, sx * 2.5, 2.1 + (sx + sz) * 0.1, sz * 2.5, 0.3 * sx);
      // tall slate caps standing over the lintel
      stack(x * 1.04, 7.55, z * 1.04, 0.92, sx * sz > 0 ? [0.9, 0.8, 0.55] : [0.75, 0.7, 0.4], sx > 0 ? [D1, D3, D2] : [D2, D1, D3]);
      icicle(x + sx * 0.32, 7.5, z + sz * 0.32, 0.65);
    }
  }
  for (const [dx, dz] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    const yaw = dx ? Math.PI / 2 : 0;
    // lintel with a pointed valance hanging into the arch
    stone.push(part(box(2.1, 0.75, 0.6), CR2, [dx * P, 7.2, dz * P], [0, yaw, 0]));
    stone.push(part(box(2.0, 0.5, 0.5), D1, [dx * P, 1.95, dz * P], [0, yaw, 0]));
    for (const o of [-0.62, 0, 0.62]) {
      const px = dx * (P + 0.02) + (dx ? 0 : o);
      const pz = dz * (P + 0.02) + (dx ? o : 0);
      stone.push(part(cone(0.36, o ? 0.75 : 1.0, 4), CR3, [px, o ? 6.5 : 6.4, pz], [Math.PI, Math.PI / 4, 0]));
      icicle(px + 0.12, 6.1, pz, 0.5);
    }
    // upper stage gable between the caps
    stone.push(part(box(1.5, 1.0, 0.32), CR, [dx * 1.2, 8.1, dz * 1.2], [0, yaw, 0]));
    stone.push(part(cone(0.95, 0.7, 4), CR3, [dx * 1.2, 8.95, dz * 1.2], [0, Math.PI / 4 + yaw, 0], [1, 1, 0.34]));
    glow.push(part(box(0.5, 0.75, 0.06), 0xffffff, [dx * 1.38, 8.15, dz * 1.38], [0, yaw, 0]));
    icicle(dx * 1.6 + (dx ? 0 : 0.5), 7.55, dz * 1.6 + (dx ? 0.5 : 0), 0.7);
    icicle(dx * 1.6 - (dx ? 0 : 0.45), 7.55, dz * 1.6 - (dx ? 0.45 : 0), 0.5);
  }
  stone.push(part(box(2.3, 1.7, 2.3), CR2, [0, 8.4, 0]));
  // neck of stacked slate drums
  stone.push(part(cyl(1.25, 1.45, 0.45, 8), D3, [0, 9.45, 0]));
  cap(2.2, 0.5, 0, 9.74, 0.95);
  stone.push(part(cyl(0.7, 0.85, 0.6, 8), D1, [0, 9.95, 0]));
  stone.push(part(cyl(1.0, 0.72, 0.35, 8), D3, [0, 10.4, 0]));
  stone.push(part(cyl(0.62, 0.72, 0.45, 8), D2, [0, 10.78, 0]));
  // brazier cage
  const IRON = 0x3d404e;
  stone.push(part(cyl(1.2, 0.7, 0.5, 8), IRON, [0, 11.2, 0]));
  stone.push(part(torus(1.16, 0.1, 12, 5), 0x4d5061, [0, 11.48, 0], [Math.PI / 2, 0, 0]));
  stone.push(part(torus(1.1, 0.09, 12, 5), 0x4d5061, [0, 12.6, 0], [Math.PI / 2, 0, 0]));
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
    const x = Math.sin(a);
    const z = Math.cos(a);
    stone.push(part(box(0.2, 1.2, 0.2), IRON, [x * 1.12, 12.05, z * 1.12], [0, a, 0]));
    stone.push(part(cone(0.16, 0.6, 4), 0x4d5061, [x * 1.12, 12.95, z * 1.12], [0, a, 0]));
    if (i % 2 === 0) icicle(x * 1.25, 11.4, z * 1.25, 0.45);
  }
  cap(1.6, 1.6, 0, 12.72, 0, 0.4);

  // outlying piers tied to the shaft by flying buttresses
  for (const [dx, dz, reach, h] of [
    [1, 0.12, 3.9, 3.9],
    [-1, 0.08, 3.4, 4.3],
    [0, -1, 3.6, 4.0],
  ]) {
    const px = dx * reach;
    const pz = dz * reach;
    const yaw = Math.atan2(dx, dz);
    stone.push(part(box(1.15, 0.7, 1.15), D1, [px, 0.35, pz], [0, 0.1, 0]));
    stone.push(part(box(0.8, h - 0.7, 0.8), CR, [px, 0.7 + (h - 0.7) / 2, pz]));
    stone.push(part(box(0.92, 0.3, 0.92), CR2, [px, 2.2, pz]));
    const top = stack(px, h, pz, 0.98, [0.62, 0.55, 0.45]);
    // arch: rises from the pier and leans into the shaft
    const from = [reach - 0.1, h - 0.3];
    const to = [P + 0.35, top + 0.55];
    const ctrl = [reach - 0.5, top + 0.75];
    const n = 5;
    let prev = from;
    for (let i = 1; i <= n; i++) {
      const k = i / n;
      const r = (1 - k) * (1 - k) * from[0] + 2 * (1 - k) * k * ctrl[0] + k * k * to[0];
      const y = (1 - k) * (1 - k) * from[1] + 2 * (1 - k) * k * ctrl[1] + k * k * to[1];
      const len = Math.hypot(r - prev[0], y - prev[1]) + 0.12;
      const mid = (r + prev[0]) / 2;
      const tilt = Math.atan2(y - prev[1], prev[0] - r);
      const m = new THREE.Matrix4().makeRotationY(yaw).multiply(new THREE.Matrix4().makeTranslation(0, (y + prev[1]) / 2, mid)).multiply(new THREE.Matrix4().makeRotationX(tilt));
      const g = part(box(0.5, 0.42, len), i % 2 ? CR : CR2);
      g.applyMatrix4(m);
      stone.push(g);
      prev = [r, y];
    }
    icicle(dx * (reach - 0.9), top + 0.3, dz * (reach - 0.9), 0.55);
    icicle(dx * (reach - 1.5), top + 0.6, dz * (reach - 1.5), 0.4);
  }

  const group = new THREE.Group();
  group.add(mesh(stone, flatMat));
  const snowMesh = mesh(snow, plainFlat);
  group.add(snowMesh);
  // glowing heart of the shaft, with dark mullions so it reads as tall slits
  const coreMat = new THREE.MeshBasicMaterial({ color: 0x2a2630 });
  const core = new THREE.Mesh(merged([part(box(1.5, 5.4, 1.5), 0xffffff, [0, 4.4, 0]), part(cyl(0.7, 0.7, 1.1, 8), 0xffffff, [0, 12.05, 0]), ...glow]), coreMat);
  group.add(core);
  const bars = [];
  for (const [dx, dz] of [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ]) {
    for (const o of [-0.42, 0.42]) bars.push(part(box(0.16, 5.4, 0.16), 0x5a4a44, [dx * 0.8 + (dx ? 0 : o), 4.4, dz * 0.8 + (dx ? o : 0)]));
    bars.push(part(box(dx ? 0.16 : 1.5, 0.2, dx ? 1.5 : 0.16), 0x5a4a44, [dx * 0.8, 3.4, dz * 0.8]));
  }
  group.add(mesh(bars, plainFlat));
  const haloTex = softDotTexture('rgba(255,190,90,1)', 'rgba(255,120,40,0)', 'rgba(255,150,60,0.45)');
  const halos = [
    [0, 4.0, 1.2, 6.5],
    [0, 12.3, 0, 4.2],
  ].map(([x, y, z, s]) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: haloTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
    sprite.position.set(x, y, z);
    sprite.scale.setScalar(s);
    sprite.userData.size = s;
    group.add(sprite);
    return sprite;
  });
  return { group, snow: snowMesh, coreMat, halos };
}

const COAT = 0xb08c5e;
const COAT_DARK = 0x8f7049;
const FUR = 0xf4f1ea;
const LEATHER = 0x6b4a32;
const MITT = 0x3a2a22;

/** The hunter on the end card, modelled facing +z; joints are exposed for posing. */
export function makeHunter() {
  const fluff = (n, radius, y, r, color = FUR, squash = 0.85) => {
    const out = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      out.push(part(ball(r * (0.9 + (i % 3) * 0.1), 7, 5), color, [Math.sin(a) * radius, y + ((i * 7) % 3) * 0.02, Math.cos(a) * radius], [0, a, 0], [1.1, squash, 1]));
    }
    return out;
  };
  const group = new THREE.Group();
  const body = new THREE.Group();
  group.add(body);
  const torso = [
    part(lathe([[0.001, 2.98], [0.32, 2.98], [0.66, 2.82], [0.82, 2.45], [0.8, 2.0], [0.76, 1.72], [0.86, 1.3], [1.0, 0.95], [0.9, 0.88], [0.001, 0.88]], 16), COAT),
    ...fluff(18, 0.98, 0.98, 0.2),
    ...fluff(12, 0.47, 2.95, 0.2),
    part(torus(0.785, 0.075, 16, 6), LEATHER, [0, 1.72, 0], [Math.PI / 2, 0, 0]),
    part(box(0.26, 0.24, 0.08), 0x8a8f9a, [0, 1.72, 0.8]),
    part(box(0.13, 1.42, 0.07), 0x7a5a3c, [0.3, 2.3, -0.7], [0.14, 0, 0.42]),
    part(box(0.13, 1.42, 0.07), 0x7a5a3c, [-0.3, 2.3, -0.7], [0.14, 0, -0.42]),
    part(box(0.17, 1.2, 0.07), LEATHER, [0.3, 2.3, 0.72], [-0.14, 0, -0.42]),
    part(box(0.17, 1.2, 0.07), LEATHER, [-0.3, 2.3, 0.72], [-0.14, 0, 0.42]),
    part(box(0.62, 0.5, 0.1), COAT_DARK, [0.3, 1.25, -0.9], [0.22, 0, 0]),
    part(cyl(0.17, 0.14, 1.15, 8), LEATHER, [-0.42, 2.25, -0.86], [0.1, 0, 0.5]),
    part(cyl(0.02, 0.02, 0.5, 4), 0xd8c8a8, [-0.74, 2.9, -0.9], [0.1, 0, 0.5]),
    part(cyl(0.02, 0.02, 0.5, 4), 0xd8c8a8, [-0.66, 2.96, -0.86], [0.1, 0, 0.42]),
  ];
  body.add(mesh(torso, plainSmooth));
  const legs = [];
  for (const x of [-0.36, 0.36]) {
    legs.push(part(cyl(0.3, 0.27, 0.95, 8), 0x5a4636, [x, 0.5, 0]));
    legs.push(part(box(0.52, 0.32, 0.78), MITT, [x, 0.16, 0.1]));
    legs.push(...fluff(8, 0.3, 0.36, 0.1).map((g) => g.translate(x, 0, 0)));
  }
  group.add(mesh(legs, plainSmooth));

  const head = new THREE.Group();
  head.position.set(0, 3.3, 0.02);
  head.add(
    mesh(
      [
        part(ball(0.56, 14, 10), COAT, [0, 0, -0.04]),
        part(ball(0.4, 10, 8), 0xf1c9a5, [0, -0.02, 0.2]),
        ...fluff(14, 0.5, 0, 0.19).map((g) => g.rotateX(Math.PI / 2).translate(0, 0, 0.2)),
      ],
      plainSmooth,
    ),
  );
  body.add(head);

  const makeArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.8, 2.72, 0);
    shoulder.add(mesh([part(ball(0.3, 10, 8), COAT, [0, 0, 0]), part(cyl(0.27, 0.24, 0.85, 8), COAT, [0, -0.43, 0])], plainSmooth));
    const elbow = new THREE.Group();
    elbow.position.set(0, -0.85, 0);
    elbow.add(
      mesh(
        [
          part(ball(0.25, 8, 6), COAT, [0, 0, 0]),
          part(cyl(0.24, 0.22, 0.7, 8), COAT, [0, -0.35, 0]),
          ...fluff(9, 0.2, -0.72, 0.13),
          part(ball(0.25, 9, 7), MITT, [0, -0.93, 0]),
        ],
        plainSmooth,
      ),
    );
    shoulder.add(elbow);
    body.add(shoulder);
    return { shoulder, elbow };
  };
  const armL = makeArm(-1);
  const armR = makeArm(1);

  // recurve bow: grip at the origin, limbs along y, belly towards +z
  const R = 1.35;
  const arc = 1.9;
  const limb = torus(R, 0.055, 22, 5, arc).rotateZ(-arc / 2).translate(-R, 0, 0).rotateY(-Math.PI / 2);
  const tipY = R * Math.sin(arc / 2);
  const tipZ = R * Math.cos(arc / 2) - R;
  const bow = mesh(
    [
      part(limb, 0x2a2026),
      part(cyl(0.075, 0.075, 0.4, 6), 0x8a2a2a, [0, 0, 0]),
      part(cyl(0.065, 0.065, 0.16, 6), 0x8a2a2a, [0, tipY * 0.82, tipZ * 0.62]),
      part(cyl(0.065, 0.065, 0.16, 6), 0x8a2a2a, [0, -tipY * 0.82, tipZ * 0.62]),
      part(cyl(0.012, 0.012, tipY * 2, 4), 0xe8e0d0, [0, 0, tipZ]),
    ],
    plainSmooth,
  );
  bow.position.set(0, -0.95, 0);
  armR.elbow.add(bow);
  return { group, body, head, armL, armR, bow };
}

/** Backdrop for the end card: cloud sky, distant peaks. */
export function makeBackdrop() {
  const group = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.PlaneGeometry(430, 250), new THREE.MeshBasicMaterial({ map: skyTexture(), color: new THREE.Color(0.98, 0.98, 0.99), fog: false, depthWrite: false }));
  sky.position.set(0, 62, -230);
  sky.renderOrder = -10;
  group.add(sky);
  const peaks = [];
  const spots = [
    [-70, -120, 30, 15],
    [-34, -135, 36, 17],
    [34, -110, 26, 15],
    [62, -100, 28, 17],
    [92, -120, 38, 22],
    [-105, -115, 32, 18],
    [8, -150, 44, 15],
  ];
  spots.forEach(([x, z, r, h], i) => {
    peaks.push(part(cone(r, h, 6), i % 2 ? 0xc9d6ee : 0xb4c4e2, [x, h / 2 - 1, z], [0, i * 1.3, 0]));
    peaks.push(part(cone(r * 0.55, h * 0.5, 6), 0xf2f6ff, [x, h * 0.75 - 0.6, z], [0, i * 1.3, 0]));
  });
  const m = new THREE.Mesh(merged(peaks), new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, fog: false }));
  group.add(m);
  return group;
}
