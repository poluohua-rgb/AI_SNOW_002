import { Film } from './film.js';
import { VIEW_W, VIEW_H, DURATION } from './config.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);
const film = new Film({ canvas: document.getElementById('gl'), hudRoot: document.getElementById('hud') });

function fit() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  const left = (window.innerWidth - VIEW_W * scale) / 2;
  const top = (window.innerHeight - VIEW_H * scale) / 2;
  stage.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) scale(${scale})`;
  film.renderer.setPixelRatio(Math.min(2, Math.max(1, (window.devicePixelRatio || 1) * scale)));
  film.renderer.setSize(VIEW_W, VIEW_H, false);
}
window.addEventListener('resize', fit);
fit();

// ?t=12.5 starts at that second of the timeline
film.T = Math.max(0, Math.min(DURATION, Number(params.get('t')) || 0));
stage.addEventListener('pointerdown', () => {
  if (film.T >= DURATION) film.restart();
});

if (params.has('capture')) {
  // Deterministic stepping for frame-by-frame recording: window.__step(seconds), window.__seek(seconds)
  window.__step = (dt) => film.step(dt);
  window.__seek = (t) => {
    film.T = t;
    film.step(0);
  };
  film.step(0);
} else {
  let last = performance.now();
  const loop = (now) => {
    film.step(Math.min(0.05, (now - last) / 1000));
    last = now;
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);
}
window.__film = film;
