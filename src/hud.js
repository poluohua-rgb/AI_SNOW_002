import { BRAND } from './config.js';

const SVG = {
  face: `<svg viewBox="0 0 48 52"><path d="M7 22C7 9 14 3 24 3s17 6 17 19v5H7z" fill="#5a3826"/><rect x="11" y="13" width="26" height="26" rx="11" fill="#f0c39b"/><path d="M8 27c0 14 7 23 16 23s16-9 16-23c-2 6-5 8-8 8l-2-3H18l-2 3c-3 0-6-2-8-8z" fill="#5a3826"/><path d="M10 18c2-7 8-9 14-9s12 2 14 9c-4-3-9-4-14-4s-10 1-14 4z" fill="#5a3826"/><circle cx="19" cy="23" r="1.900" fill="#2b2b33"/><circle cx="29" cy="23" r="1.900" fill="#2b2b33"/></svg>`,
  log: `<svg viewBox="0 0 52 44"><g transform="rotate(-18 26 22)"><rect x="7" y="10" width="35" height="24" rx="12" fill="#a8622f" stroke="#6e3b18" stroke-width="2.500"/><ellipse cx="38" cy="22" rx="9" ry="12" fill="#f3cf5a" stroke="#6e3b18" stroke-width="2.500"/><ellipse cx="38" cy="22" rx="4.500" ry="6.500" fill="none" stroke="#d9a533" stroke-width="2"/><path d="M14 17h12M15 26h9" stroke="#6e3b18" stroke-width="2" stroke-linecap="round"/></g></svg>`,
  meat: `<svg viewBox="0 0 52 44"><path d="M9 14c6-8 20-9 30-5 8 3 8 14 2 22-6 8-20 9-28 4-8-5-9-14-4-21z" fill="#e2495a" stroke="#f6e7d8" stroke-width="4"/><path d="M17 18c4-4 12-5 18-3" stroke="#f6a5ae" stroke-width="3" fill="none" stroke-linecap="round"/><circle cx="30" cy="25" r="4.500" fill="#f6e7d8"/><circle cx="30" cy="25" r="2" fill="#e2495a"/></svg>`,
  hand: `<svg viewBox="0 0 120 100"><g transform="rotate(-58 60 50)"><path d="M48 14c0-8 12-8 12 0v26l17 3c8 1 12 7 12 14v6c0 9-7 15-16 15H58c-8 0-14-5-16-12l-6-17c-2-6 6-10 9-4l3 5z" fill="#a8744f" stroke="#7a4f33" stroke-width="2.500" stroke-linejoin="round"/><rect x="44" y="72" width="44" height="24" rx="11" fill="#f6f1e8" stroke="#d8d0c0" stroke-width="2"/></g><path d="M5 30l9 26 6-10 12-1z" fill="rgba(25,211,107,0.15)" stroke="#19d36b" stroke-width="4" stroke-linejoin="round"/></svg>`,
  wait: `<svg viewBox="0 0 170 150"><g fill="#e0202c"><path d="M38 40l8 82 6-80z"/><path d="M62 135l78-22-76 8z"/><text x="70" y="96" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-style="italic" font-size="44" transform="rotate(-42 70 96)">Wait!</text></g></svg>`,
  spark: `<svg viewBox="0 0 60 60"><path d="M30 2l6 20 22 8-22 8-6 20-6-20-22-8 22-8z" fill="#ffb347"/><circle cx="30" cy="30" r="9" fill="#fff3c4"/></svg>`,
  wrench: `<svg viewBox="0 0 32 32"><path d="M21 4a7 7 0 00-7 9L4 23l5 5 10-10a7 7 0 009-7l-5 3-3-3z" fill="#fff"/></svg>`,
  up: `<svg viewBox="0 0 32 32"><path d="M16 4l11 12h-7v11h-8V16H5z" fill="#fff"/></svg>`,
  apple: `<svg viewBox="0 0 24 24"><path d="M16.5 12.6c0-2.6 2.1-3.8 2.2-3.9-1.200-1.800-3.100-2-3.700-2-1.600-.2-3.100.9-3.900.9s-2-.9-3.400-.9c-1.700 0-3.300 1-4.200 2.600-1.800 3.100-.5 7.700 1.300 10.200.9 1.200 1.900 2.600 3.200 2.500 1.300-.1 1.800-.8 3.300-.8s2 .8 3.400.8 2.300-1.200 3.100-2.500c1-1.400 1.400-2.800 1.400-2.900-.1 0-2.700-1-2.700-4zM14 4.900c.7-.9 1.200-2.100 1.100-3.300-1 0-2.300.7-3 1.600-.7.8-1.300 2-1.100 3.200 1.100.1 2.300-.6 3-1.500z" fill="#fff"/></svg>`,
  play: `<svg viewBox="0 0 24 24"><path d="M4 2l11 10L4 22z" fill="#34a853"/><path d="M4 2l11 10 4-3z" fill="#4285f4"/><path d="M4 22l11-10 4 3z" fill="#ea4335"/><path d="M15 12l4-3 3 3-3 3z" fill="#fbbc04"/></svg>`,
};

const TEMPLATES = {
  log: () => SVG.log,
  meat: () => SVG.meat,
  logGlow: () => SVG.log,
  meatGlow: () => SVG.meat,
  plus: () => `<i>${SVG.log}</i><b></b>`,
  minus: () => `<b></b>`,
  bar: () => `<i></i>`,
  emoji: () => '',
  wait: () => SVG.wait,
  say: () => '<b></b>',
  bubble: () => `<i>${SVG.log}</i><u>${SVG.up}</u><s>!</s>`,
  bubbleOk: () => `<i>${SVG.log}</i><s>\u2714</s>`,
  hand: () => SVG.hand,
  spark: () => SVG.spark,
  btnRepair: () => `<i>${SVG.wrench}</i><b>Repair</b>`,
  btnUpgrade: () => `<i>${SVG.up}</i><b>Upgrade</b>`,
  marker: () => '',
};

const FONT = "'Russo One', 'Arial Black', Arial, sans-serif";
// Letter boxes of the end-card logo in stage pixels: [char, left, right, top, bottom].
const LOGO_TOP = [
  ['W', 175, 258, 58, 128],
  ['H', 262, 301, 56, 104],
  ['I', 305, 321, 56, 104],
  ['T', 325, 362, 56, 104],
  ['E', 365, 399, 56, 104],
  ['O', 401, 446, 56, 104],
  ['U', 449, 490, 56, 104],
  ['T', 492, 548, 58, 125],
];
const LOGO_BOTTOM = [
  ['S', 260, 287],
  ['U', 293, 323],
  ['R', 329, 359],
  ['V', 365, 391],
  ['I', 398, 411],
  ['V', 416, 443],
  ['A', 446, 480],
  ['L', 487, 511],
].map(([ch, x0, x1]) => [ch, x0, x1, 112, 151]);
const ICICLES = [
  [188, 127, 13], [214, 128, 9], [243, 127, 15], [270, 103, 10], [294, 103, 14], [313, 103, 8], [336, 103, 12], [372, 103, 9], [392, 103, 13],
  [412, 103, 8], [437, 103, 11], [457, 103, 13], [483, 103, 9], [505, 124, 12], [522, 124, 16], [540, 124, 10],
  [272, 150, 8], [308, 150, 11], [344, 150, 7], [380, 150, 10], [430, 150, 9], [463, 150, 12], [499, 150, 8],
];

let measureCtx;
/** <text> attributes that make a glyph's ink (plus its stroke) fill the given box exactly. */
function fit(text, x0, x1, top, bottom, stroke) {
  if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
  measureCtx.font = `100px ${FONT}`;
  const m = measureCtx.measureText(text);
  const size = ((bottom - top - stroke) * 100) / (m.actualBoundingBoxAscent || 70);
  const left = (-m.actualBoundingBoxLeft * size) / 100;
  const right = (m.actualBoundingBoxRight * size) / 100;
  const sx = (x1 - x0 - stroke) / (right - left);
  return `font-size="${size.toFixed(2)}" transform="translate(${(x0 + stroke / 2 - left * sx).toFixed(2)} ${(bottom - stroke / 2).toFixed(2)}) scale(${sx.toFixed(4)} 1)"`;
}

/** The two-line logo as SVG in stage coordinates. `flat` drops bevel, shadow and icicles (corner watermark). */
function logoSVG(flat) {
  const glyph = ([ch, x0, x1, top, bottom], face, edge, stroke, depth) => {
    const at = fit(ch, x0, x1, top, bottom, stroke);
    const text = (color, dy) => `<text ${at} fill="${color}" stroke="${color}" stroke-width="${stroke}" stroke-linejoin="round"${dy ? ` style="translate:0 ${dy}px"` : ''}>${ch}</text>`;
    return (flat ? '' : text(edge, depth)) + text(face, 0);
  };
  const flake = () => {
    let petals = '';
    for (let i = 0; i < 6; i++) petals += `<path d="M0-2.5L4.6-9.5 0-16.500-4.600-9.500z" transform="rotate(${i * 60})"/>`;
    return `<g transform="translate(423.5 80)" fill="#22345e">${petals}</g>`;
  };
  const snowO = () =>
    (flat ? '' : '<rect x="401" y="59.500" width="45" height="48" rx="13" fill="#b9d2f4"/>') + '<rect x="401" y="56" width="45" height="48" rx="13" fill="#fff"/>' + flake();
  const thermo = () =>
    `${flat ? '' : '<path d="M400 113a4.500 4.500 0 019 0v27a8 8 0 11-9 0z" fill="#d9960f" style="translate:0 3px"/>'}<path d="M400 113a4.500 4.500 0 019 0v27a8 8 0 11-9 0z" fill="#fbd034"/><path d="M405.500 118h3M405.500 124h3M405.500 130h3" stroke="#c98a0a" stroke-width="1.600"/><circle cx="404.500" cy="146" r="4" fill="#fff6c8"/><rect x="403.300" y="120" width="2.400" height="24" rx="1.200" fill="#fff6c8"/>`;
  const top = LOGO_TOP.map((l, i) => `<g class="lt" data-i="${i}">${l[0] === 'O' ? snowO() : glyph(l, '#ffffff', '#b9d2f4', 5, 3.5)}</g>`).join('');
  const bottom = LOGO_BOTTOM.map((l, i) => `<g class="lb" data-i="${i}">${i === 4 ? thermo() : glyph(l, '#fbd034', '#d9960f', 4, 3)}</g>`).join('');
  const ice = flat ? '' : `<g class="ice" fill="#f2f8ff">${ICICLES.map(([x, y, len]) => `<path d="M${x - 3.2} ${y - 3}h6.400l-2.300 ${len + 3}h-1.800z"/>`).join('')}</g>`;
  return `<svg viewBox="160 40 400 130" width="400" height="130" font-family="${FONT}">${ice}${top}${bottom}</svg>`;
}

function ctaSVG(text) {
  const at = fit(text, 155, 564, 762, 799, 5);
  const layer = (attrs, dy = 0) => `<text ${at} ${attrs} stroke-linejoin="round"${dy ? ` style="translate:0 ${dy}px"` : ''}>${text}</text>`;
  return `<svg viewBox="130 740 460 80" width="460" height="80" font-family="${FONT}" style="word-spacing:6px"><defs><linearGradient id="ctaFill" gradientUnits="userSpaceOnUse" x1="0" y1="-38" x2="0" y2="0"><stop offset="0.15" stop-color="#fff"/><stop offset="1" stop-color="#b9dcff"/></linearGradient></defs>${layer('fill="#3d5d98" stroke="#3d5d98" stroke-width="5"', 3)}${layer('fill="#7ea4dc" stroke="#7ea4dc" stroke-width="4.5"')}${layer('fill="url(#ctaFill)"')}</svg>`;
}

/**
 * Screen overlay. Fixed widgets (counters, thermometer, watermark, end card) are driven by setState();
 * everything else is drawn immediate-mode each frame through sprite(), backed by element pools.
 */
export class Hud {
  constructor(root) {
    this.root = root;
    this.layer = root.querySelector('#fx');
    this.pools = {};
    this.pills = {};
    for (const key of ['pop', 'wood', 'meat']) {
      const pill = root.querySelector(`#pill-${key}`);
      pill.querySelector('.icon').innerHTML = key === 'pop' ? SVG.face : SVG[key === 'wood' ? 'log' : 'meat'];
      this.pills[key] = { pill, num: pill.querySelector('.num') };
    }
    this.thermo = root.querySelector('.thermo');
    this.fill = root.querySelector('.thermo .fill');
    this.marker = root.querySelector('.thermo .flake');
    this.tempLabel = root.querySelector('.thermo .bulb b');
    this.logo = root.querySelector('#logo');
    this.fade = root.querySelector('#fade');
    this.white = root.querySelector('#white');
    this.end = {
      root: root.querySelector('#endcard'),
      logo: root.querySelector('#endcard .title'),
      cta: root.querySelector('#endcard .cta'),
      store: root.querySelector('#endcard .store'),
    };
    for (const node of root.querySelectorAll('[data-brand]')) node.innerHTML = BRAND[node.dataset.brand];
    // the lettering below spells BRAND.line1 / BRAND.line2 with hand-placed glyph boxes
    this.logo.innerHTML = logoSVG(true);
    this.end.logo.innerHTML = logoSVG(false);
    this.end.cta.innerHTML = ctaSVG(BRAND.cta);
    this.end.top = [...this.end.logo.querySelectorAll('.lt')];
    this.end.bottom = [...this.end.logo.querySelectorAll('.lb')];
    this.end.ice = this.end.logo.querySelector('.ice');
    root.querySelector('.badge.apple i').innerHTML = SVG.apple;
    root.querySelector('.badge.play i').innerHTML = SVG.play;
    this.cache = {};
  }

  set(node, prop, value) {
    if (node.style[prop] !== value) node.style[prop] = value;
  }

  setState(s) {
    const left = s.layout === 'left';
    this.root.classList.toggle('left', left);
    const order = ['pop', 'wood', 'meat'];
    const shown = { pop: s.hud !== false, wood: s.hud !== false && s.showWood, meat: s.hud !== false && s.showMeat };
    order.forEach((key) => {
      const p = this.pills[key];
      this.set(p.pill, 'display', shown[key] ? 'flex' : 'none');
      const text = String(Math.round(s[key]));
      if (p.num.textContent !== text) p.num.textContent = text;
    });
    this.set(this.thermo, 'display', s.hud !== false ? 'block' : 'none');
    // marker height above the bulb centre, measured from the reference per layout
    const above = left ? 135 + (s.temp + 45) * 3.49 : 162 + (s.temp + 60) * 2.75;
    this.set(this.fill, 'height', `${above.toFixed(1)}px`);
    this.set(this.marker, 'bottom', `${(above - 12).toFixed(1)}px`);
    const label = String(Math.round(s.temp));
    if (this.tempLabel.textContent !== label) this.tempLabel.textContent = label;
    if (this.logo.dataset.pos !== s.logo) this.logo.dataset.pos = s.logo;
    this.set(this.fade, 'opacity', (s.fade || 0).toFixed(3));
    this.set(this.white, 'opacity', (s.white || 0).toFixed(3));

    const e = s.end;
    this.set(this.end.root, 'display', e ? 'block' : 'none');
    if (e) {
      // top line drops in letter by letter, bottom line streaks in from the left
      const back = (k) => 1 + 2.2 * Math.pow(k - 1, 3) + 1.2 * Math.pow(k - 1, 2);
      this.end.top.forEach((node, i) => {
        const k = Math.max(0, Math.min(1, (e.t - 0.1 - i * 0.03) / 0.26));
        this.set(node, 'opacity', Math.min(1, k * 4).toFixed(3));
        this.set(node, 'translate', `0 ${((back(k) - 1) * 170).toFixed(1)}px`);
      });
      this.end.bottom.forEach((node, i) => {
        const k = Math.max(0, Math.min(1, (e.t - 0.36 - (7 - i) * 0.03) / 0.24));
        const ease = 1 - (1 - k) * (1 - k);
        this.set(node, 'opacity', Math.min(1, k * 4).toFixed(3));
        this.set(node, 'translate', `${((ease - 1) * 300).toFixed(1)}px 0`);
        this.set(node, 'filter', k > 0 && k < 1 ? `blur(${((1 - k) * 5).toFixed(1)}px)` : 'none');
      });
      this.set(this.end.ice, 'scale', `1 ${(1 - 0.8 * (s.thaw || 0)).toFixed(3)}`);
      this.set(this.end.ice, 'opacity', (Math.max(0, Math.min(1, (e.t - 0.4) / 0.2)) * (1 - 0.5 * (s.thaw || 0))).toFixed(3));
      this.set(this.end.cta, 'opacity', Math.min(1, e.cta * 2).toFixed(3));
      this.set(this.end.cta, 'transform', `scale(${(0.6 + 0.4 * e.cta).toFixed(3)})`);
      this.set(this.end.store, 'opacity', e.store.toFixed(3));
    }
  }

  begin() {
    for (const key in this.pools) this.pools[key].used = 0;
  }

  /** Draw one pooled overlay element centred at (x, y) in stage pixels. */
  sprite(kind, x, y, o = {}) {
    let pool = this.pools[kind];
    if (!pool) pool = this.pools[kind] = { items: [], used: 0 };
    let node = pool.items[pool.used];
    if (!node) {
      node = document.createElement('div');
      node.className = `sp ${kind}`;
      node.innerHTML = TEMPLATES[kind]();
      this.layer.appendChild(node);
      pool.items.push(node);
    }
    pool.used++;
    const ax = o.ax != null ? o.ax : 50;
    const ay = o.ay != null ? o.ay : 50;
    node.style.display = 'block';
    node.style.opacity = o.opacity != null ? o.opacity.toFixed(3) : '1';
    node.style.transformOrigin = `${ax}% ${ay}%`;
    node.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(${-ax}%, ${-ay}%) rotate(${(o.rot || 0).toFixed(1)}deg) scale(${(o.scale != null ? o.scale : 1).toFixed(3)})`;
    if (o.text != null) {
      const target = node.querySelector('b') || node;
      if (target.textContent !== o.text) target.textContent = o.text;
    }
    if (kind === 'bar') {
      node.firstChild.style.width = `${Math.max(0, Math.min(1, o.frac)) * 100}%`;
      node.firstChild.style.background = o.color || '#7be33a';
    }
    if (kind === 'marker') node.style.background = o.color || '#28d86c';
  }

  finish() {
    for (const key in this.pools) {
      const pool = this.pools[key];
      for (let i = pool.used; i < pool.items.length; i++) {
        if (pool.items[i].style.display !== 'none') pool.items[i].style.display = 'none';
      }
    }
  }
}
