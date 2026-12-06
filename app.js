(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isCoarse = window.matchMedia('(pointer: coarse)').matches;
  const canvas = document.getElementById('stars');
  const fairiesRoot = document.getElementById('fairies');
  const worlds = [...document.querySelectorAll('.world')];
  const toast = document.getElementById('toast');
  const orbitField = document.getElementById('orbit-field');

  let toastTimer = 0;
  let running = true;

  /* ——— Stars ——— */
  const ctx = canvas.getContext('2d', { alpha: true });
  const stars = [];
  let W = 0;
  let H = 0;

  function resizeStars() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth;
    H = window.innerHeight;
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    canvas.style.width = W + 'px';
    canvas.style.height = H + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    stars.length = 0;
    const density = isCoarse ? 14000 : 7500;
    const count = Math.floor((W * H) / density);
    for (let i = 0; i < count; i++) {
      stars.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: Math.random() * 1.4 + 0.2,
        base: Math.random() * 0.5 + 0.2,
        speed: Math.random() * 1.6 + 0.35,
        phase: Math.random() * Math.PI * 2,
        violet: Math.random() > 0.75,
      });
    }
  }

  function drawStars(t) {
    ctx.clearRect(0, 0, W, H);
    for (const s of stars) {
      const tw = reduceMotion ? 1 : 0.4 + 0.6 * (0.5 + 0.5 * Math.sin(t * 0.001 * s.speed + s.phase));
      ctx.beginPath();
      ctx.fillStyle = s.violet
        ? `rgba(216,180,254,${s.base * tw})`
        : `rgba(255,250,245,${s.base * tw})`;
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* ——— Fairies ——— */
  const fairies = [];

  function spawnFairies() {
    fairiesRoot.innerHTML = '';
    fairies.length = 0;
    const n = isCoarse ? 4 : 7;
    for (let i = 0; i < n; i++) {
      const el = document.createElement('span');
      el.className = 'fairy';
      fairiesRoot.appendChild(el);
      fairies.push({
        el,
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight * 0.55 + 40,
        a: Math.random() * Math.PI * 2,
        turn: (Math.random() - 0.5) * 0.018,
        speed: 0.3 + Math.random() * 0.45,
        bob: Math.random() * Math.PI * 2,
        bobSpeed: 0.7 + Math.random(),
        scale: 0.75 + Math.random() * 0.55,
      });
    }
  }

  function stepFairies(dt) {
    if (reduceMotion) return;
    const maxX = window.innerWidth;
    const maxY = window.innerHeight * 0.72;
    for (const f of fairies) {
      f.a += f.turn;
      f.bob += f.bobSpeed * dt;
      f.x += Math.cos(f.a) * f.speed * dt * 55;
      f.y += Math.sin(f.a) * f.speed * dt * 35 + Math.sin(f.bob) * 0.12;
      if (f.x < -30) f.x = maxX + 10;
      if (f.x > maxX + 30) f.x = -10;
      if (f.y < 20) f.y = maxY;
      if (f.y > maxY) f.y = 30;
      f.el.style.transform = `translate3d(${f.x}px,${f.y}px,0) scale(${f.scale})`;
      f.el.style.opacity = String(0.5 + 0.5 * (0.5 + 0.5 * Math.sin(f.bob)));
    }
  }

  /* ——— Worlds ——— */
  function ringsForWidth() {
    const mobile = window.innerWidth < 820;
    // Keep planets inside the field (leave room for labels ~0.06)
    if (mobile) {
      return [
        { rx: 0.26, ry: 0.24 },
        { rx: 0.32, ry: 0.29 },
        { rx: 0.38, ry: 0.34 },
        { rx: 0.44, ry: 0.39 },
        { rx: 0.50, ry: 0.44 },
        { rx: 0.35, ry: 0.32 },
      ];
    }
    return [
      { rx: 0.24, ry: 0.21 },
      { rx: 0.30, ry: 0.26 },
      { rx: 0.36, ry: 0.31 },
      { rx: 0.42, ry: 0.36 },
      { rx: 0.48, ry: 0.41 },
      { rx: 0.33, ry: 0.28 },
    ];
  }

  let RING = ringsForWidth();
  const ORBIT_PERIOD = 72;
  const BASE_SPEED = (Math.PI * 2) / ORBIT_PERIOD;
  let systemAngle = -Math.PI / 2;

  const worldState = worlds.map((el, i) => ({
    el,
    offset: (i / worlds.length) * Math.PI * 2,
    angle: 0,
  }));

  function syncRings() {
    RING = ringsForWidth();
    worldState.forEach((w, i) => {
      w.rx = RING[i].rx;
      w.ry = RING[i].ry;
    });
  }
  syncRings();

  function normalizeAngle(a) {
    const t = a % (Math.PI * 2);
    return t < 0 ? t + Math.PI * 2 : t;
  }

  function placeWorlds() {
    const size = orbitField.clientWidth || 1;
    const cx = size / 2;
    const cy = size / 2;
    const half = worldState[0]?.el.offsetWidth / 2 || 36;

    for (const w of worldState) {
      w.angle = normalizeAngle(systemAngle + w.offset);
      const x = cx + Math.cos(w.angle) * w.rx * size;
      const y = cy + Math.sin(w.angle) * w.ry * size;
      const depth = (Math.sin(w.angle) + 1) * 0.5;
      const scale = 0.92 + depth * 0.1;
      w.el.style.transform = `translate3d(${x - half}px, ${y - half}px, 0) scale(${scale})`;
      w.el.style.zIndex = String(8 + Math.round(depth * 12));
    }
  }

  function stepWorlds(dt) {
    if (!reduceMotion) systemAngle = normalizeAngle(systemAngle + BASE_SPEED * dt);
    placeWorlds();
  }

  let last = performance.now();
  function frame(now) {
    if (!running) {
      requestAnimationFrame(frame);
      return;
    }
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    drawStars(now);
    stepFairies(dt);
    stepWorlds(dt);
    requestAnimationFrame(frame);
  }

  resizeStars();
  spawnFairies();
  placeWorlds();
  requestAnimationFrame(frame);

  let resizeTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      syncRings();
      resizeStars();
      spawnFairies();
      placeWorlds();
    }, 120);
  });

  document.addEventListener('visibilitychange', () => {
    running = document.visibilityState === 'visible';
    last = performance.now();
  });

  function showToast(msg) {
    toast.hidden = false;
    toast.textContent = msg;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { toast.hidden = true; }, 2000);
  }

  function onWorldActivate(e) {
    e.preventDefault();
    e.stopPropagation();
    try { window.AndrejaBgm?.tryUnlock?.(); } catch (_) { /* ignore */ }
    showToast('Šis pasaulis dar miega. Greitai atsibus.');
  }

  worlds.forEach((el) => {
    el.addEventListener('pointerup', onWorldActivate);
  });

  document.querySelector('.hub')?.addEventListener('pointerdown', () => {
    try { window.AndrejaBgm?.tryUnlock?.(); } catch (_) { /* ignore */ }
  }, { passive: true });
})();
