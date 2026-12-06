/**
 * Soft kids BGM for Andreja hub + games.
 * Mutes during speech via duck(); toggle persists in localStorage.
 */
(() => {
  const KEY = 'andrejai-bgm-muted';
  const MASTER = 0.045;
  const DUCK = 0.006;

  let ctx = null;
  let master = null;
  let started = false;
  let muted = localStorage.getItem(KEY) === '1';
  let ducked = false;
  let holdDuck = false; // keep soft while in speech-heavy views
  let unduckTimer = 0;
  let stepTimer = 0;
  let step = 0;
  let pattern = 'hub';

  // Gentle music-box style pentatonic phrases (Hz)
  const PHRASES = {
    hub: [
      392.0, 440.0, 493.88, 587.33, 523.25, 440.0, 392.0, 0,
      349.23, 392.0, 440.0, 523.25, 493.88, 440.0, 392.0, 0,
    ],
    play: [
      523.25, 587.33, 659.25, 783.99, 659.25, 587.33, 523.25, 0,
      440.0, 523.25, 587.33, 659.25, 587.33, 523.25, 440.0, 0,
    ],
    calm: [
      329.63, 392.0, 440.0, 392.0, 349.23, 329.63, 293.66, 0,
      261.63, 329.63, 392.0, 349.23, 329.63, 293.66, 261.63, 0,
    ],
  };

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);
    return ctx;
  }

  function targetGain() {
    if (muted || !started) return 0;
    return (ducked || holdDuck) ? DUCK : MASTER;
  }

  function applyGain(seconds) {
    if (!master || !ctx) return;
    const g = targetGain();
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(g, now + (seconds || 0.25));
  }

  function beep(freq, dur, when) {
    if (!ctx || !master || !freq) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    const f = ctx.createBiquadFilter();
    o.type = 'triangle';
    o.frequency.value = freq;
    f.type = 'lowpass';
    f.frequency.value = 1800;
    g.gain.value = 0.0001;
    o.connect(f);
    f.connect(g);
    g.connect(master);
    const t0 = when;
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  function tick() {
    if (!ctx || muted || !started) return;
    if (ctx.state === 'suspended') ctx.resume();
    const phrase = PHRASES[pattern] || PHRASES.hub;
    const freq = phrase[step % phrase.length];
    const now = ctx.currentTime;
    beep(freq, 0.38, now);
    if (freq && step % 4 === 0) beep(freq / 2, 0.5, now); // soft bass sparkle
    step += 1;
  }

  function scheduleLoop() {
    clearInterval(stepTimer);
    if (muted || !started) return;
    tick();
    stepTimer = setInterval(tick, 420);
  }

  function start() {
    if (!ensure()) return;
    started = true;
    if (ctx.state === 'suspended') ctx.resume();
    applyGain(0.4);
    scheduleLoop();
    syncButtons();
  }

  function setMuted(next) {
    muted = !!next;
    localStorage.setItem(KEY, muted ? '1' : '0');
    if (!muted) start();
    else {
      clearInterval(stepTimer);
      stepTimer = 0;
      applyGain(0.2);
    }
    syncButtons();
  }

  function toggle() {
    setMuted(!muted);
  }

  function duck(ms) {
    ducked = true;
    applyGain(0.12);
    clearTimeout(unduckTimer);
    if (ms && ms > 0) {
      unduckTimer = setTimeout(() => unduck(), ms);
    }
  }

  function unduck() {
    clearTimeout(unduckTimer);
    unduckTimer = 0;
    ducked = false;
    applyGain(0.35);
  }

  function setHoldDuck(on) {
    holdDuck = !!on;
    applyGain(0.25);
  }

  function setPattern(name) {
    if (PHRASES[name]) pattern = name;
  }

  function syncButtons() {
    document.querySelectorAll('[data-bgm-toggle]').forEach((btn) => {
      btn.textContent = muted ? '🔇' : '🔊';
      btn.setAttribute('aria-label', muted ? 'ĮJUNGTI MUZIKĄ' : 'IŠJUNGTI MUZIKĄ');
      btn.classList.toggle('is-muted', muted);
    });
  }

  function bindUi() {
    syncButtons();
    document.querySelectorAll('[data-bgm-toggle]').forEach((btn) => {
      if (btn.dataset.bgmBound) return;
      btn.dataset.bgmBound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
    });
    // Browsers need a gesture before audio
    const kick = () => {
      if (!started && !muted) start();
      else if (started && ctx && ctx.state === 'suspended') ctx.resume();
    };
    ['pointerdown', 'keydown', 'touchstart'].forEach((ev) => {
      window.addEventListener(ev, kick, { passive: true, once: false });
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearInterval(stepTimer);
        stepTimer = 0;
        if (master && ctx) master.gain.setValueAtTime(0, ctx.currentTime);
      } else if (!muted && started) {
        applyGain(0.3);
        scheduleLoop();
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindUi);
  } else {
    bindUi();
  }

  window.AndrejaBgm = {
    start,
    toggle,
    setMuted,
    isMuted: () => muted,
    duck,
    unduck,
    setHoldDuck,
    setPattern,
    syncButtons,
  };
})();
