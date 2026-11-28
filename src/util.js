export const clock = { t: 0, dt: 0 };

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, k) => a + (b - a) * k;
export const easeInOut = (t) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const easeIn = (t) => t * t;
export const easeOutBack = (t) => {
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};

export function angleLerp(a, b, k) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * k;
}

/**
 * Cooperative scheduler driven by game time. A routine is a generator that yields
 * a number (seconds to wait) or a predicate (wait until it returns true).
 */
export class Tasks {
  constructor() {
    this.list = [];
  }

  run(gen) {
    const task = { gen, wait: 0, cond: null, done: false };
    this.list.push(task);
    this.advance(task);
    return task;
  }

  advance(task) {
    const r = task.gen.next();
    if (r.done) {
      task.done = true;
      return;
    }
    if (typeof r.value === 'function') {
      task.cond = r.value;
    } else {
      task.cond = null;
      task.wait = typeof r.value === 'number' ? r.value : 0;
    }
  }

  update(dt) {
    const snapshot = this.list.slice();
    for (const task of snapshot) {
      if (task.done) continue;
      if (task.cond) {
        if (!task.cond()) continue;
      } else {
        task.wait -= dt;
        if (task.wait > 0) continue;
      }
      this.advance(task);
    }
    this.list = this.list.filter((t) => !t.done);
  }
}

export function* tween(duration, fn, ease = easeInOut) {
  let t = 0;
  while (t < duration) {
    fn(ease(t / duration));
    yield 0;
    t += clock.dt;
  }
  fn(1);
}
