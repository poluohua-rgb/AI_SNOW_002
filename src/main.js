import { Film } from './film.js';
import { VIEW_W, VIEW_H, DURATION } from './config.js';
import { Soundtrack, renderOffline } from './audio.js';
import { loadAssets } from './assets.js';

const stage = document.getElementById('stage');
const params = new URLSearchParams(location.search);

function start() {
  const film = new Film({ canvas: document.getElementById('gl'), hudRoot: document.getElementById('hud') });

  function fit() {
    const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
    const left = (window.innerWidth - VIEW_W * scale) / 2;
    const top = (window.innerHeight - VIEW_H * scale) / 2;
    stage.style.transform = `translate(${left.toFixed(1)}px, ${top.toFixed(1)}px) scale(${scale})`;
    film.setSize(Math.min(2, Math.max(1, (window.devicePixelRatio || 1) * scale)));
  }
  window.addEventListener('resize', fit);
  fit();

  // ?t=12.5 starts at that second of the timeline
  film.seek(Math.max(0, Math.min(DURATION, Number(params.get('t')) || 0)));

  if (params.has('capture')) {
    // Deterministic stepping for frame-by-frame recording: window.__step(seconds), window.__seek(seconds)
    window.__step = (dt) => film.step(dt);
    window.__seek = (t) => {
      film.seek(t);
      film.step(0);
    };
    // window.__renderAudio() resolves to the soundtrack as a base64 WAV (rendered offline, no playback)
    window.__renderAudio = async () => {
      const bytes = await renderOffline();
      let out = '';
      for (let i = 0; i < bytes.length; i += 0x8000) out += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
      return btoa(out);
    };
    film.step(0);
  } else {
    const audio = new Soundtrack();
    const chip = document.getElementById('sound');
    const muted = params.has('mute') || !audio.supported;
    const refresh = () => {
      chip.hidden = muted || audio.running;
    };
    /** Browsers only let audio start from a user gesture: the first tap or key press turns the sound on. */
    const unlock = () => {
      if (muted || !audio.ensure()) return;
      if (audio.ctx.state !== 'running') audio.ctx.resume().then(refresh, refresh);
    };
    stage.addEventListener('pointerdown', () => {
      if (film.T < DURATION) return;
      film.restart();
      audio.stop();
    });
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    window.addEventListener('touchend', unlock, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (!audio.ctx) return;
      if (document.hidden) audio.ctx.suspend();
      else if (!muted) audio.ctx.resume().then(refresh, refresh);
    });
    // where the browser allows autoplay the context runs straight away; otherwise the chip asks for a tap
    if (!muted && audio.ensure()) audio.ctx.onstatechange = refresh;
    refresh();

    let last = performance.now();
    let frames = 0;
    const loop = (now) => {
      const wall = Math.max(0, Math.min(0.05, (now - last) / 1000));
      last = now;
      frames++;
      if (film.T >= DURATION) {
        if (audio.kit) audio.stop();
        film.step(wall);
      } else if (audio.active) {
        // picture follows the audio clock so the two cannot drift apart
        const ahead = audio.time() - film.T;
        if (ahead > 1 || ahead < -0.25) {
          audio.stop();
          film.step(wall);
        } else film.step(Math.max(0, ahead));
      } else {
        film.step(wall);
        // the score starts from wherever the picture is, once the first frames (shader warm-up) are out
        if (audio.running && frames > 3) {
          // a start in the first moments snaps back to zero so the opening shout is not cut off
          if (film.T < 0.4) film.seek(0);
          audio.start(film.T);
        }
      }
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.__audio = audio;
  }
  window.__film = film;
}

// the logo lettering is laid out from glyph metrics, so the font has to be in before the HUD is built
const fonts = document.fonts ? Promise.race([document.fonts.load("10px 'Russo One'"), new Promise((resolve) => setTimeout(resolve, 2500))]) : Promise.resolve();
Promise.all([fonts.catch(() => {}), loadAssets()]).then(start);
