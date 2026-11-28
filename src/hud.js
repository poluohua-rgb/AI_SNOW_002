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
  hand: () => SVG.hand,
  spark: () => SVG.spark,
  btnRepair: () => `<i>${SVG.wrench}</i><b>Repair</b>`,
  btnUpgrade: () => `<i>${SVG.up}</i><b>Upgrade</b>`,
  marker: () => '',
};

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
    this.end = {
      root: root.querySelector('#endcard'),
      logo: root.querySelector('#endcard .title'),
      cta: root.querySelector('#endcard .cta'),
      store: root.querySelector('#endcard .store'),
    };
    for (const node of root.querySelectorAll('[data-brand]')) node.innerHTML = BRAND[node.dataset.brand];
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

    const e = s.end;
    this.set(this.end.root, 'display', e ? 'block' : 'none');
    if (e) {
      this.set(this.end.logo, 'transform', `translate(-50%, ${((e.logo - 1) * 220).toFixed(1)}px)`);
      this.set(this.end.logo, 'opacity', e.logo.toFixed(3));
      this.set(this.end.cta, 'opacity', e.cta.toFixed(3));
      this.set(this.end.cta, 'transform', `translate(-50%, 0) scale(${(0.7 + 0.3 * e.cta).toFixed(3)})`);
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
