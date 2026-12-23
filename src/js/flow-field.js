// Fond animé météo synoptique — flux géostrophique (anticyclones / dépression)
// + poches de couleur aléatoires (« fronts ») + puits gravitationnel du trou noir (window.__blackHole).
// Rendu net haute résolution sans flou, indépendant du taux de rafraîchissement (delta-time).
export function createFlowField(canvas, opts = {}) {
  const o = Object.assign({ speed: 1, opacity: 0.9, density: 1 }, opts);
  const ctx = canvas.getContext('2d', { alpha: false });
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const BASE = [
    [16, 62, 108],   // bleu profond
    [28, 114, 176],  // bleu océan
    [76, 182, 232],  // cyan clair
  ];

  const POCKET_COLORS = [
    [216, 65, 34],   // corail #D84122
    [162, 87, 136],  // prune #A25788
    [56, 189, 248],  // cyan lumineux #38BDF8
  ];

  const mixRgb = (a, b, f) => [
    (a[0] + (b[0] - a[0]) * f) | 0,
    (a[1] + (b[1] - a[1]) * f) | 0,
    (a[2] + (b[2] - a[2]) * f) | 0,
  ];
  const samplePal = (pal, u) => {
    const c = Math.max(0, Math.min(1, u)) * (pal.length - 1);
    const i = Math.min(pal.length - 2, c | 0);
    return mixRgb(pal[i], pal[i + 1], c - i);
  };

  const CENTERS = [
    { bx: 0.25, by: 0.42, sign:  1.0, str: 1.15, rad: 0.35, fx: 0.045, fy: 0.032, ph: 0.4 },
    { bx: 0.78, by: 0.32, sign: -1.0, str: 0.98, rad: 0.32, fx: 0.036, fy: 0.048, ph: 2.3 },
    { bx: 0.62, by: 0.80, sign:  1.0, str: 0.82, rad: 0.33, fx: 0.030, fy: 0.038, ph: 4.5 },
  ];

  let W = 0, H = 0, dpr = 1, raf = 0, lastNow = 0, t = 14.0, parts = [], pockets = [], dead = false;
  const rnd = Math.random;

  function spawnParticle(p) {
    p.x = rnd() * W;
    p.y = rnd() * H;
    p.age = 0;
    p.maxAge = 95 + rnd() * 145;
    return p;
  }

  function spawnEdgeParticle(p) {
    const edge = (rnd() * 4) | 0;
    if (edge === 0) { p.x = rnd() * W; p.y = 2; }
    else if (edge === 1) { p.x = W - 2; p.y = rnd() * H; }
    else if (edge === 2) { p.x = rnd() * W; p.y = H - 2; }
    else { p.x = 2; p.y = rnd() * H; }
    p.age = 0;
    p.maxAge = 110 + rnd() * 160;
    return p;
  }

  function spawnPocket(pk, colorIdx) {
    const minD = Math.min(W, H) || 600;
    const ang = rnd() * Math.PI * 2;
    const drift = (6 + rnd() * 8) * dpr;
    pk.x = (0.12 + rnd() * 0.76) * W;
    pk.y = (0.12 + rnd() * 0.76) * H;
    pk.vx = Math.cos(ang) * drift;
    pk.vy = Math.sin(ang) * drift;
    pk.rad = (0.19 + rnd() * 0.11) * minD;
    pk.inv2R2 = 1 / (2 * pk.rad * pk.rad);
    pk.age = 0;
    pk.life = 15 + rnd() * 10;
    pk.color = POCKET_COLORS[colorIdx % POCKET_COLORS.length];
    pk.colorIdx = colorIdx;
    return pk;
  }

  function initPockets() {
    pockets = [];
    for (let i = 0; i < POCKET_COLORS.length; i++) {
      const pk = spawnPocket({}, i);
      pk.age = (i / POCKET_COLORS.length) * pk.life;
      pockets.push(pk);
    }
  }

  function updatePockets(dtSec) {
    for (let i = 0; i < pockets.length; i++) {
      const pk = pockets[i];
      pk.age += dtSec;
      pk.x += pk.vx * dtSec;
      pk.y += pk.vy * dtSec;
      if (pk.age >= pk.life) {
        spawnPocket(pk, pk.colorIdx);
      }
      const u = pk.age / pk.life;
      pk.env = Math.pow(Math.sin(u * Math.PI), 0.85);
    }
  }

  function resize() {
    const r = canvas.getBoundingClientRect();
    dpr = Math.min(1.5, window.devicePixelRatio || 1);
    const w = Math.max(4, (r.width * dpr) | 0);
    const h = Math.max(4, (r.height * dpr) | 0);
    if (Math.abs(w - W) < 4 && Math.abs(h - H) < 4) return;
    W = canvas.width = w;
    H = canvas.height = h;
    parts = [];
    const n = Math.min(1150, Math.max(360, (((r.width * r.height) / 1450) * o.density) | 0));
    for (let i = 0; i < n; i++) {
      const p = spawnParticle({ x: 0, y: 0, age: 0, maxAge: 120 });
      p.age = rnd() * p.maxAge;
      parts.push(p);
    }
    initPockets();
    ctx.fillStyle = '#0A0A0C';
    ctx.fillRect(0, 0, W, H);
    warmup();
  }

  function applyStyle() {
    canvas.style.filter = 'none';
    canvas.style.opacity = Math.min(0.9, +(o.opacity * 0.94).toFixed(2));
  }

  const v = { x: 0, y: 0, spd: 0, bhPull: 0 };
  const cpos = CENTERS.map(() => ({ x: 0, y: 0, r2: 1, r: 1 }));
  const bhLocal = { active: false, x: 0, y: 0, r: 0, inf: 0 };

  function syncBlackHole() {
    const bh = window.__blackHole;
    if (!bh || !bh.active || bh.r < 1) {
      bhLocal.active = false;
      return;
    }
    const rect = canvas.getBoundingClientRect();
    bhLocal.active = true;
    bhLocal.x = (bh.x - rect.left) * (W / Math.max(1, rect.width));
    bhLocal.y = (bh.y - rect.top) * (H / Math.max(1, rect.height));
    bhLocal.r = bh.r * (W / Math.max(1, rect.width));
    bhLocal.inf = Math.max(bhLocal.r * 5.2, 220 * dpr);
  }

  function updateCenters() {
    const minD = Math.min(W, H);
    for (let i = 0; i < CENTERS.length; i++) {
      const c = CENTERS[i];
      cpos[i].x = (c.bx + 0.065 * Math.sin(t * c.fx + c.ph)) * W;
      cpos[i].y = (c.by + 0.055 * Math.cos(t * c.fy + c.ph * 1.3)) * H;
      const rad = c.rad * minD;
      cpos[i].r = rad;
      cpos[i].r2 = rad * rad;
    }
  }

  function field(x, y) {
    let vx = 0.28 + 0.14 * Math.sin((y / H) * Math.PI * 2 + t * 0.12);
    let vy = 0.08 * Math.cos((x / W) * Math.PI * 2 - t * 0.09);

    for (let i = 0; i < CENTERS.length; i++) {
      const c = CENTERS[i];
      const cp = cpos[i];
      const dx = x - cp.x;
      const dy = y - cp.y;
      const d2 = dx * dx + dy * dy;
      const env = Math.exp(-d2 / (cp.r2 * 1.45));
      const invR = 1 / (Math.sqrt(d2) + cp.r * 0.22);
      const mag = c.sign * c.str * env * invR * cp.r * 0.95;
      vx += (-dy * mag + dx * mag * 0.08 * c.sign) / cp.r;
      vy += ( dx * mag + dy * mag * 0.08 * c.sign) / cp.r;
    }

    v.bhPull = 0;
    if (bhLocal.active) {
      const dx = bhLocal.x - x;
      const dy = bhLocal.y - y;
      const d = Math.hypot(dx, dy) || 1;
      if (d < bhLocal.inf) {
        const u = 1 - d / bhLocal.inf;
        const pull = u * u * (3.6 + (bhLocal.r / (120 * dpr)) * 2.4);
        const nx = dx / d;
        const ny = dy / d;
        // Aspiration radiale + rotation orbitale d'accrétion
        vx += (nx * 1.15 - ny * 0.95) * pull;
        vy += (ny * 1.15 + nx * 0.95) * pull;
        v.bhPull = Math.min(1, u * 1.35);
      }
    }

    v.x = vx;
    v.y = vy;
    v.spd = Math.hypot(vx, vy);
  }

  function stepAll(dtScale = 1) {
    const dt = Math.min(2.2, dtScale);
    const dtSec = dt / 60;
    t += 0.014 * o.speed * dt;
    updateCenters();
    updatePockets(dtSec);
    syncBlackHole();

    const fade = Math.min(0.11, 0.036 * dt);
    ctx.fillStyle = `rgba(10,10,12,${fade.toFixed(4)})`;
    ctx.fillRect(0, 0, W, H);

    ctx.lineCap = 'round';
    const baseW = 1.05 * dpr;
    const stepK = 1.15 * dpr * o.speed * dt;

    for (let i = 0; i < parts.length; i++) {
      const p = parts[i];
      field(p.x, p.y);
      const nx = p.x + v.x * stepK;
      const ny = p.y + v.y * stepK;
      p.age += dt;

      if (bhLocal.active) {
        const dBh = Math.hypot(nx - bhLocal.x, ny - bhLocal.y);
        if (dBh < bhLocal.r * 0.96) {
          spawnEdgeParticle(p);
          continue;
        }
      }

      if (p.age > p.maxAge || nx < -10 || nx > W + 10 || ny < -10 || ny > H + 10) {
        spawnParticle(p);
        continue;
      }

      const lifeU = p.age / p.maxAge;
      const envA = Math.sin(lifeU * Math.PI);
      const speedU = Math.min(1, v.spd / 1.45);
      let rgb = samplePal(BASE, speedU);

      let boost = 0;
      for (let j = 0; j < pockets.length; j++) {
        const pk = pockets[j];
        if (pk.env < 0.01) continue;
        const dx = p.x - pk.x;
        const dy = p.y - pk.y;
        const w = Math.exp(-(dx * dx + dy * dy) * pk.inv2R2) * pk.env;
        if (w > 0.015) {
          const mixF = Math.min(0.92, w * 0.95);
          rgb = mixRgb(rgb, pk.color, mixF);
          if (w > boost) boost = w;
        }
      }

      // Effet Doppler / échauffement des filets proches de l'horizon des événements
      if (v.bhPull > 0.08) {
        rgb = mixRgb(rgb, [232, 92, 52], Math.min(0.9, v.bhPull * 0.85));
        if (v.bhPull > boost) boost = v.bhPull;
      }

      const alpha = (0.16 + speedU * 0.40 + boost * 0.26) * envA;
      ctx.lineWidth = boost > 0.05 ? baseW * (1 + boost * 0.35) : baseW;
      ctx.strokeStyle = `rgba(${rgb[0]},${rgb[1]},${rgb[2]},${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(nx, ny);
      ctx.stroke();

      p.x = nx;
      p.y = ny;
    }
  }

  function warmup() {
    for (let i = 0; i < 85; i++) stepAll(1);
  }

  function loop(now) {
    raf = requestAnimationFrame(loop);
    if (!lastNow) lastNow = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000));
    lastNow = now;
    stepAll(dt * 60);
  }

  function start() {
    if (dead || reduced) return;
    cancelAnimationFrame(raf);
    lastNow = 0;
    raf = requestAnimationFrame(loop);
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; lastNow = 0; }
  const onVis = () => { document.hidden ? stop() : start(); };
  document.addEventListener('visibilitychange', onVis);
  const ro = new ResizeObserver(() => resize());
  ro.observe(canvas);
  resize();
  applyStyle();
  start();

  return {
    set(k, val) { o[k] = val; if (k === 'opacity') applyStyle(); },
    destroy() { dead = true; stop(); ro.disconnect(); document.removeEventListener('visibilitychange', onVis); },
  };
}
