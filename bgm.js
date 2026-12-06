/**
 * Soft kids BGM — simplified instrumental "Gėlės" loop (MIDI-style, no vocals).
 * File: audio/geles-kids.mp3 (+ .mid source).
 * Autoplay blocked after reload → tap gate. Mute/duck via localStorage.
 */
(() => {
  const KEY = 'andrejai-bgm-muted';
  const MASTER = 0.42;
  const DUCK = 0.06;
  const HOLD = 0.08;

  // Resolve audio relative to this script (hub or /zaidimai/)
  function trackUrl() {
    const scripts = document.getElementsByTagName('script');
    for (let i = scripts.length - 1; i >= 0; i--) {
      const src = scripts[i].src || '';
      if (src.includes('bgm.js')) {
        return src.replace(/bgm\.js.*$/, 'audio/geles-kids.mp3?v=2');
      }
    }
    const base = location.pathname.includes('/zaidimai') ? '../audio/' : 'audio/';
    return base + 'geles-kids.mp3?v=2';
  }

  let audio = null;
  let started = false;
  let muted = localStorage.getItem(KEY) === '1';
  let ducked = false;
  let holdDuck = false;
  let unduckTimer = 0;
  let gateEl = null;
  let gateShown = false;
  let pattern = 'hub';

  function ensure() {
    if (audio) return audio;
    audio = new Audio(trackUrl());
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.setAttribute('playsinline', '');
    return audio;
  }

  function targetVol() {
    if (muted || !started) return 0;
    if (ducked || holdDuck) return pattern === 'calm' ? HOLD * 0.7 : DUCK;
    if (pattern === 'calm') return MASTER * 0.65;
    if (pattern === 'play') return MASTER * 1.05;
    return MASTER;
  }

  function applyVol() {
    if (!audio) return;
    audio.volume = Math.max(0, Math.min(1, targetVol()));
  }

  function hideGate() {
    if (!gateEl) return;
    gateEl.classList.add('is-gone');
    const el = gateEl;
    gateEl = null;
    gateShown = false;
    setTimeout(() => el.remove(), 280);
  }

  function showGate() {
    if (muted || gateShown) return;
    if (started && audio && !audio.paused) return;
    gateShown = true;
    injectGateStyles();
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
    ensure();
    started = true;
    applyVol();
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        hideGate();
        applyVol();
        syncButtons();
      }).catch(() => {
        if (fromGesture) showGate();
        else showGate();
      });
    } else {
      hideGate();
      syncButtons();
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
      if (audio) {
        audio.pause();
        audio.volume = 0;
      }
      hideGate();
    }
    syncButtons();
  }

  function toggle() {
    setMuted(!muted);
  }

  function duck(ms) {
    ducked = true;
    applyVol();
    clearTimeout(unduckTimer);
    if (ms && ms > 0) unduckTimer = setTimeout(() => unduck(), ms);
  }

  function unduck() {
    clearTimeout(unduckTimer);
    unduckTimer = 0;
    ducked = false;
    applyVol();
  }

  function setHoldDuck(on) {
    holdDuck = !!on;
    applyVol();
  }

  function setPattern(name) {
    if (name === 'hub' || name === 'play' || name === 'calm') pattern = name;
    applyVol();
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
    ensure();
    document.querySelectorAll('[data-bgm-toggle]').forEach((btn) => {
      if (btn.dataset.bgmBound) return;
      btn.dataset.bgmBound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
    });

    const kick = () => { if (!muted) tryUnlock(); };
    ['pointerdown', 'touchstart', 'keydown', 'click'].forEach((ev) => {
      window.addEventListener(ev, kick, { passive: true, capture: true });
    });

    if (!muted) {
      setTimeout(() => {
        start(false);
        setTimeout(() => {
          if (!muted && (!audio || audio.paused)) showGate();
        }, 400);
      }, 150);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        if (audio && !audio.paused) audio.pause();
      } else if (!muted && started) {
        tryUnlock();
      } else if (!muted) {
        start(false);
        setTimeout(() => {
          if (!muted && (!audio || audio.paused)) showGate();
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
