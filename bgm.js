/**
 * Kids BGM — guitar instrumental "Gėlės" (audio/geles-gitara.mp3).
 * Hub→žaidimai via iframe keeps one Audio instance (no restart).
 * Hard navigations resume from sessionStorage time.
 */
(() => {
  const KEY = 'andrejai-bgm-muted';
  const POS_KEY = 'andrejai-bgm-t';
  const PLAY_KEY = 'andrejai-bgm-play';
  const MASTER = 0.15; // quiet ambient background
  const DUCK = 0.025;
  const HOLD = 0.03;
  const TRACK = 'audio/geles-gitara.mp3?v=3';
  const VOL_KEY = 'andrejai-bgm-vol'; // bust in-page audio element reuse

  function parentBgm() {
    try {
      if (window.parent && window.parent !== window && window.parent.AndrejaBgm) {
        return window.parent.AndrejaBgm;
      }
    } catch (_) { /* cross-origin */ }
    return null;
  }

  // Inside games iframe: reuse hub audio, no second player
  const parentApi = parentBgm();
  if (parentApi) {
    window.AndrejaBgm = parentApi;
    const sync = () => parentApi.syncButtons?.();
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        sync();
        bindProxyUi(parentApi);
        bindBackToHub();
      });
    } else {
      sync();
      bindProxyUi(parentApi);
      bindBackToHub();
    }
    return;
  }

  function bindProxyUi(api) {
    document.querySelectorAll('[data-bgm-toggle]').forEach((btn) => {
      if (btn.dataset.bgmBound) return;
      btn.dataset.bgmBound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        api.toggle();
        api.syncButtons?.();
      });
    });
    api.syncButtons?.();
  }

  function bindBackToHub() {
    document.querySelectorAll('a.back[href="../"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        try {
          if (window.parent && window.parent !== window) {
            e.preventDefault();
            window.parent.postMessage({ type: 'andreja-close-games' }, '*');
          }
        } catch (_) { /* normal nav */ }
      });
    });
  }

  function trackUrl() {
    const scripts = document.getElementsByTagName('script');
    for (let i = scripts.length - 1; i >= 0; i--) {
      const src = scripts[i].src || '';
      if (src.includes('bgm.js')) {
        return src.replace(/bgm\.js.*$/, TRACK);
      }
    }
    const base = location.pathname.includes('/zaidimai') ? '../' : '';
    return base + TRACK;
  }

  let audio = null;
  let started = false;
  let muted = localStorage.getItem(KEY) === '1';
  let ducked = false;
  let holdDuck = false;
  let suppressed = false; // fully off (e.g. music game)
  let unduckTimer = 0;
  let gateEl = null;
  let gateShown = false;
  let unlockBlockUntil = 0; // swallow clicks under the gate after unlock
  let pattern = 'hub';
  let saveTimer = 0;

  function ensure() {
    if (audio) return audio;
    audio = new Audio(trackUrl());
    audio.loop = true;
    audio.preload = 'auto';
    audio.volume = 0;
    audio.setAttribute('playsinline', '');
    // Resume position from previous page
    const saved = parseFloat(sessionStorage.getItem(POS_KEY) || '');
    if (Number.isFinite(saved) && saved > 0) {
      const applyPos = () => {
        try {
          if (Number.isFinite(audio.duration) && audio.duration > 0) {
            audio.currentTime = Math.min(saved, Math.max(0, audio.duration - 0.25));
          } else {
            audio.currentTime = saved;
          }
        } catch (_) { /* ignore */ }
      };
      if (audio.readyState >= 1) applyPos();
      else audio.addEventListener('loadedmetadata', applyPos, { once: true });
    }
    audio.addEventListener('timeupdate', () => {
      if (!audio.paused) persist(false);
    });
    return audio;
  }

  function persist(forcePlayFlag) {
    if (!audio) return;
    try {
      sessionStorage.setItem(POS_KEY, String(audio.currentTime || 0));
      if (forcePlayFlag || !audio.paused) sessionStorage.setItem(PLAY_KEY, '1');
    } catch (_) { /* ignore */ }
  }

  function targetVol() {
    if (muted || !started || suppressed) return 0;
    if (ducked || holdDuck) return pattern === 'calm' ? HOLD * 0.7 : DUCK;
    if (pattern === 'calm') return MASTER * 0.65;
    if (pattern === 'play') return MASTER * 1.02;
    return MASTER;
  }

  function applyVol() {
    if (!audio) return;
    const v = Math.max(0, Math.min(1, targetVol()));
    try {
      audio.volume = v;
    } catch (_) { /* ignore */ }
  }

  function hideGate() {
    if (!gateEl) return;
    const el = gateEl;
    gateEl = null;
    gateShown = false;
    // Keep blocking hit-testing briefly so the same tap doesn't hit hub/game buttons
    unlockBlockUntil = Date.now() + 450;
    el.classList.add('is-gone');
    setTimeout(() => el.remove(), 400);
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
    const swallow = (e) => {
      e.preventDefault();
      e.stopPropagation();
      e.stopImmediatePropagation();
    };
    // Capture on the gate so window kick / hub never see this tap
    ['pointerdown', 'pointerup', 'touchstart', 'touchend', 'mousedown', 'mouseup', 'click'].forEach((ev) => {
      gateEl.addEventListener(ev, swallow, true);
    });
    gateEl.addEventListener('click', (e) => {
      swallow(e);
      start(true);
      applyVol();
      hideGate();
    }, true);
    document.body.appendChild(gateEl);
  }

  function start(fromGesture) {
    if (muted) return;
    ensure();
    started = true;
    applyVol();
    if (suppressed) {
      syncButtons();
      return;
    }
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        hideGate();
        applyVol();
        persist(true);
        syncButtons();
      }).catch(() => showGate());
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
      persist(true);
      if (audio) {
        audio.pause();
        audio.volume = 0;
      }
      try { sessionStorage.setItem(PLAY_KEY, '0'); } catch (_) { /* ignore */ }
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

  function setSuppressed(on) {
    suppressed = !!on;
    if (!audio) ensure();
    if (suppressed) {
      persist(true);
      applyVol();
      if (audio && !audio.paused) audio.pause();
    } else if (!muted && started) {
      applyVol();
      const p = audio.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    } else {
      applyVol();
    }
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
    // Also sync buttons inside games iframe
    try {
      const frame = document.getElementById('games-frame');
      const doc = frame?.contentDocument;
      doc?.querySelectorAll('[data-bgm-toggle]').forEach((btn) => {
        btn.textContent = muted ? '🔇' : '🔊';
        btn.setAttribute('aria-label', muted ? 'ĮJUNGTI MUZIKĄ' : 'IŠJUNGTI MUZIKĄ');
        btn.classList.toggle('is-muted', muted);
      });
    } catch (_) { /* ignore */ }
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
      .bgm-unlock.is-gone { opacity: 0; } /* keep pointer-events until removed */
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
      .games-frame {
        position: fixed; inset: 0; z-index: 60;
        width: 100%; height: 100%;
        border: 0; background: #12082a;
      }
      .games-frame.is-hidden { display: none; }
      body.games-open .bgm-toggle { display: none; }
    `;
    document.head.appendChild(s);
  }

  function openGamesFrame(url) {
    injectGateStyles();
    tryUnlock();
    persist(true);
    let frame = document.getElementById('games-frame');
    if (!frame) {
      frame = document.createElement('iframe');
      frame.id = 'games-frame';
      frame.className = 'games-frame';
      frame.title = 'Žaidimai';
      frame.allow = 'autoplay';
      document.body.appendChild(frame);
    }
    frame.classList.remove('is-hidden');
    document.body.classList.add('games-open');
    if (!frame.src || !frame.src.includes('zaidimai')) {
      frame.src = url || 'zaidimai/';
    }
    try { history.pushState({ andrejaGames: 1 }, '', url || 'zaidimai/'); } catch (_) { /* ignore */ }
  }

  function closeGamesFrame() {
    const frame = document.getElementById('games-frame');
    if (frame) {
      frame.classList.add('is-hidden');
      // keep src so reopen is instant; optional clear:
      // frame.removeAttribute('src');
    }
    document.body.classList.remove('games-open');
    syncButtons();
    try {
      if (history.state && history.state.andrejaGames) history.back();
      else history.replaceState(null, '', './');
    } catch (_) { /* ignore */ }
  }

  function bindUi() {
    injectGateStyles();
    syncButtons();
    ensure();
    bindBackToHub();

    document.querySelectorAll('[data-bgm-toggle]').forEach((btn) => {
      if (btn.dataset.bgmBound) return;
      btn.dataset.bgmBound = '1';
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle();
      });
    });

    const kick = (e) => {
      if (muted) return;
      if (gateShown || gateEl) return; // gate handles its own unlock
      if (Date.now() < unlockBlockUntil) return;
      if (e?.target?.closest?.('.bgm-unlock')) return;
      tryUnlock();
    };
    ['pointerdown', 'touchstart', 'keydown'].forEach((ev) => {
      window.addEventListener(ev, kick, { passive: true, capture: true });
    });

    // Soft-open games so hub Audio keeps playing
    document.querySelectorAll('a.hub[href*="zaidimai"]').forEach((a) => {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (gateShown || gateEl || Date.now() < unlockBlockUntil) return;
        openGamesFrame(a.getAttribute('href') || 'zaidimai/');
      });
      a.addEventListener('pointerdown', (e) => {
        if (gateShown || gateEl || Date.now() < unlockBlockUntil) {
          e.preventDefault();
          e.stopPropagation();
        }
      }, true);
    });

    // Block stray taps right after unlock from hitting worlds / other UI
    window.addEventListener('click', (e) => {
      if (Date.now() < unlockBlockUntil || gateShown) {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
      }
    }, true);

    window.addEventListener('message', (ev) => {
      if (ev?.data?.type === 'andreja-close-games') closeGamesFrame();
    });

    window.addEventListener('popstate', () => {
      const frame = document.getElementById('games-frame');
      const open = frame && !frame.classList.contains('is-hidden');
      const wantGames = /zaidimai/i.test(location.pathname);
      if (wantGames && !open) openGamesFrame('zaidimai/');
      if (!wantGames && open) {
        frame.classList.add('is-hidden');
        document.body.classList.remove('games-open');
      }
    });

    window.addEventListener('pagehide', () => persist(true));
    clearInterval(saveTimer);
    saveTimer = setInterval(() => persist(false), 2000);

    const wantPlay = sessionStorage.getItem(PLAY_KEY) !== '0';
    if (!muted && wantPlay) {
      setTimeout(() => {
        start(false);
        setTimeout(() => {
          if (!muted && (!audio || audio.paused)) showGate();
        }, 450);
      }, 120);
    }

    document.addEventListener('visibilitychange', () => {
      if (document.hidden) {
        persist(true);
        // Don't pause while games iframe is open — user still "in app"
        if (document.body.classList.contains('games-open')) return;
        if (audio && !audio.paused) audio.pause();
      } else if (!muted && started) {
        tryUnlock();
      } else if (!muted) {
        start(false);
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
    setSuppressed,
    setPattern,
    syncButtons,
    persist,
    openGamesFrame,
    closeGamesFrame,
  };
})();
