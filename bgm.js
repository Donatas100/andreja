/**
 * Soft kids BGM — simplified "Gėlės" (Žemaitukai) feel from A–E–D chords
 * (manoakordai.lt/akordai/zemaitukai-geles). Soft lead + bass, not a full cover.
 * Autoplay blocked after reload → tap gate. Mute/duck in localStorage.
 */
(() => {
  const KEY = 'andrejai-bgm-muted';
  const MASTER = 0.06;
  const DUCK = 0.008;

  // A major (sheet chords: A E D)
  const N = {
    A2: 110.0, D3: 146.83, E3: 164.81, Fs3: 185.0, Gs3: 207.65, A3: 220.0,
    B3: 246.94, Cs4: 277.18, D4: 293.66, E4: 329.63, Fs4: 369.99, Gs4: 415.3,
    A4: 440.0, B4: 493.88, Cs5: 554.37, D5: 587.33, E5: 659.25, Fs5: 739.99,
    Gs5: 830.61, A5: 880.0, R: 0,
  };

  // Chord pads under melody (root → triad)
  const CHORD = {
    [N.A3]: [N.A3, N.Cs4, N.E4],
    [N.E3]: [N.E3, N.Gs3, N.B3],
    [N.D3]: [N.D3, N.Fs3, N.A3],
  };

  /**
   * Simplified kids arrangement of "Gėlės" chorus/verse rhythm.
   * Chords: A → E → D → E → A (Priedainis).
   * [melodyHz, beats, bassHz]
   */
  // Priedainis: "Visas gėles padovanosiu…"
  const CHORUS = [
    // Visas gėlės padov- (A) -anosiu (E)
    [N.Cs5, 0.5, N.A3], [N.Cs5, 0.5, N.A3], [N.B4, 0.5, N.A3], [N.A4, 0.5, N.A3],
    [N.A4, 0.5, N.E3], [N.B4, 0.5, N.E3], [N.Cs5, 0.5, N.E3], [N.B4, 0.5, N.E3],
    // Dainom gyv- (D) -enimą papuošiu (E→A)
    [N.A4, 0.5, N.D3], [N.A4, 0.5, N.D3], [N.B4, 0.5, N.E3], [N.Cs5, 0.5, N.E3],
    [N.D5, 0.5, N.A3], [N.Cs5, 0.5, N.A3], [N.B4, 0.5, N.A3], [N.A4, 0.5, N.A3],
    // Tu man vienintelė pas- (A) -auly (E)
    [N.E5, 0.5, N.A3], [N.E5, 0.5, N.A3], [N.D5, 0.5, N.A3], [N.Cs5, 0.5, N.A3],
    [N.B4, 0.5, N.E3], [N.A4, 0.5, N.E3], [N.Gs4, 1, N.E3],
    // Be konkur- (D) -encijos pirmauji (E→A)
    [N.A4, 0.5, N.D3], [N.B4, 0.5, N.D3], [N.Cs5, 0.5, N.E3], [N.D5, 0.5, N.E3],
    [N.E5, 0.5, N.A3], [N.D5, 0.5, N.A3], [N.Cs5, 0.5, N.A3], [N.A4, 0.5, N.A3],
    // Visas gėles padovanosiu (A→E)
    [N.Cs5, 0.5, N.A3], [N.Cs5, 0.5, N.A3], [N.B4, 0.5, N.A3], [N.A4, 0.5, N.A3],
    [N.A4, 0.5, N.E3], [N.B4, 0.5, N.E3], [N.Cs5, 0.5, N.E3], [N.E5, 0.5, N.E3],
    // Dainom… papuošiu (D→E→A)
    [N.Fs5, 0.5, N.D3], [N.E5, 0.5, N.D3], [N.D5, 0.5, N.E3], [N.Cs5, 0.5, N.E3],
    [N.B4, 0.5, N.A3], [N.Cs5, 0.5, N.A3], [N.A4, 1, N.A3],
    // Švieti ryškiau… žvaigždės (A→E)
    [N.E5, 0.5, N.A3], [N.E5, 0.5, N.A3], [N.Fs5, 0.5, N.A3], [N.E5, 0.5, N.A3],
    [N.D5, 0.5, N.E3], [N.Cs5, 0.5, N.E3], [N.B4, 1, N.E3],
    // Tavęs aš niekad nepaleisiu (D→E→A)
    [N.A4, 0.5, N.D3], [N.B4, 0.5, N.D3], [N.Cs5, 0.5, N.E3], [N.D5, 0.5, N.E3],
    [N.E5, 0.5, N.A3], [N.Cs5, 0.5, N.A3], [N.A4, 1, N.A3],
  ];

  // Couplet feel: "Aš per dienas ir per naktis…"
  const VERSE = [
    [N.A4, 1, N.A3], [N.Cs5, 1, N.A3], [N.E5, 1, N.E3], [N.Cs5, 1, N.E3],
    [N.D5, 1, N.D3], [N.Cs5, 1, N.E3], [N.B4, 1, N.A3], [N.A4, 1, N.A3],
    [N.Cs5, 1, N.A3], [N.B4, 1, N.E3], [N.A4, 1, N.D3], [N.Gs4, 1, N.E3],
    [N.A4, 2, N.A3], [N.R, 2, N.A3],
    [N.E5, 1, N.A3], [N.D5, 1, N.E3], [N.Cs5, 1, N.D3], [N.B4, 1, N.E3],
    [N.A4, 1, N.A3], [N.B4, 1, N.A3], [N.Cs5, 2, N.E3],
    [N.D5, 1, N.D3], [N.Cs5, 1, N.E3], [N.B4, 1, N.A3], [N.A4, 1, N.A3],
  ];

  const SONGS = {
    hub: CHORUS,
    play: CHORUS,
    calm: VERSE.concat(CHORUS.slice(0, 32)),
  };

  const BPM = { hub: 96, play: 104, calm: 82 };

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

  /** Soft pop lead + A/E/D chord pad (Gėlės sheet) */
  function playNote(mel, beats, bass, when) {
    const bpm = BPM[pattern] || 96;
    const dur = Math.max(0.14, (beats * 60) / bpm * 0.88);
    if (mel) {
      tone(mel, dur, when, 0.18, 'triangle', 0);
      tone(mel, dur * 0.95, when, 0.055, 'sawtooth', 6);
      tone(mel * 2, dur * 0.4, when, 0.03, 'sine', 0);
    }
    if (bass) {
      tone(bass, dur * 1.08, when, 0.1, 'sine', 0);
      tone(bass * 2, dur * 0.55, when, 0.035, 'triangle', 0);
      const pad = CHORD[bass];
      if (pad) {
        // soft triad stab on chord changes / longer notes
        if (beats >= 0.5) {
          tone(pad[1], dur * 0.85, when, 0.035, 'triangle', 0);
          tone(pad[2], dur * 0.85, when, 0.028, 'sine', 0);
        }
      }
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
