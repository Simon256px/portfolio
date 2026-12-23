// Titre « SIMON COURTOIS » en particules interactives :
// - Survol : souffle sur les particules
// - 1er clic : trou noir INVISIBLE (vide gravitationnel pur, aucun rendu) qui aspire titre + lignes de courant (window.__blackHole)
//   pendant que la page noircit de plus en plus vite (courbe u^2.5 + vide radial noir) jusqu'au noir total #000
// - 2e clic n'importe où (ou Échap, ou fin du noir total) : Big Bang = éclair de lumière blanche qui envahit 100 % de l'écran,
//   palier, puis dissolution en douceur qui restitue la page (le titre se recompose depuis la lumière)
export function initTitleParticles(cv) {
  const wrap = cv.parentElement, ctx = cv.getContext("2d");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const PAL = [[2, 132, 198], [26, 98, 156], [162, 87, 136], [216, 65, 34], [81, 33, 49]];
  const STOPS = [0, 0.3, 0.55, 0.8, 1];
  const PAD = 160;
  const sprites = {}, mouse = { x: -1e5, y: -1e5 };
  let parts = [], W = 0, H = 0, dpr = 1, raf = 0, t = 0, roT = 0, lastNow = 0;

  // Durées (secondes)
  const BLACK_T = 4.2;   // du 1er clic au noir total
  const BLACK_HOLD = 2.6; // attente maximale dans le noir total avant Big Bang automatique
  const MIN_GAP = 0.35;  // anti double-clic accidentel
  const BLOOM_T = 0.38;  // la lumière envahit l'écran
  const HOLD_T = 0.3;    // palier de blanc pur
  const FADE_T = 1.6;    // dissolution + restitution

  // Overlay 2D plein écran : voile noir croissant, puis lumière du Big Bang (aucun rendu du trou noir lui-même)
  const bhCanvas = document.createElement("canvas");
  bhCanvas.setAttribute("aria-hidden", "true");
  Object.assign(bhCanvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "9000",
    display: "none",
  });
  document.body.appendChild(bhCanvas);
  const bhCtx = bhCanvas.getContext("2d");
  let bhW = 0, bhH = 0, bhDpr = 1;

  // Phases : "idle" | "growing" | "bigbang" | "reassemble"
  const bh = {
    active: false,
    phase: "idle",
    x: 0,
    y: 0,
    r: 0,
    phaseT: 0,
    u: 0,
    black: 0,
    reset: false,
  };
  window.__blackHole = bh;

  let explodedEls = [];
  const SITE_SELECTORS = [".site-header", ".hero-top", ".hint", ".avail", ".scroll-cue", ".hero-latest", ".home-projects", ".home-journal", ".site-footer"];

  const resizeBh = () => {
    bhDpr = Math.min(2, window.devicePixelRatio || 1);
    bhW = bhCanvas.width = Math.max(4, (window.innerWidth * bhDpr) | 0);
    bhH = bhCanvas.height = Math.max(4, (window.innerHeight * bhDpr) | 0);
  };
  resizeBh();

  const lerp = (a, b, u) => a + (b - a) * u;
  const colU = (u) => {
    u = Math.min(1, Math.max(0, u));
    let i = 1;
    while (STOPS[i] < u) i++;
    const a = PAL[i - 1], b = PAL[i], k = (u - STOPS[i - 1]) / (STOPS[i] - STOPS[i - 1]);
    return [lerp(a[0], b[0], k) | 0, lerp(a[1], b[1], k) | 0, lerp(a[2], b[2], k) | 0];
  };
  const sprite = (rgb, r) => {
    const key = rgb.join() + "|" + r;
    let s = sprites[key];
    if (s) return s;
    s = document.createElement("canvas");
    const d = Math.ceil(r * 2) + 2;
    s.width = s.height = d;
    const c = s.getContext("2d");
    c.fillStyle = "rgb(" + rgb.join() + ")";
    c.beginPath();
    c.arc(d / 2, d / 2, r, 0, 6.2832);
    c.fill();
    return sprites[key] = s;
  };

  const build = () => {
    const rct = wrap.getBoundingClientRect();
    if (rct.width < 60) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    const padPx = (PAD * dpr) | 0;
    const innerW = (rct.width * dpr) | 0;
    const innerH = (rct.height * dpr) | 0;
    W = cv.width = innerW + padPx * 2;
    H = cv.height = innerH + padPx * 2;
    const off = document.createElement("canvas");
    off.width = innerW;
    off.height = innerH;
    const oc = off.getContext("2d", { willReadFrequently: true });
    const font = (s) => "900 " + s + 'px "Helvetica Neue", Helvetica, Arial, sans-serif';
    oc.font = font(100);
    const fs = Math.min(100 * (innerW * 0.94) / oc.measureText("COURTOIS").width, innerH * 0.42);
    oc.font = font(fs);
    oc.textAlign = "center";
    const hL = fs * 0.72, gapL = fs * 0.18, y0 = (innerH - (hL * 2 + gapL)) / 2 + hL;
    oc.fillStyle = "#fff";
    oc.fillText("SIMON", innerW / 2, y0);
    oc.fillText("COURTOIS", innerW / 2, y0 + hL + gapL);
    const px = oc.getImageData(0, 0, innerW, innerH).data;
    const gap = Math.max(3, Math.round(fs / 34));
    parts = [];
    for (let y = 0; y < innerH; y += gap) {
      for (let x = 0; x < innerW; x += gap) {
        if (px[(y * innerW + x) * 4 + 3] < 140) continue;
        const u = Math.round((x / innerW + (Math.random() - 0.5) * 0.13) * 22) / 22;
        let rgb = Math.random() < 0.055 ? PAL[(Math.random() * PAL.length) | 0] : colU(u);
        const v = [0.82, 1, 1.2][(Math.random() * 3) | 0];
        rgb = [Math.min(255, (rgb[0] * v) | 0), Math.min(255, (rgb[1] * v) | 0), Math.min(255, (rgb[2] * v) | 0)];
        const r = Math.max(1, Math.round(gap * (0.3 + Math.random() * 0.26) * 2) / 2);
        parts.push({
          hx: padPx + x + (Math.random() - 0.5) * gap * 0.8,
          hy: padPx + y + (Math.random() - 0.5) * gap * 0.8,
          x: padPx + Math.random() * innerW,
          y: padPx + Math.random() * innerH,
          vx: 0,
          vy: 0,
          ph: Math.random() * 6.28,
          swallowed: false,
          s: sprite(rgb, r),
        });
      }
    }
    if (reduced) {
      for (const p of parts) { p.x = p.hx; p.y = p.hy; }
      drawOnce();
    }
  };

  const drawOnce = () => {
    ctx.clearRect(0, 0, W, H);
    for (const p of parts) ctx.drawImage(p.s, p.x - p.s.width / 2, p.y - p.s.height / 2);
  };

  // Restitution : au pic de lumière, la page est remise à zéro sous le blanc (invisible pour l'utilisateur)
  const prepareRestitution = () => {
    explodedEls = [];
    for (const sel of SITE_SELECTORS) {
      const el = document.querySelector(sel);
      if (!el) continue;
      el.style.willChange = "transform, opacity, filter";
      el.style.transition = "none";
      el.style.transform = "translate3d(0, 14px, 0) scale(0.975)";
      el.style.opacity = "0";
      el.style.filter = "blur(10px)";
      explodedEls.push(el);
    }
    void document.body.offsetWidth;
    // Le titre en particules se recompose depuis la lumière
    for (const p of parts) {
      p.swallowed = false;
      const a = Math.random() * Math.PI * 2;
      const d = (30 + Math.random() * 150) * dpr;
      p.x = p.hx + Math.cos(a) * d;
      p.y = p.hy + Math.sin(a) * d;
      p.vx = 0;
      p.vy = 0;
    }
  };

  const restoreSite = () => {
    for (const el of explodedEls) {
      el.style.transition = "transform 1.5s cubic-bezier(0.16, 1, 0.3, 1), opacity 1.2s ease-out, filter 1.2s ease-out";
      el.style.transform = "translate3d(0, 0, 0) scale(1)";
      el.style.opacity = "1";
      el.style.filter = "blur(0px)";
    }
  };

  const clearSiteInline = () => {
    for (const el of explodedEls) {
      el.style.transition = "";
      el.style.transform = "";
      el.style.opacity = "";
      el.style.filter = "";
      el.style.willChange = "";
    }
    explodedEls = [];
  };

  const goIdle = () => {
    bh.phase = "idle";
    bh.active = false;
    bh.r = 0;
    bh.u = 0;
    bh.black = 0;
    bh.phaseT = 0;
    bh.reset = false;
    clearSiteInline();
    bhCtx.clearRect(0, 0, bhW, bhH);
    bhCanvas.style.display = "none";
    bhCanvas.style.pointerEvents = "none";
  };

  const triggerBigBang = () => {
    if (bh.phase !== "growing") return;
    bh.phase = "bigbang";
    bh.active = false;
    bh.phaseT = 0;
    bh.reset = false;
    bhCanvas.style.pointerEvents = "auto";
  };

  const drawBlackout = () => {
    const diag = Math.hypot(bhW, bhH);
    const u = bh.u;
    const cx = bh.x * bhDpr, cy = bh.y * bhDpr;
    bhCtx.clearRect(0, 0, bhW, bhH);
    if (u >= 1) {
      bhCtx.fillStyle = "#000";
      bhCtx.fillRect(0, 0, bhW, bhH);
      return;
    }
    // Voile global : u^2.5 -> discret au début, puis de plus en plus vite
    bhCtx.fillStyle = "rgba(0,0,0," + bh.black.toFixed(4) + ")";
    bhCtx.fillRect(0, 0, bhW, bhH);
    // Vide radial noir qui s'étend depuis le point de clic (invisible : seulement du noir)
    const Rv = diag * 1.08 * Math.pow(u, 1.6);
    if (Rv > 2) {
      const a = Math.min(1, Math.pow(u, 1.3) * 1.15);
      const g = bhCtx.createRadialGradient(cx, cy, 0, cx, cy, Rv);
      g.addColorStop(0, "rgba(0,0,0," + a.toFixed(3) + ")");
      g.addColorStop(0.7, "rgba(0,0,0," + a.toFixed(3) + ")");
      g.addColorStop(1, "rgba(0,0,0,0)");
      bhCtx.fillStyle = g;
      bhCtx.fillRect(0, 0, bhW, bhH);
    }
  };

  const drawOverlay = (dtSec) => {
    if (bh.phase === "idle") return;
    bh.phaseT += dtSec;
    const diag = Math.hypot(bhW, bhH);
    const cx = bh.x * bhDpr, cy = bh.y * bhDpr;

    if (bh.phase === "growing") {
      bhCanvas.style.display = "block";
      bhCanvas.style.pointerEvents = "auto";
      const u = Math.min(1, bh.phaseT / BLACK_T);
      bh.u = u;
      bh.black = Math.pow(u, 2.5);
      // Le vide (invisible) grossit lui aussi en accélérant : il attire de plus en plus fort titre et lignes de courant
      const maxR = Math.hypot(window.innerWidth, window.innerHeight) * 0.34;
      bh.r = 12 + maxR * u * u;
      drawBlackout();
      if (bh.phaseT >= BLACK_T + BLACK_HOLD) triggerBigBang();
      return;
    }

    if (bh.phase === "bigbang") {
      const T = bh.phaseT;
      if (T < BLOOM_T) {
        // Base : le noir tel qu'il était au moment du clic, puis la lumière éclot depuis la singularité
        bhCtx.clearRect(0, 0, bhW, bhH);
        bhCtx.fillStyle = bh.u >= 1 ? "#000" : "rgba(0,0,0," + bh.black.toFixed(4) + ")";
        bhCtx.fillRect(0, 0, bhW, bhH);
        const s = T / BLOOM_T;
        const e = 1 - Math.pow(1 - s, 3);
        const R = diag * 1.25 * e + 4;
        const g = bhCtx.createRadialGradient(cx, cy, 0, cx, cy, R);
        g.addColorStop(0, "rgba(255,255,255,1)");
        g.addColorStop(0.62, "rgba(255,253,247,1)");
        g.addColorStop(0.86, "rgba(255,244,224,0.85)");
        g.addColorStop(1, "rgba(255,236,206,0)");
        bhCtx.fillStyle = g;
        bhCtx.fillRect(0, 0, bhW, bhH);
        // Onde de choc lumineuse au bord
        bhCtx.strokeStyle = "rgba(255,255,255," + (0.8 * (1 - s)).toFixed(3) + ")";
        bhCtx.lineWidth = (2 + 8 * (1 - s)) * bhDpr;
        bhCtx.beginPath();
        bhCtx.arc(cx, cy, R * 0.9, 0, Math.PI * 2);
        bhCtx.stroke();
        return;
      }
      // Blanc pur plein écran : on remet la page à zéro dessous (une seule fois)
      if (!bh.reset) {
        bh.reset = true;
        bhCtx.fillStyle = "#FFFFFF";
        bhCtx.fillRect(0, 0, bhW, bhH);
        prepareRestitution();
      }
      if (T >= BLOOM_T + HOLD_T) {
        bh.phase = "reassemble";
        bh.phaseT = 0;
        restoreSite();
      }
      return;
    }

    // "reassemble" : dissolution douce de la lumière (ease-out) -> la page réapparaît
    bhCanvas.style.pointerEvents = "none";
    const s = Math.min(1, bh.phaseT / FADE_T);
    if (s >= 1) { goIdle(); return; }
    const a = Math.pow(1 - s, 3);
    bhCtx.clearRect(0, 0, bhW, bhH);
    const g = bhCtx.createRadialGradient(cx, cy, 0, cx, cy, diag * 0.8);
    g.addColorStop(0, "rgba(255,255,255," + Math.min(1, a * 1.2).toFixed(3) + ")");
    g.addColorStop(1, "rgba(255,252,244," + a.toFixed(3) + ")");
    bhCtx.fillStyle = g;
    bhCtx.fillRect(0, 0, bhW, bhH);
  };

  const step = (now = performance.now()) => {
    raf = requestAnimationFrame(step);
    const dtSec = lastNow ? Math.min(0.05, Math.max(0.001, (now - lastNow) / 1000)) : 0.016;
    lastNow = now;
    t += dtSec;

    drawOverlay(dtSec);

    ctx.clearRect(0, 0, W, H);
    const R = 115 * dpr, R2 = R * R;

    let bhLx = 0, bhLy = 0, bhLr = 0, bhInf = 0;
    const bhPulling = bh.phase === "growing" && bh.r > 1;
    const boost = 1 + 3 * bh.u * bh.u;
    if (bhPulling) {
      const rect = cv.getBoundingClientRect();
      const sx = W / Math.max(1, rect.width);
      const sy = H / Math.max(1, rect.height);
      bhLx = (bh.x - rect.left) * sx;
      bhLy = (bh.y - rect.top) * sy;
      bhLr = bh.r * sx;
      bhInf = Math.max(bhLr * 7.0, 380 * dpr);
    }

    for (const p of parts) {
      if (p.swallowed) continue;

      const returnK = bh.phase === "bigbang" ? 0.0015 : bh.phase === "reassemble" ? 0.014 : (bhPulling ? 0.012 : 0.036);
      p.vx += (p.hx - p.x) * returnK + Math.sin(t * 1.6 + p.ph) * 0.05 * dpr;
      p.vy += (p.hy - p.y) * returnK + Math.cos(t * 1.2 + p.ph * 1.7) * 0.045 * dpr;

      if (bhPulling) {
        const dx = bhLx - p.x;
        const dy = bhLy - p.y;
        const d = Math.hypot(dx, dy) || 1;
        if (d < bhLr * 0.94) {
          p.swallowed = true;
          continue;
        }
        if (d < bhInf) {
          const u = 1 - d / bhInf;
          const pull = (0.65 + u * u * 5.6) * dpr * boost;
          const nx = dx / d;
          const ny = dy / d;
          p.vx += (nx * 1.05 - ny * 0.72) * pull;
          p.vy += (ny * 1.05 + nx * 0.72) * pull;
        }
      } else if (bh.phase === "idle") {
        const dx = p.x - mouse.x, dy = p.y - mouse.y, d2 = dx * dx + dy * dy;
        if (d2 < R2) {
          const d = Math.sqrt(d2) || 1, f = (1 - d / R) * 3.6 * dpr;
          p.vx += dx / d * f;
          p.vy += dy / d * f;
        }
      }

      const damp = bh.phase === "reassemble" ? 0.9 : 0.865;
      p.vx *= damp;
      p.vy *= damp;
      p.x += p.vx;
      p.y += p.vy;
      ctx.drawImage(p.s, p.x - p.s.width / 2, p.y - p.s.height / 2);
    }
  };

  const toLocal = (e) => {
    const r = cv.getBoundingClientRect();
    mouse.x = (e.clientX - r.left) * (W / r.width);
    mouse.y = (e.clientY - r.top) * (H / r.height);
  };
  const onMove = (e) => toLocal(e);
  const onLeave = () => { mouse.x = -1e5; mouse.y = -1e5; };

  const onWrapDown = (e) => {
    if (reduced) return;
    toLocal(e);
    if (bh.phase === "idle") {
      e.stopPropagation();
      bh.active = true;
      bh.phase = "growing";
      bh.x = e.clientX;
      bh.y = e.clientY;
      bh.r = 12;
      bh.phaseT = 0;
      bh.u = 0;
      bh.black = 0;
      bhCanvas.style.display = "block";
      bhCanvas.style.pointerEvents = "auto";
    }
  };

  // 2e clic n'importe où : l'overlay plein écran capte le clic pendant le noir
  const onWindowDown = (e) => {
    if (reduced || bh.phase !== "growing" || bh.phaseT < MIN_GAP) return;
    triggerBigBang();
  };

  const onKey = (e) => {
    if (e.key === "Escape" && bh.phase === "growing") triggerBigBang();
  };

  wrap.addEventListener("pointermove", onMove);
  wrap.addEventListener("pointerleave", onLeave);
  wrap.addEventListener("pointerdown", onWrapDown);
  window.addEventListener("pointerdown", onWindowDown);
  window.addEventListener("keydown", onKey);
  window.addEventListener("resize", resizeBh);

  const onVis = () => {
    if (reduced) return;
    if (document.hidden) { cancelAnimationFrame(raf); raf = 0; lastNow = 0; }
    else if (!raf) { lastNow = 0; raf = requestAnimationFrame(step); }
  };
  document.addEventListener("visibilitychange", onVis);
  const ro = new ResizeObserver(() => {
    clearTimeout(roT);
    roT = setTimeout(build, 140);
  });
  ro.observe(wrap);
  build();
  if (!reduced) raf = requestAnimationFrame(step);

  return () => {
    cancelAnimationFrame(raf);
    clearTimeout(roT);
    ro.disconnect();
    clearSiteInline();
    bhCanvas.remove();
    window.__blackHole = null;
    document.removeEventListener("visibilitychange", onVis);
    window.removeEventListener("pointerdown", onWindowDown);
    window.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", resizeBh);
    wrap.removeEventListener("pointermove", onMove);
    wrap.removeEventListener("pointerleave", onLeave);
    wrap.removeEventListener("pointerdown", onWrapDown);
  };
}
