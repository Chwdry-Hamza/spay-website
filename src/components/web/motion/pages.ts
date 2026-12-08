import { $, $$, SCROLL_OPTS, clamp, eio, eo, frameDt, reducedMotion, scaleVar, type Cleanup } from "./util";

/**
 * `_initAboutHero` — the pinned hero on About, Card, Blogs and Contact: the
 * headline, then a photo that opens from an inset frame to full screen.
 * The artboards differ only in the starting frame:
 *  - "about":   a wide frame under the headline; the photo drifts and zooms.
 *  - "card"/"blog": a centred frame (44vw); the photo is fitted into it.
 *  - "contact": a narrower, taller centred frame (36vw); fitted.
 */
export type HeroVariant = "about" | "card" | "blog" | "contact";

export function initAboutHero(variant: HeroVariant): Cleanup | void {
  const sec = $('[data-ah="section"]');
  if (!sec) return;
  const top = $('[data-ah="top"]', sec), media = $('[data-ah="media"]', sec), img = $('[data-ah="img"]', sec);
  const shade = $('[data-ah="shade"]', sec), over = $('[data-ah="over"]', sec);
  const hdr = $("header");
  let cur = 0, intro = 0, raf = 0, last = 0, t0 = 0;
  const place = () => { sec.style.marginTop = hdr ? (-hdr.offsetHeight) + "px" : "0px"; };
  place();
  const tick = (now: number) => {
    raf = 0;
    if (!t0) t0 = now;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800, W = window.innerWidth || 1200, r = sec.getBoundingClientRect();
    const S = scaleVar();
    const ti = clamp((now - t0 - 350) / 1300, 0, 1);
    intro = eo(ti);
    const tg = clamp(-r.top / Math.max(1, r.height - 2 * H), 0, 1);
    cur += (tg - cur) * (1 - Math.exp(-dt / 0.09)); if (Math.abs(tg - cur) < 0.0004) cur = tg;
    const p = eio(clamp(cur / 0.75, 0, 1));
    const mob = W <= 900;
    const tb = top ? top.getBoundingClientRect() : null;
    const t0px = tb ? Math.min(H * 0.7, tb.bottom + (mob ? 26 : 46 * S)) : H * 0.55;
    let iT: number, iL: number, iR: number, iB: number;
    if (variant === "about") {
      iT = t0px; iL = mob ? 16 : (W > 1080 ? 160 * S : 72 * S); iR = mob ? 16 : 72 * S; iB = mob ? 104 : 40 * S;
    } else if (variant === "contact") {
      const cwid = mob ? Math.min(W * 0.8, 440) : Math.min(W * 0.36, 620 * S), side = (W - cwid) / 2;
      iT = t0px + (mob ? 10 : 24 * S); iL = side; iR = side; iB = Math.max(mob ? 120 : 40 * S, H - iT - cwid * (mob ? 1.2 : 1.05));
    } else {
      const cwid = mob ? Math.min(W * 0.78, 420) : Math.min(W * 0.44, 760 * S), side = (W - cwid) / 2;
      iT = t0px + (mob ? 10 : 24 * S); iL = side; iR = side; iB = Math.max(mob ? 120 : 70 * S, H - iT - cwid * (mob ? 1.15 : 0.62));
    }
    const startT = H + (iT - H) * intro;
    const T = startT * (1 - p), L = iL * (1 - p), R = iR * (1 - p), B = iB * intro * (1 - p), rad = (mob ? 24 : 36 * S) * (1 - p);
    if (media) media.style.clipPath = "inset(" + T.toFixed(1) + "px " + R.toFixed(1) + "px " + B.toFixed(1) + "px " + L.toFixed(1) + "px round " + rad.toFixed(1) + "px)";
    if (img) {
      if (variant === "about") {
        img.style.transform = "translate3d(0," + (-cur * 5).toFixed(2) + "%,0) scale(" + (1.22 - 0.22 * p).toFixed(4) + ")";
      } else {
        img.style.left = L.toFixed(1) + "px"; img.style.top = T.toFixed(1) + "px"; img.style.width = Math.max(1, W - L - R).toFixed(1) + "px"; img.style.height = Math.max(1, H - T - B).toFixed(1) + "px"; img.style.right = "auto"; img.style.bottom = "auto"; img.style.transform = "scale(" + (1.04 - 0.04 * p).toFixed(4) + ")";
      }
    }
    if (top) { top.style.opacity = (1 - clamp(p * 1.6, 0, 1)).toFixed(3); top.style.transform = "translate3d(0," + (-p * H * 0.18).toFixed(1) + "px,0) scale(" + (1 - p * 0.06).toFixed(4) + ")"; }
    if (shade) shade.style.opacity = clamp((p - 0.45) / 0.4, 0, 1).toFixed(3);
    const ov = clamp((cur - 0.62) / 0.28, 0, 1), ok = eo(ov);
    if (over) { over.style.opacity = ok.toFixed(3); over.style.transform = "translate3d(0," + ((1 - ok) * 60).toFixed(1) + "px,0)"; }
    if (cur !== tg || ti < 1) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const onResize = () => { place(); kick(); };
  let inRaf = requestAnimationFrame(() => { inRaf = requestAnimationFrame(() => sec.classList.add("ah-in")); });
  window.addEventListener("scroll", kick, SCROLL_OPTS); window.addEventListener("resize", onResize); kick();
  return () => { cancelAnimationFrame(inRaf); window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); };
}

/** `_initStory` — About #about-story: the words colour in as you scroll; tags pop. */
export function initStory(): Cleanup | void {
  const sec = $('[data-sc="section"]');
  if (!sec) return;
  const chs = $$('[data-sc="ch"]', sec);
  const tags = $$('[data-sc="tag"]', sec);
  const eb = $('[data-sc="eyebrow"]', sec), head = $('[data-sc="head"]', sec);
  const reduce = reducedMotion();
  const F = [180, 214, 217], A = [18, 163, 187], D = [14, 21, 18];
  const mix = (a: number[], b: number[], t: number) => "rgb(" + Math.round(a[0] + (b[0] - a[0]) * t) + "," + Math.round(a[1] + (b[1] - a[1]) * t) + "," + Math.round(a[2] + (b[2] - a[2]) * t) + ")";
  const N = chs.length, WV = 16;
  const last = new Array<number>(N).fill(-1);
  const tagIdx = tags.map((tg) => chs.indexOf(tg.parentElement!.querySelector<HTMLElement>('[data-sc="ch"]')!));
  const tagS = tags.map(() => 0);
  let cur = 0, raf = 0, lt = 0;
  const easeBack = (t: number) => { const c1 = 1.70158, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); };
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, lt); lt = now;
    const H = window.innerHeight || 800, r = sec.getBoundingClientRect();
    const enter = clamp((H - r.top) / (H * 0.8), 0, 1);
    const span = Math.max(1, r.height - H * 0.75);
    const tg = reduce ? (enter > 0.3 ? 1 : 0) : clamp((H * 0.25 - r.top) / span, 0, 1);
    cur += (tg - cur) * (1 - Math.exp(-dt / 0.1));
    if (Math.abs(tg - cur) < 0.0004) cur = tg;
    let moving = cur !== tg;
    if (eb) { eb.style.opacity = enter.toFixed(3); eb.style.transform = "translate3d(0," + ((1 - enter) * 20).toFixed(1) + "px,0)"; }
    if (head) { const e2 = clamp(enter * 1.15 - 0.15, 0, 1); head.style.opacity = e2.toFixed(3); head.style.transform = "translate3d(0," + ((1 - e2) * 50).toFixed(1) + "px,0)"; }
    const pos = cur * (N + WV);
    for (let i = 0; i < N; i++) {
      const t = clamp((pos - i) / WV, 0, 1);
      const q = Math.round(t * 40);
      if (q === last[i]) continue;
      last[i] = q;
      const tt = q / 40;
      chs[i].style.color = tt <= 0 ? "" : (tt < 0.45 ? mix(F, A, tt / 0.45) : mix(A, D, (tt - 0.45) / 0.55));
    }
    tags.forEach((tag, k) => {
      const i = tagIdx[k];
      const on = i >= 0 && (pos - i) / WV > 0.6;
      const target = on ? 1 : 0;
      const sp = on ? 2.6 : 4.5;
      tagS[k] = clamp(tagS[k] + (target - tagS[k] > 0 ? 1 : -1) * dt * sp, 0, 1);
      if ((target === 1 && tagS[k] < 1) || (target === 0 && tagS[k] > 0)) moving = true;
      const sc = target === 1 ? easeBack(tagS[k]) : tagS[k];
      tag.style.opacity = clamp(tagS[k] * 2, 0, 1).toFixed(3);
      tag.style.transform = "translate(-50%,-50%) rotate(" + ((+(tag.dataset.r ?? "") || 0) * (0.4 + 0.6 * tagS[k]) + (1 - tagS[k]) * 18).toFixed(2) + "deg) scale(" + Math.max(0, sc).toFixed(4) + ")";
    });
    if (moving || (enter > 0 && enter < 1)) raf = requestAnimationFrame(tick); else lt = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  window.addEventListener("resize", kick);
  kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initValues` — About #values: stacked sticky cards shrink as the next covers them. */
export function initValues(): Cleanup | void {
  const sec = $('[data-vl="section"]');
  if (!sec) return;
  const cards = $$('[data-vl="card"]', sec), title = $('[data-vl="title"]', sec);
  const imgs = cards.map((c) => $('[data-vl="img"]', c)), inners = cards.map((c) => $('[data-vl="inner"]', c));
  let raf = 0;
  const tick = () => {
    raf = 0;
    const H = window.innerHeight || 800;
    if (title) { const r = title.getBoundingClientRect(); const k = eo(clamp((H - r.top) / (H * 0.4), 0, 1)); title.style.opacity = k.toFixed(3); title.style.transform = "translate3d(0," + ((1 - k) * 40).toFixed(1) + "px,0)"; }
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const nx = cards[i + 1];
      let cover = 0;
      if (nx) { const rn = nx.getBoundingClientRect(); cover = clamp((r.bottom - rn.top) / Math.max(1, r.height), 0, 1); if (rn.top - r.top > r.height) cover = 0; }
      const sc = 1 - cover * 0.06;
      c.style.transform = "scale(" + sc.toFixed(4) + ")";
      const inner = inners[i];
      if (inner) inner.style.opacity = (1 - cover * 0.45).toFixed(3);
      const enter = clamp((H - r.top) / H, 0, 1.4);
      const im = imgs[i];
      if (im) im.style.transform = "translate3d(0," + ((0.5 - enter / 1.4) * 10).toFixed(2) + "%,0) scale(1.06)";
    });
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); window.addEventListener("resize", kick); kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initLife` — About #life: the card track scrolls sideways while pinned. */
export function initLife(): Cleanup | void {
  const sec = $('[data-lf="section"]');
  if (!sec) return;
  const track = $('[data-lf="track"]', sec)!, head = $('[data-lf="head"]', sec);
  const cards = $$('[data-lf="card"]', sec);
  const imgs = cards.map((c) => $('[data-lf="img"]', c)), caps = cards.map((c) => $('[data-lf="cap"]', c));
  let cur = 0, ent = 0, raf = 0, last = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800, W = window.innerWidth || 1200, r = sec.getBoundingClientRect();
    const tg = clamp(-r.top / Math.max(1, r.height - H), 0, 1);
    const te = clamp((H - r.top) / (H * 0.8), 0, 1);
    cur += (tg - cur) * (1 - Math.exp(-dt / 0.1)); if (Math.abs(tg - cur) < 0.0004) cur = tg;
    ent += (te - ent) * (1 - Math.exp(-dt / 0.12)); if (Math.abs(te - ent) < 0.0005) ent = te;
    const travel = Math.max(0, track.scrollWidth - W + 40);
    const x = -cur * travel;
    track.style.transform = "translate3d(" + x.toFixed(1) + "px,0,0)";
    if (head) { const k = eo(ent); head.style.opacity = k.toFixed(3); head.style.transform = "translate3d(0," + ((1 - k) * 40).toFixed(1) + "px,0)"; }
    cards.forEach((c, i) => {
      const left = c.offsetLeft + x, cw = c.offsetWidth;
      const vis = clamp((W - left) / (W * 0.35), 0, 1);
      const intro = eo(clamp(ent * 1.4 - 0.3 - i * 0.12, 0, 1));
      const k = clamp(Math.min(vis, intro + cur * 8), 0, 1);
      const e = eo(k);
      c.style.opacity = (0.15 + 0.85 * e).toFixed(3);
      c.style.transform = "translate3d(" + ((1 - e) * 60).toFixed(1) + "px," + ((1 - e) * 30).toFixed(1) + "px,0)";
      const mid = (left + cw / 2) / W - 0.5;
      const im = imgs[i], cap = caps[i];
      if (im) im.style.transform = "translate3d(" + (mid * -8).toFixed(2) + "%,0,0) scale(1.05)";
      if (cap) { const ck = eo(clamp((e - 0.5) / 0.5, 0, 1)); cap.style.opacity = ck.toFixed(3); cap.style.transform = "translate3d(0," + ((1 - ck) * 16).toFixed(1) + "px,0)"; }
    });
    if (cur !== tg || ent !== te) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); window.addEventListener("resize", kick); kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initWorld` — About #world: a burst of flag balls with physics; the country name cycles. */
export function initWorld(): Cleanup | void {
  const sec = $('[data-wd="section"]');
  if (!sec) return;
  const cv = $('[data-wd="cv"]', sec) as HTMLCanvasElement | null;
  const ctx = cv?.getContext("2d");
  if (!cv || !ctx) return;
  const nameEl = $('[data-wd="name"]', sec);
  // The country names in the page's language (World.tsx); English below.
  let names: Record<string, string> = {};
  try { names = JSON.parse(nameEl?.dataset.names || "{}"); } catch { /* keep English */ }
  const dots = $$('[data-wd="stack"] i', sec);
  const CODES = ["ae", "pk", "sa", "gb", "us", "fr", "de", "it", "es", "tr", "in", "cn", "jp", "kr", "br", "ar", "mx", "ca", "au", "nz", "za", "ng", "eg", "ma", "ke", "gh", "qa", "kw", "bh", "om", "jo", "lb", "sg", "my", "id", "th", "vn", "ph", "bd", "lk", "np", "nl", "be", "ch", "at", "se", "no", "dk", "fi", "pl", "pt", "gr", "ie", "cz", "hu", "ro", "ua", "hr", "rs", "ee", "lt", "lv", "co", "cl", "pe", "uy", "ec", "bo", "pa", "cr", "do", "jm", "tz", "ug", "et", "rw", "sn", "ci", "tn", "dz", "kz", "uz", "az", "ge", "am", "mn"], CYC = ["ae", "pk", "sa", "gb", "us", "fr", "de", "it", "es", "jp", "sg", "qa", "eg", "ca", "au", "br", "th", "my", "ch", "nl", "za", "mx", "kr", "ma", "om", "kw", "bh", "jo"], NAMES: Record<string, string> = { "ae": "the UAE", "pk": "Pakistan", "sa": "Saudi Arabia", "gb": "the UK", "us": "the USA", "fr": "France", "de": "Germany", "it": "Italy", "es": "Spain", "jp": "Japan", "sg": "Singapore", "qa": "Qatar", "eg": "Egypt", "ca": "Canada", "au": "Australia", "br": "Brazil", "th": "Thailand", "my": "Malaysia", "ch": "Switzerland", "nl": "the Netherlands", "za": "South Africa", "mx": "Mexico", "kr": "South Korea", "ma": "Morocco", "om": "Oman", "kw": "Kuwait", "bh": "Bahrain", "jo": "Jordan" };
  const COLS = 10, CELL = 128;
  const BAN = ["by", "cn", "cu", "in", "ir", "iq", "il", "mm", "np", "ni", "kp", "ru", "sy", "tr", "ua", "ve", "vn"];
  const POOL = CODES.map((c, i) => i).filter((i) => BAN.indexOf(CODES[i]) < 0);
  type Ball = { x: number; y: number; vx: number; vy: number; r: number; a: number; f: number };
  const atlas = new Image(); let ready = false;
  const reduce = reducedMotion();
  let W = 0, H = 0, dpr = 1, R = 30, balls: Ball[] = [], raf = 0, last = 0, still = 0, pending: { t: number; b: Ball }[] = [], armed = true, mx = -9999, my = -9999, mActive = 0;
  const rnd = (a: number, b: number) => a + Math.random() * (b - a);
  const size = () => {
    const r = sec.getBoundingClientRect(); W = r.width; H = r.height; dpr = Math.min(2, window.devicePixelRatio || 1);
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    const S = scaleVar();
    R = Math.max(18, Math.min(46 * S, W * 0.026));
    if (W < 600) R = Math.max(18, W * 0.05);
  };
  const count = () => Math.round(Math.min(120, Math.max(36, (W * H * 0.42) / (Math.PI * R * R * 1.25))));
  const step = (dt: number) => {
    const g = H * 2.6, sub = 3, h = dt / sub;
    for (let k = 0; k < sub; k++) {
      for (const b of balls) {
        b.vy += g * h; b.x += b.vx * h; b.y += b.vy * h;
        if (mActive) { const dx = b.x - mx, dy = b.y - my, d2 = dx * dx + dy * dy, rr = R * 3.2; if (d2 < rr * rr && d2 > 1) { const d = Math.sqrt(d2), f = (1 - d / rr) * 2600 * h; b.vx += dx / d * f; b.vy += dy / d * f; } }
        if (b.y > H - b.r) { b.y = H - b.r; if (b.vy > 0) b.vy *= -0.32; b.vx *= 0.985; }
        if (b.x < b.r) { b.x = b.r; if (b.vx < 0) b.vx *= -0.45; }
        if (b.x > W - b.r) { b.x = W - b.r; if (b.vx > 0) b.vx *= -0.45; }
        if (b.y < -H) { b.y = -H; b.vy = Math.abs(b.vy) * 0.3; }
      }
      for (let i = 0; i < balls.length; i++) {
        const a = balls[i];
        for (let j = i + 1; j < balls.length; j++) {
          const b = balls[j], dx = b.x - a.x, dy = b.y - a.y, rs = a.r + b.r;
          if (dx > rs || dx < -rs || dy > rs || dy < -rs) continue;
          const d2 = dx * dx + dy * dy; if (d2 >= rs * rs || d2 < 0.0001) continue;
          const d = Math.sqrt(d2), nx = dx / d, ny = dy / d, ov = (rs - d) * 0.5;
          a.x -= nx * ov; a.y -= ny * ov; b.x += nx * ov; b.y += ny * ov;
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
          if (rv < 0) { const jv = -(1.3) * rv * 0.5; a.vx -= jv * nx; a.vy -= jv * ny; b.vx += jv * nx; b.vy += jv * ny; }
        }
      }
    }
    for (const b of balls) b.a += (b.vx / b.r) * dt;
  };
  const draw = () => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H);
    if (!ready) return;
    for (const b of balls) {
      const sx = (b.f % COLS) * CELL + 4, sy = Math.floor(b.f / COLS) * CELL + 4, sw = CELL - 8;
      ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a);
      ctx.shadowColor = "rgba(14,30,40,0.18)"; ctx.shadowBlur = b.r * 0.35; ctx.shadowOffsetY = b.r * 0.12;
      ctx.beginPath(); ctx.arc(0, 0, b.r, 0, 6.2832); ctx.fillStyle = "#ffffff"; ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.drawImage(atlas, sx, sy, sw, sw, -b.r, -b.r, b.r * 2, b.r * 2);
      ctx.lineWidth = Math.max(1, b.r * 0.05); ctx.strokeStyle = "rgba(14,21,18,0.10)"; ctx.stroke();
      ctx.restore();
    }
  };
  let clock = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = Math.min(1 / 30, Math.max(0.001, ((now - (last || now)) / 1000) || 1 / 60)); last = now; clock += dt;
    while (pending.length && pending[0].t <= clock) balls.push(pending.shift()!.b);
    step(dt); draw();
    let ke = 0; for (const b of balls) ke += b.vx * b.vx + b.vy * b.vy;
    ke /= Math.max(1, balls.length);
    still = (ke < 400 && !pending.length && !mActive) ? still + dt : 0;
    if (still < 0.6) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const burst = () => {
    balls = []; pending = [];
    const n = count(), ox = W / 2, oy = H * 0.42;
    for (let i = 0; i < n; i++) {
      pending.push({ t: i * (0.75 / n), b: { x: ox + rnd(-R, R), y: oy + rnd(-R, R), vx: rnd(-1, 1) * W * 0.75, vy: -rnd(0.9, 2.1) * H, r: R * rnd(0.88, 1.08), a: rnd(0, 6.28), f: POOL[Math.floor(Math.random() * POOL.length)] } });
    }
    still = 0; last = 0; kick();
  };
  atlas.onload = () => { ready = true; draw(); };
  atlas.src = "/assets/flags-atlas.webp";
  const start = () => {
    sec.classList.add("wd-in"); clock = 0; burst();
    if (reduce) { cancelAnimationFrame(raf); raf = 0; while (pending.length) balls.push(pending.shift()!.b); for (let i = 0; i < 360; i++) step(1 / 60); draw(); }
  };
  size();
  const io = new IntersectionObserver((es) => {
    es.forEach((e) => {
      if (e.isIntersecting && e.intersectionRatio >= 0.4 && armed) { armed = false; start(); io.disconnect(); }
    });
  }, { threshold: [0, 0.4] });
  io.observe(sec);
  const onMove = (e: PointerEvent) => { const r = sec.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; mActive = 1; kick(); };
  const onLeave = () => { mActive = 0; mx = my = -9999; };
  sec.addEventListener("pointermove", onMove); sec.addEventListener("pointerleave", onLeave);
  const onResize = () => { const oW = W, oH = H; size(); if (oW && oH) for (const b of balls) { b.x *= W / oW; b.y *= H / oH; } draw(); kick(); };
  window.addEventListener("resize", onResize);
  let ci = 0;
  const paint = () => {
    dots.forEach((d, k) => { const c = CYC[(ci + k) % CYC.length], f = CODES.indexOf(c), sz = d.offsetWidth || 30, k2 = sz / (CELL - 8); d.style.backgroundSize = (COLS * CELL * k2) + "px auto"; d.style.backgroundPosition = (-(f % COLS) * CELL * k2 - 4 * k2) + "px " + (-Math.floor(f / COLS) * CELL * k2 - 4 * k2) + "px"; });
    if (nameEl) nameEl.textContent = names[CYC[ci % CYC.length]] || NAMES[CYC[ci % CYC.length]];
  };
  paint();
  let swap = 0;
  const iv = window.setInterval(() => {
    if (nameEl) { nameEl.style.opacity = "0"; nameEl.style.transform = "translateY(6px)"; }
    swap = window.setTimeout(() => { ci = (ci + 1) % CYC.length; paint(); if (nameEl) { nameEl.style.opacity = "1"; nameEl.style.transform = "none"; } }, 300);
  }, 1800);
  return () => { io.disconnect(); clearInterval(iv); clearTimeout(swap); atlas.onload = null; sec.removeEventListener("pointermove", onMove); sec.removeEventListener("pointerleave", onLeave); window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); };
}

/** `_initWallet` — Card #wallet: Apple Pay / Google Wallet panels rise in. */
export function initWallet(): Cleanup | void {
  const sec = $('[data-wl="section"]');
  if (!sec) return;
  const rv = $$('[data-wl="rv"]', sec), figs = $$('[data-wl="fig"]', sec), imgs = $$('[data-wl="img"]', sec);
  let cur = 0, raf = 0, last = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800, r = sec.getBoundingClientRect();
    const tg = clamp((H - r.top) / (H * 2), 0, 1);
    cur += (tg - cur) * (1 - Math.exp(-dt / 0.1)); if (Math.abs(tg - cur) < 0.0004) cur = tg;
    const e = clamp(cur * 2, 0, 1);
    rv.forEach((el, q) => { const t = eo(clamp((e - 0.35 - q * 0.07) / 0.4, 0, 1)); el.style.opacity = t.toFixed(3); el.style.transform = "translate3d(0," + ((1 - t) * 40).toFixed(1) + "px,0)"; });
    figs.forEach((f, q) => { const t = eo(clamp((e - 0.25 - q * 0.12) / 0.55, 0, 1)); f.style.opacity = clamp(t * 1.4, 0, 1).toFixed(3); f.style.transform = "translate3d(0," + ((1 - t) * 140).toFixed(1) + "px,0) scale(" + (0.92 + 0.08 * t).toFixed(4) + ")"; });
    imgs.forEach((im, q) => { im.style.transform = "translate3d(0," + ((0.5 - cur) * (q ? 14 : 10)).toFixed(2) + "%,0) scale(" + (1.08 - 0.08 * e).toFixed(4) + ")"; });
    if (cur !== tg) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); window.addEventListener("resize", kick); kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initVCards` — Card #vc-*: each Visa card section's copy rises in. */
export function initVCards(): Cleanup | void {
  const secs = $$('[data-vc="sec"]');
  if (!secs.length) return;
  const items = secs.map((sec) => ({ sec, tilt: $('[data-vc="tilt"]', sec), rv: $$('[data-vc="rv"]', sec), cur: 0, vis: false }));
  let raf = 0, last = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800;
    let any = false, moving = false;
    items.forEach((it) => {
      if (!it.vis) return; any = true;
      const r = it.sec.getBoundingClientRect();
      const tg = clamp((H - r.top) / H, 0, 1);
      it.cur += (tg - it.cur) * (1 - Math.exp(-dt / 0.12)); if (Math.abs(tg - it.cur) < 0.0005) it.cur = tg;
      const e = it.cur; if (it.cur !== tg) moving = true;
      if (it.tilt) it.tilt.style.transform = "none";
      it.rv.forEach((el, q) => {
        const t = eo(clamp((e - 0.3 - q * 0.06) / 0.4, 0, 1));
        el.style.opacity = t.toFixed(3); el.style.transform = "translate3d(0," + ((1 - t) * 40).toFixed(1) + "px,0)";
      });
    });
    if (any && moving) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const io = new IntersectionObserver((es) => { es.forEach((e) => { const it = items.find((x) => x.sec === e.target); if (it) it.vis = e.isIntersecting; }); kick(); });
  items.forEach((it) => io.observe(it.sec));
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  kick();
  // (The design also tracked the pointer for a tilt it never applied — `tilt`
  //  is always reset to none above — and never attached that listener.)
  return () => { io.disconnect(); window.removeEventListener("scroll", kick, true); if (raf) cancelAnimationFrame(raf); };
}

/** `_initPhysical` — Card #physical: the panel slides in from the right with the card. */
export function initPhysical(): Cleanup | void {
  const sec = $('[data-ph="section"]');
  if (!sec) return;
  const panel = $('[data-ph="panel"]', sec), card = $('[data-ph="card"]', sec), rv = $$('[data-ph="rv"]', sec);
  let cur = 0, raf = 0, last = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800, r = sec.getBoundingClientRect();
    const tg = clamp((-r.top - H * 0.1) / (H * 0.8), 0, 1);
    cur += (tg - cur) * (1 - Math.exp(-dt / 0.1)); if (Math.abs(tg - cur) < 0.0004) cur = tg;
    const p = eio(cur);
    if (panel) { panel.style.transform = "translate3d(" + ((1 - p) * 100).toFixed(3) + "%,0,0)"; const rad = (1 - p) * 48; panel.style.borderRadius = rad.toFixed(1) + "px 0 0 " + rad.toFixed(1) + "px"; }
    if (card) card.style.transform = "translate3d(" + ((1 - p) * 30).toFixed(2) + "vw,0,0)";
    rv.forEach((el, q) => { const t = eo(clamp((cur - 0.45 - q * 0.07) / 0.4, 0, 1)); el.style.opacity = t.toFixed(3); el.style.transform = "translate3d(" + ((1 - t) * 60).toFixed(1) + "px,0,0)"; });
    if (cur !== tg) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); window.addEventListener("resize", kick); kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initBlog` — Blogs #blog-hero: cards fade up as they enter; the category chips filter them. */
export function initBlog(): Cleanup | void {
  const sec = $('[data-bl="section"]');
  if (!sec) return;
  const chips = $$('[data-bl="chip"]', sec), cards = $$('[data-bl="card"]', sec);
  const fimg = $('[data-bl="fimg"]', sec);
  let inRaf = requestAnimationFrame(() => { inRaf = requestAnimationFrame(() => sec.classList.add("bl-in")); });
  const io = new IntersectionObserver((es) => {
    let k = 0;
    es.forEach((e) => { if (e.isIntersecting) { const c = e.target as HTMLElement; c.style.transitionDelay = (k++ * 0.09) + "s"; c.classList.add("in"); io.unobserve(c); } });
  }, { threshold: 0.15 });
  cards.forEach((c) => io.observe(c));
  const feat = $('[data-bl="feat"]', sec), bar = $(".bl-bar", sec);
  if (feat) io.observe(feat); if (bar) io.observe(bar);
  const onChip = (ev: Event) => {
    const b = ev.currentTarget as HTMLElement, cat = b.getAttribute("data-cat");
    chips.forEach((c) => c.classList.toggle("on", c === b));
    let k = 0;
    cards.forEach((c) => {
      const show = cat === "All" || c.getAttribute("data-cat") === cat;
      c.classList.remove("in"); c.style.transitionDelay = "0s";
      c.classList.toggle("hide", !show);
      if (show) { const d = k++ * 0.08; requestAnimationFrame(() => requestAnimationFrame(() => { c.style.transitionDelay = d + "s"; c.classList.add("in"); })); }
    });
  };
  chips.forEach((c) => c.addEventListener("click", onChip));
  let raf = 0;
  const tick = () => { raf = 0; if (!fimg) return; const r = fimg.parentElement!.getBoundingClientRect(), H = window.innerHeight || 800; const t = Math.max(-1, Math.min(1, (r.top + r.height / 2 - H / 2) / H)); fimg.style.backgroundPosition = "center " + (50 + t * 12).toFixed(2) + "%"; };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); kick();
  return () => { cancelAnimationFrame(inRaf); io.disconnect(); chips.forEach((c) => c.removeEventListener("click", onChip)); window.removeEventListener("scroll", kick, true); if (raf) cancelAnimationFrame(raf); };
}

/** `_initArticle` — the article hero photo drifts as you scroll. */
export function initArticle(): Cleanup | void {
  const sec = $('[data-ar="section"]');
  if (!sec) return;
  let inRaf = requestAnimationFrame(() => { inRaf = requestAnimationFrame(() => sec.classList.add("ar-in")); });
  const img = $('[data-ar="img"]', sec);
  // The hero box is 3:2 (app/web-responsive.css), the shape of most CMS
  // covers. A cover of another shape (one is 16:9) would lose text at its
  // edges, so once the picture has loaded the box takes the picture's own
  // shape. The CMS stores no cover size, hence measuring it here.
  const box = img?.parentElement;
  const src = img && /url\("?(.*?)"?\)/.exec(img.style.backgroundImage)?.[1];
  const probe = new Image();
  if (box && src) {
    probe.onload = () => {
      const r = probe.naturalWidth / probe.naturalHeight;
      if (r > 0 && Math.abs(r - 1.5) > 0.03) box.style.aspectRatio = r.toFixed(4);
    };
    probe.src = src;
  }
  let raf = 0;
  const tick = () => { raf = 0; if (!img) return; const r = img.parentElement!.getBoundingClientRect(); const t = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height))); img.style.backgroundPosition = "center " + (50 + t * 18).toFixed(2) + "%"; };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); kick();
  return () => { cancelAnimationFrame(inRaf); probe.onload = null; window.removeEventListener("scroll", kick, true); if (raf) cancelAnimationFrame(raf); };
}

/**
 * The article's reading guide (article/ArticleToc). Reading position is the
 * line 35% down the screen: the section whose heading has passed it is the
 * current one, and the line beside the list grows from link to link as that
 * point moves through each section, so it always ends level with where you
 * are. The minutes left and the thin top bar (narrow screens) follow how much
 * of the text has passed.
 */
export function initToc(): Cleanup | void {
  const text = $(".ar-text");
  const nav = $('[data-toc="nav"]');
  const bar = $('[data-toc="bar"] > span');
  if (!text || (!nav && !bar)) return;
  const links = $$('[data-toc="link"]');
  const fill = $('[data-toc="fill"]');
  const left = $('[data-toc="left"]');
  const targets = links.map((a) => document.getElementById(a.dataset.id || ""));
  // Positions come from the <li>s: their offsetParent is the track the fill
  // line lives in (each <a> is positioned itself).
  const items = links.map((a) => a.parentElement as HTMLElement);
  const mins = Number(left?.dataset.min) || 0;
  const tRead = left?.dataset.tRead || "{n} min read";
  const tLeft = left?.dataset.tLeft || "{n} min left";
  const tDone = left?.dataset.tDone || "Finished";
  let raf = 0, cur = -2, shownLeft = "";
  const tick = () => {
    raf = 0;
    const H = window.innerHeight || 800, mark = H * 0.35;
    const r = text.getBoundingClientRect();
    const p = clamp((mark - r.top) / Math.max(1, r.height - (H - mark)), 0, 1);
    if (bar) bar.style.transform = "scaleX(" + p.toFixed(4) + ")";
    if (left && mins) {
      const t = p >= 0.985 ? tDone : p <= 0.01 ? tRead.replace("{n}", String(mins)) : tLeft.replace("{n}", String(Math.max(1, Math.ceil(mins * (1 - p)))));
      if (t !== shownLeft) { shownLeft = t; left.textContent = t; }
    }
    if (!nav || !links.length) return;
    // The current section, and how far through it the reading line is.
    const tops = targets.map((el) => (el ? el.getBoundingClientRect().top : Infinity));
    let i = -1;
    tops.forEach((t, k) => { if (t <= mark) i = k; });
    const mid = (k: number) => items[k].offsetTop + items[k].offsetHeight / 2;
    let y = 0;
    if (i >= 0) {
      const end = i + 1 < tops.length ? tops[i + 1] : r.bottom - (H - mark);
      const f = clamp((mark - tops[i]) / Math.max(1, end - tops[i]), 0, 1);
      const a = mid(i), b = i + 1 < items.length ? mid(i + 1) : items[i].offsetTop + items[i].offsetHeight;
      y = a + (b - a) * f;
    }
    if (fill) fill.style.height = y.toFixed(1) + "px";
    if (i !== cur) {
      cur = i;
      links.forEach((a, k) => {
        a.classList.toggle("on", k === i);
        a.classList.toggle("done", k < i);
        if (k === i) a.setAttribute("aria-current", "location"); else a.removeAttribute("aria-current");
      });
      // Keep the current link in view when the list is taller than its box.
      const a = links[i];
      if (a && nav.scrollHeight > nav.clientHeight) {
        const ar = a.getBoundingClientRect(), nr = nav.getBoundingClientRect();
        if (ar.top < nr.top + 40 || ar.bottom > nr.bottom - 40) nav.scrollTop += ar.top - nr.top - nav.clientHeight / 3;
      }
    }
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  window.addEventListener("resize", kick);
  kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initContact` — Contact #contact-*: copy, cards and photos rise in. */
export function initContact(): Cleanup | void {
  const secs = $$('[data-cs="sec"]');
  if (!secs.length) return;
  const items = secs.map((sec) => ({ sec, rv: $$('[data-cs="rv"]', sec), cards: $$('[data-cs="card"]', sec), imgs: $$('[data-cs="img"]', sec), cur: 0 }));
  let raf = 0, last = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800;
    let moving = false;
    items.forEach((it) => {
      const r = it.sec.getBoundingClientRect();
      if (r.bottom < -H || r.top > H * 1.2) return;
      const tg = clamp((H - r.top) / (H * 2), 0, 1);
      it.cur += (tg - it.cur) * (1 - Math.exp(-dt / 0.1)); if (Math.abs(tg - it.cur) < 0.0004) it.cur = tg; else moving = true;
      const e = clamp(it.cur * 2, 0, 1);
      it.rv.forEach((el, q) => { const t = eo(clamp((e - 0.3 - q * 0.07) / 0.45, 0, 1)); el.style.opacity = t.toFixed(3); el.style.transform = "translate3d(0," + ((1 - t) * 40).toFixed(1) + "px,0)"; });
      it.cards.forEach((c, q) => { const t = eo(clamp((e - 0.2 - q * 0.1) / 0.55, 0, 1)); c.style.opacity = clamp(t * 1.4, 0, 1).toFixed(3); c.style.transform = "translate3d(0," + ((1 - t) * 120).toFixed(1) + "px,0) scale(" + (0.94 + 0.06 * t).toFixed(4) + ")"; });
      it.imgs.forEach((im) => { im.style.transform = "translate3d(0," + ((0.5 - it.cur) * 12).toFixed(2) + "%,0) scale(" + (1.12 - 0.12 * e).toFixed(4) + ")"; });
    });
    if (moving) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS); window.addEventListener("resize", kick); kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}
