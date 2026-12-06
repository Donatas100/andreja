/**
 * Soft kids BGM — warm Lithuanian pop vibe (simplified, original melodies).
 * Autoplay is blocked by browsers after reload → gentle tap gate.
 * Mute + duck during speech; preference in localStorage.
 */
(() => {
  const KEY = 'andrejai-bgm-muted';
  const MASTER = 0.062;
  const DUCK = 0.008;

  // Note table
  const N = {
    G3: 196.0, A3: 220.0, B3: 246.94, C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
    Fs4: 369.99, G4: 392.0, A4: 440.0, B4: 493.88, C5: 523.25, D5: 587.33, E5: 659.25,
    F5: 698.46, Fs5: 739.99, G5: 783.99, A5: 880.0, R: 0,
  };

  /**
   * Original warm pop phrases (not copies of commercial tracks).
   * Feel: soft accordion lead, singable leaps, I–V–vi–IV bounce.
   * [melodyHz, beats, bassHz?]
   */
  const SONGS = {
    // Hub — gift-song energy, mid tempo
    hub: [
      [N.G4, 1, N.G3], [N.B4, 1, N.G3], [N.D5, 1, N.D4], [N.G5, 1, N.D4],
      [N.E5, 1, N.C4], [N.D5, 1, N.C4], [N.C5, 1, N.A3], [N.B4, 1, N.A3],
      [N.A4, 1, N.D4], [N.B4, 1, N.D4], [N.C5, 1, N.G3], [N.D5, 1, N.G3],
      [N.E5, 2, N.C4], [N.D5, 2, N.D4],
      [N.G4, 1, N.G3], [N.A4, 1, N.G3], [N.B4, 1, N.E4], [N.C5, 1, N.E4],
      [N.D5, 1, N.C4], [N.E5, 1, N.C4], [N.D5, 1, N.D4], [N.B4, 1, N.D4],
      [N.C5, 1, N.A3], [N.B4, 1, N.A3], [N.A4, 1, N.D4], [N.G4, 1, N.D4],
      [N.A4, 2, N.C4], [N.G4, 2, N.G3],
      // chorus lift
      [N.D5, 1, N.G3], [N.D5, 1, N.G3], [N.E5, 1, N.C4], [N.D5, 1, N.C4],
      [N.C5, 1, N.A3], [N.B4, 1, N.A3], [N.A4, 2, N.D4],
      [N.B4, 1, N.G3], [N.C5, 1, N.G3], [N.D5, 1, N.D4], [N.E5, 1, N.D4],
      [N.D5, 1, N.C4], [N.C5, 1, N.C4], [N.B4, 2, N.G3],
      [N.G5, 1, N.C4], [N.E5, 1, N.C4], [N.D5, 1, N.G3], [N.B4, 1, N.G3],
      [N.C5, 1, N.A3], [N.A4, 1, N.A3], [N.G4, 2, N.G3],
    ],
    // Play — brighter bounce for games
    play: [
      [N.G4, 0.5, N.G3], [N.B4, 0.5, N.G3], [N.D5, 1, N.D4], [N.G5, 1, N.G3],
      [N.Fs5, 1, N.D4], [N.E5, 1, N.C4], [N.D5, 2, N.G3],
      [N.E5, 0.5, N.C4], [N.Fs5, 0.5, N.C4], [N.G5, 1, N.G3], [N.E5, 1, N.C4],
      [N.D5, 1, N.D4], [N.B4, 1, N.G3], [N.A4, 2, N.D4],
      [N.B4, 0.5, N.G3], [N.C5, 0.5, N.G3], [N.D5, 1, N.D4], [N.E5, 1, N.C4],
      [N.D5, 1, N.G3], [N.C5, 1, N.A3], [N.B4, 2, N.G3],
      [N.G5, 1, N.C4], [N.D5, 1, N.G3], [N.E5, 1, N.C4], [N.G5, 1, N.G3],
      [N.A5, 1, N.D4], [N.G5, 1, N.G3], [N.Fs5, 1, N.D4], [N.D5, 1, N.D4],
      [N.E5, 2, N.C4], [N.D5, 1, N.G3], [N.G4, 1, N.G3],
    ],
    // Calm — slower ballad for stories / quiet
    calm: [
      [N.G4, 2, N.G3], [N.B4, 2, N.G3], [N.A4, 2, N.D4], [N.G4, 2, N.D4],
      [N.E4, 2, N.C4], [N.G4, 2, N.C4], [N.A4, 2, N.A3], [N.B4, 2, N.G3],
      [N.D5, 2, N.D4], [N.C5, 2, N.C4], [N.B4, 2, N.G3], [N.A4, 2, N.D4],
      [N.G4, 2, N.G3], [N.A4, 1, N.C4], [N.B4, 1, N.C4], [N.C5, 2, N.A3],
      [N.B4, 2, N.G3], [N.A4, 2, N.D4], [N.G4, 4, N.G3],
      [N.D5, 2, N.G3], [N.E5, 2, N.C4], [N.D5, 2, N.G3], [N.B4, 2, N.G3],
      [N.C5, 2, N.A3], [N.A4, 2, N.D4], [N.G4, 4, N.G3],
    ],
  };

  const BPM = { hub: 100, play: 112, calm: 84 };

  let ctx = null;
  let master = null;
  let filter = null;
  let started = false;
  let running = false;
  let muted = localStorage.getItem(KEY) === '1';
  let ducked = false;
  let holdDuck = false;
  let unduckTimer = 0;
  let noteTimer = 0;
  let idx = 0;
  let pattern = 'hub';
  let gateEl = null;
  let gateShown = false;

  function ensure() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0;
    filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 2800;
    filter.Q.value = 0.7;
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
    master.gain.setValueAtTime(Math.max(0.0001, master.gain.value || 0.0001), now);
    master.gain.linearRampToValueAtTime(Math.max(0.0001, g), now + (seconds || 0.28));
    if (g === 0) master.gain.setValueAtTime(0, now + (seconds || 0.28) + 0.02);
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
    const peak = gain || 0.16;
    const attack = Math.min(0.05, dur * 0.18);
    const release = Math.max(0.1, dur * 0.4);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + attack);
    g.gain.exponentialRampToValueAtTime(peak * 0.62, t0 + Math.max(attack + 0.06, dur - release));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.start(t0);
    o.stop(t0 + dur + 0.04);
  }

  /** Soft accordion / Lithuanian pop lead */
  function playNote(mel, beats, bass, when) {
    const bpm = BPM[pattern] || 100;
    const dur = Math.max(0.14, (beats * 60) / bpm * 0.9);
    if (mel) {
      // accordion-ish: triangle + slightly detuned saw
      tone(mel, dur, when, 0.17, 'triangle', 0);
      tone(mel, dur * 0.95, when, 0.06, 'sawtooth', 7);
      tone(mel * 2, dur * 0.45, when, 0.035, 'sine', 0);
      // soft third harmony
      tone(mel * 1.25, dur * 0.75, when + 0.015, 0.04, 'triangle', -4);
    }
    if (bass) {
      tone(bass, dur * 1.05, when, 0.09, 'sine', 0);
      tone(bass * 2, dur * 0.5, when, 0.03, 'triangle', 0);
    }
  }

  function nextNote() {
    if (!ctx || muted || !started || !running) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        if (running && !noteTimer) nextNote();
      }).catch(() => {});
      return;
    }
    const song = SONGS[pattern] || SONGS.hub;
    const row = song[idx % song.length];
    const mel = row[0];
    const beats = row[1];
    const bass = row[2] || 0;
    const bpm = BPM[pattern] || 100;
    const ms = (beats * 60 * 1000) / bpm;
    playNote(mel, beats, bass, ctx.currentTime);
    idx += 1;
    clearTimeout(noteTimer);
    noteTimer = setTimeout(nextNote, ms);
  }

  function scheduleLoop() {
    clearTimeout(noteTimer);
    noteTimer = 0;
    if (muted || !started) return;
    running = true;
    nextNote();
  }

  function hideGate() {
    if (!gateEl) return;
    gateEl.classList.add('is-gone');
    setTimeout(() => {
      gateEl?.remove();
      gateEl = null;
      gateShown = false;
    }, 280);
  }

  function showGate() {
    if (muted || gateShown || started && ctx && ctx.state === 'running' && running) return;
    gateShown = true;
    gateEl = document.createElement('button');
    gateEl.type = 'button';
    gateEl.className = 'bgm-unlock';
    gateEl.setAttribute('aria-label', 'Bakstelėk — muzika');
    gateEl.innerHTML = '<span class="bgm-unlock-card"><span class="bgm-unlock-ico">🎵</span><span class="bgm-unlock-txt">BAKSTELĖK — MUZIKA</span></span>';
    const unlock = (e) => {
      e.preventDefault();
      e.stopPropagation();
      start(true);
      hideGate();
    };
    gateEl.addEventListener('pointerdown', unlock);
    gateEl.addEventListener('click', unlock);
    document.body.appendChild(gateEl);
  }

  function start(fromGesture) {
    if (muted) return;
    if (!ensure()) return;
    started = true;
    const go = () => {
      if (ctx.state !== 'running' && !fromGesture) {
        // Still blocked — show kids tap gate
        showGate();
        return;
      }
      hideGate();
      applyGain(0.45);
      scheduleLoop();
      syncButtons();
    };
    if (ctx.state === 'suspended') {
      const p = ctx.resume();
      if (p && typeof p.then === 'function') {
        p.then(go).catch(() => showGate());
      } else {
        go();
      }
    } else {
      go();
    }
  }

  function tryUnlock() {
    if (muted) return;
    start(true);
  }

  function setMuted(next) {
    muted = !!next;
    localStorage.setItem(KEY, muted ? '1' : '0');
    if (!muted) {
      start(true);
      hideGate();
    } else {
      running = false;
      clearTimeout(noteTimer);
      noteTimer = 0;
      applyGain(0.2);
      hideGate();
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
    if (ms && ms > 0) unduckTimer = setTimeout(() => unduck(), ms);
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

  function injectGateStyles() {
    if (document.getElementById('bgm-unlock-style')) return;
    const s = document.createElement('style');
    s.id = 'bgm-unlock-style';
    s.textContent = `
      .bgm-unlock {
        position: fixed; inset: 0; z-index: 9999;
        display: grid; place-items: center;
        border: 0; padding: 0; margin: 0;
        background: rgba(10, 6, 28, 0.42);
        backdrop-filter: blur(6px);
        cursor: pointer;
        transition: opacity 0.25s ease;
      }
      .bgm-unlock.is-gone { opacity: 0; pointer-events: none; }
      .bgm-unlock-card {
        display: flex; flex-direction: column; align-items: center; gap: 10px;
        padding: 22px 28px; border-radius: 22px;
        background: linear-gradient(160deg, #fff7ed, #fde68a);
        border: 3px solid #f59e0b;
        box-shadow: 0 14px 40px rgba(0,0,0,0.35);
        color: #7c2d12;
        font-family: Nunito, system-ui, sans-serif;
        font-weight: 800; letter-spacing: 0.02em;
        animation: bgm-pop 0.9s ease-in-out infinite alternate;
      }
      .bgm-unlock-ico { font-size: 2.4rem; line-height: 1; }
      .bgm-unlock-txt { font-size: clamp(1rem, 3.5vw, 1.35rem); text-transform: uppercase; }
      @keyframes bgm-pop { from { transform: scale(1); } to { transform: scale(1.04); } }
      @media (prefers-reduced-motion: reduce) {
        .bgm-unlock-card { animation: none; }
      }
    `;
    document.head.appendChild(s);
  }

  function bindUi() {
    injectGateStyles();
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

    const kick = () => {
      if (!muted) tryUnlock();
    };
    ['pointerdown', 'touchstart', 'keydown', 'click'].forEach((ev) => {
      window.addEventListener(ev, kick, { passive: true, capture: true });
    });

    // After reload browsers block audio — try, then show tap gate
    if (!muted) {
      ensure();
      setTimeout(() => {
        if (muted) return;
        start(false);
        setTimeout(() => {
          if (!muted && (!ctx || ctx.state !== 'running' || !running)) showGate();
        }, 350);
      }, 120);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        running = false;
        clearTimeout(noteTimer);
        noteTimer = 0;
        if (master && ctx) master.gain.setValueAtTime(0, ctx.currentTime);
      } else if (!muted && started) {
        tryUnlock();
      } else if (!muted && !started) {
        start(false);
        setTimeout(() => {
          if (!muted && (!ctx || ctx.state !== 'running')) showGate();
        }, 300);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bindUi);
  } else {
    bindUi();
  }

  window.AndrejaBgm = {
    start: () => start(true),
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
