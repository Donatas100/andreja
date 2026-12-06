/**
 * Soft kids BGM for Andreja hub + games.
 * Starts on first tap; ducks during speech; mute in localStorage.
 */
(() => {
  const KEY = 'andrejai-bgm-muted';
  const MASTER = 0.055;
  const DUCK = 0.007;

  // C major kids tune (Hz) — catchy, singable, music-box feel
  const N = {
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
    rest: 0,
  };

  // [freq, beats] — 4/4, ~108 BPM. Long looping verse + chorus.
  const SONGS = {
    hub: [
      [N.C5, 1], [N.C5, 1], [N.G5, 1], [N.G5, 1], [N.A5, 1], [N.A5, 1], [N.G5, 2],
      [N.F5, 1], [N.F5, 1], [N.E5, 1], [N.E5, 1], [N.D5, 1], [N.D5, 1], [N.C5, 2],
      [N.G5, 1], [N.G5, 1], [N.F5, 1], [N.F5, 1], [N.E5, 1], [N.E5, 1], [N.D5, 2],
      [N.G5, 1], [N.G5, 1], [N.F5, 1], [N.F5, 1], [N.E5, 1], [N.E5, 1], [N.D5, 2],
      [N.C5, 1], [N.C5, 1], [N.G5, 1], [N.G5, 1], [N.A5, 1], [N.A5, 1], [N.G5, 2],
      [N.F5, 1], [N.F5, 1], [N.E5, 1], [N.E5, 1], [N.D5, 1], [N.D5, 1], [N.C5, 2],
      [N.E5, 1], [N.G5, 1], [N.C5, 1], [N.E5, 1], [N.D5, 1], [N.F5, 1], [N.E5, 2],
      [N.C5, 1], [N.E5, 1], [N.G5, 1], [N.E5, 1], [N.D5, 1], [N.B4, 1], [N.C5, 2],
    ],
    play: [
      [N.G4, 0.5], [N.C5, 0.5], [N.E5, 0.5], [N.G5, 0.5], [N.E5, 1], [N.C5, 1],
      [N.A4, 0.5], [N.C5, 0.5], [N.F5, 0.5], [N.A5, 0.5], [N.F5, 1], [N.C5, 1],
      [N.G4, 0.5], [N.B4, 0.5], [N.D5, 0.5], [N.G5, 0.5], [N.D5, 1], [N.B4, 1],
      [N.C5, 0.5], [N.E5, 0.5], [N.G5, 0.5], [N.C5, 0.5], [N.E5, 1], [N.G5, 1],
      [N.E5, 0.5], [N.G5, 0.5], [N.C5, 1], [N.D5, 0.5], [N.F5, 0.5], [N.A4, 1],
      [N.G4, 0.5], [N.C5, 0.5], [N.E5, 1], [N.D5, 0.5], [N.B4, 0.5], [N.C5, 2],
      [N.C5, 1], [N.E5, 1], [N.G5, 1], [N.E5, 1],
      [N.F5, 1], [N.D5, 1], [N.E5, 1], [N.C5, 1],
    ],
    calm: [
      [N.E4, 2], [N.G4, 2], [N.A4, 2], [N.G4, 2],
      [N.F4, 2], [N.E4, 2], [N.D4, 2], [N.E4, 2],
      [N.C4, 2], [N.E4, 2], [N.G4, 2], [N.E4, 2],
      [N.D4, 2], [N.F4, 2], [N.E4, 2], [N.C4, 2],
      [N.G4, 1], [N.A4, 1], [N.G4, 1], [N.E4, 1], [N.C4, 4],
      [N.A4, 1], [N.G4, 1], [N.F4, 1], [N.E4, 1], [N.D4, 2], [N.C4, 2],
    ],
  };

  const BPM = { hub: 104, play: 118, calm: 88 };

  let ctx = null;
  let master = null;
  let filter = null;
  let started = false;
  let unlocking = false;
  let muted = localStorage.getItem(KEY) === '1';
  let ducked = false;
  let holdDuck = false;
  let unduckTimer = 0;
  let noteTimer = 0;
  let idx = 0;
  let pattern = 'hub';

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 3200;
    filter.Q.value = 0.6;
    filter.connect(master);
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
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
    master.gain.linearRampToValueAtTime(Math.max(0.0001, g), now + (seconds || 0.25));
    if (g === 0) master.gain.setValueAtTime(0, now + (seconds || 0.25) + 0.01);
  }

  function tone(freq, dur, when, gain, type, detune) {
    if (!ctx || !filter || !freq) return;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = type || 'triangle';
    o.frequency.value = freq;
    if (detune) o.detune.value = detune;
    g.gain.value = 0.0001;
    o.connect(g);
    g.connect(filter);
    const t0 = when;
    const peak = gain || 0.18;
    const attack = Math.min(0.04, dur * 0.15);
    const release = Math.max(0.08, dur * 0.35);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    g.gain.exponentialRampToValueAtTime(peak * 0.55, t0 + Math.max(attack + 0.05, dur - release));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.start(t0);
    o.stop(t0 + dur + 0.03);
  }

  /** Soft xylophone / music-box voice: fundamental + sparkle + quiet third */
  function pluck(freq, beats, when) {
    if (!freq) return;
    const bpm = BPM[pattern] || 104;
    const dur = Math.max(0.12, (beats * 60) / bpm * 0.92);
    tone(freq, dur, when, 0.2, 'triangle', 0);
    tone(freq * 2, dur * 0.55, when, 0.07, 'sine', 4);
    // gentle harmony third above
    tone(freq * 1.25, dur * 0.7, when + 0.01, 0.05, 'sine', -3);
    // soft bass on stronger beats
    if (beats >= 1) tone(freq / 2, dur * 1.05, when, 0.06, 'sine', 0);
  }

  function nextNote() {
    if (!ctx || muted || !started) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
      return;
    }
    const song = SONGS[pattern] || SONGS.hub;
    const [freq, beats] = song[idx % song.length];
    const bpm = BPM[pattern] || 104;
    const ms = (beats * 60 * 1000) / bpm;
    pluck(freq, beats, ctx.currentTime);
    idx += 1;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(nextNote, ms);
  }

  function scheduleLoop() {
    clearTimeout(noteTimer);
    noteTimer = 0;
    if (muted || !started) return;
    nextNote();
  }

  function start() {
    if (muted) return;
    if (!ensure()) return;
    started = true;
    unlocking = true;
    const go = () => {
      unlocking = false;
      applyGain(0.5);
      scheduleLoop();
      syncButtons();
    };
    if (ctx.state === 'suspended') {
      ctx.resume().then(go).catch(go);
    } else {
      go();
    }
  }

  function tryUnlock() {
    if (muted) return;
    if (!started) start();
    else if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        applyGain(0.3);
        if (!noteTimer) scheduleLoop();
      }).catch(() => {});
    }
  }

  function setMuted(next) {
    muted = !!next;
    localStorage.setItem(KEY, muted ? '1' : '0');
    if (!muted) {
      start();
    } else {
      clearTimeout(noteTimer);
      noteTimer = 0;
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
    if (SONGS[name]) {
      pattern = name;
      idx = 0;
    }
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

    // Unlock on first real user gesture (autoplay policy)
    const kick = () => tryUnlock();
    ['pointerdown', 'touchstart', 'keydown', 'click'].forEach((ev) => {
      window.addEventListener(ev, kick, { passive: true, capture: true });
    });

    // Also try after short delay in case browser allows it
    setTimeout(() => tryUnlock(), 200);

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        clearTimeout(noteTimer);
        noteTimer = 0;
        if (master && ctx) master.gain.setValueAtTime(0, ctx.currentTime);
      } else if (!muted && started) {
        tryUnlock();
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
    tryUnlock,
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
