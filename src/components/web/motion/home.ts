import { $, $$, SCROLL_OPTS, clamp, eio, eo, frameDt, frameDtSafe, lerp, reducedMotion, scaleVar, seg, type Cleanup } from "./util";

/** `_initHero` — #top: the card in the hand grows into the full-screen panel. */
export function initHero(): Cleanup | void {
  const q = (k: string) => $('[data-h="' + k + '"]');
  const sec = q("section"), stage = q("stage"), bg = q("bg")!, intro = q("intro")!, panel = q("panel")!,
    outro = q("outro")!, card = q("card"), csh = q("card-sh"), cimg = q("card-img")!, ring = q("card-ring"), sl = q("side-l"), sr = q("side-r"), dots = q("dots");
  if (!sec || !stage || !card) return;
  const header = $("header");
  const IW = 1536, IH = 1024;
  type L = { W: number; H: number; w0: number; h0: number; l0: number; t0: number; w1: number; h1: number; l1: number; t1: number; s1: number; gap: number; mob: boolean; ciK: number; ciDx: number; ciDy: number };
  let L: L | null = null;
  const layout = () => {
    const W = stage.clientWidth || window.innerWidth, H = stage.clientHeight || window.innerHeight;
    const hh = header ? header.offsetHeight : 111;
    sec.style.marginTop = -hh + "px";
    const mob = W < 760;
    if (intro) intro.style.paddingTop = (hh + (mob ? 18 : H * 0.06)) + "px";
    if (outro) outro.style.paddingTop = (hh + (mob ? 14 : H * 0.03)) + "px";
    const S = scaleVar();
    intro.style.paddingLeft = (mob ? 24 : (W > 1080 ? 156 * S : 72)) + "px"; intro.style.paddingRight = (mob ? 24 : 72 * S) + "px";
    const nav = $('[data-r="pillnav"]');
    const navR = nav ? nav.getBoundingClientRect() : null;
    const floor = navR && navR.height && navR.width > navR.height ? Math.min(H, navR.top) - 26 : H - (mob ? 16 : 24);
    const ib = intro ? intro.offsetHeight + 14 : H * 0.3;
    const w0 = Math.max(110, Math.min(mob ? Math.min(W * 0.62, 290) : clamp(W * 0.22, 250 * S, 330 * S), (floor - Math.max(H * 0.3, ib)) / 1.42));
    const h0 = w0 * 1.42;
    const t0 = Math.max(floor - h0, H * 0.3);
    /*
     * Phones: covering a tall screen with this wide photo zoomed it about 2.5×
     * (soft on a retina screen) and showed only a slice of the man. There the
     * photo is only as large as it needs to be to put his eyes (48% down the
     * photo) near the top of the card, as on desktop, and still reach the
     * bottom of the screen; it is centred on him, and its top fades into a
     * background of the sky's own colour.
     */
    let sc = Math.max(W / IW, H / IH), ox = 0, oy = 0;
    if (mob) {
      const eyeY = t0 + h0 * 0.2;
      sc = Math.min(sc, Math.max(W / 680, (H - eyeY) / (IH * 0.52)));
      oy = eyeY - IH * sc * 0.48;
    }
    const iw = IW * sc, ih = IH * sc;
    if (mob) ox = W / 2 - iw * 0.44; else { ox = (W - iw) / 2; oy = (H - ih) * 0.3; }
    const size = iw + "px " + ih + "px";
    bg.style.backgroundSize = size; bg.style.backgroundPosition = ox + "px " + oy + "px";
    const fade = mob && oy > 0 ? "linear-gradient(to bottom, transparent " + oy + "px, #000 " + (oy + Math.min(ih * 0.18, Math.max(0, t0 - oy))) + "px)" : "";
    bg.style.maskImage = fade; bg.style.setProperty("-webkit-mask-image", fade);
    stage.style.backgroundColor = mob ? "rgb(110,170,232)" : "#4a97de";
    let cx = ox + iw * 0.445;
    cx = clamp(cx, w0 / 2 + 16, W - w0 / 2 - 16);
    const l0 = cx - w0 / 2;
    card.style.left = l0 + "px"; card.style.top = t0 + "px"; card.style.bottom = "auto";
    card.style.width = w0 + "px"; card.style.height = h0 + "px"; card.style.marginLeft = "0"; card.style.aspectRatio = "auto";
    const ci0x = ox - l0, ci0y = oy - t0;
    cimg.style.width = iw + "px"; cimg.style.height = ih + "px"; cimg.style.left = ci0x + "px"; cimg.style.top = ci0y + "px";
    cimg.style.backgroundSize = "100% 100%"; cimg.style.backgroundPosition = "0 0";
    cimg.style.transformOrigin = "0 0"; cimg.style.willChange = "transform";
    const e = Math.max(h0 / (0.66 * IH), w0 / IW);
    const ci1x = clamp(w0 / 2 - 0.445 * IW * e, w0 - IW * e, 0), ci1y = Math.max(-0.33 * IH * e, h0 - IH * e);
    const ciK = (IW * e) / iw, ciDx = ci1x - ci0x, ciDy = ci1y - ci0y;
    const outroH = outro ? outro.offsetHeight : 200;
    const fitW = (floor - outroH - (mob ? 22 : 32)) / 1.42;
    const w1 = Math.max(110, Math.min(mob ? Math.min(W * 0.52, 210) : clamp(W * 0.215, 240 * S, 320 * S), fitW));
    const s1 = w1 / w0, h1 = h0 * s1;
    const t1 = Math.max(Math.min(Math.max(outroH + (mob ? 22 : 32), H * 0.36), floor - h1), outroH + 12);
    const l1 = W / 2 - w1 / 2;
    const gap = mob ? 10 : 22;
    [sl, sr].forEach((el) => { if (!el) return; el.style.width = w1 + "px"; el.style.height = h1 + "px"; el.style.top = (t1 + h1 * 0.03) + "px"; });
    if (sl) sl.style.left = (l1 - w1 - gap) + "px";
    if (sr) sr.style.left = (l1 + w1 + gap) + "px";
    if (csh) { csh.style.left = l0 + "px"; csh.style.top = t0 + "px"; csh.style.width = w0 + "px"; csh.style.height = h0 + "px"; }
    if (dots) { dots.style.display = mob ? "flex" : "none"; dots.style.top = Math.min(t1 + h1 + 16, floor + 6) + "px"; }
    L = { W, H, w0, h0, l0, t0, w1, h1, l1, t1, s1, gap, mob, ciK, ciDx, ciDy };
  };
  let cur = 0, tgt = 0, raf = 0, last = 0;
  /*
   * Phones: the three cards at the end (Coffee, the balance card, Groceries)
   * are wider together than the screen, so the side ones were cut off at the
   * edges. There they are a carousel (the user's request): once the side
   * cards have come in, a sideways swipe (or a tap on a side card) moves the
   * row by one card, so any of the three can be brought to the middle.
   * idx: -1 = Coffee in the middle, 0 = balance card, 1 = Groceries.
   */
  let idx = 0, xo = 0, xt = 0, drag: { x: number; y: number; on: boolean; moved: boolean } | null = null;
  const carousel = () => !!L && L.mob && cur >= 0.7;
  const paint = (p: number) => {
    if (!L) return;
    const { W, H, w0, h0, l0, t0, l1, t1, s1, w1, gap } = L;
    const a = eio(seg(p, 0, 0.5));
    const s = lerp(1, s1, a);
    const tf = "translate3d(" + (lerp(0, l1 - l0, a) + xo) + "px," + lerp(0, t1 - t0, a) + "px,0) scale(" + s + ")";
    card.style.transform = tf;
    if (csh) { csh.style.transform = tf; csh.style.opacity = String(a); }
    cimg.style.transform = "translate3d(" + (L.ciDx * a) + "px," + (L.ciDy * a) + "px,0) scale(" + lerp(1, L.ciK, a) + ")";
    if (ring) ring.style.opacity = String(1 - seg(p, 0.22, 0.45));
    const pa = eio(seg(p, 0, 0.54));
    const top = lerp(t0, 0, pa), left = lerp(l0, 0, pa), right = lerp(W - l0 - w0, 0, pa), bot = lerp(H - t0 - h0, 0, pa);
    panel.style.clipPath = "inset(" + top + "px " + right + "px " + bot + "px " + left + "px round " + lerp(24, 0, eo(seg(p, 0.36, 0.56))) + "px)";
    const ia = seg(p, 0.04, 0.32);
    intro.style.opacity = String(1 - eo(ia));
    intro.style.transform = "translate3d(0," + (-36 * eo(ia)) + "px,0)";
    intro.style.visibility = ia >= 1 ? "hidden" : "visible";
    const oa = eo(seg(p, 0.36, 0.58));
    outro.style.opacity = String(oa);
    outro.style.transform = "translate3d(0," + lerp(28, 0, oa) + "px,0)";
    outro.style.visibility = oa <= 0 ? "hidden" : "visible";
    const sa = eo(seg(p, 0.44, 0.7));
    const off = w1 + gap;
    if (sl) { sl.style.opacity = String(seg(p, 0.44, 0.58)); sl.style.transform = "translate3d(" + (lerp(off * 0.85, 0, sa) + xo) + "px,0,0) scale(" + lerp(0.88, 1, sa) + ")"; }
    if (sr) { sr.style.opacity = String(seg(p, 0.44, 0.58)); sr.style.transform = "translate3d(" + (lerp(-off * 0.85, 0, sa) + xo) + "px,0,0) scale(" + lerp(0.88, 1, sa) + ")"; }
    if (dots && L.mob) {
      dots.style.opacity = String(sa);
      dots.style.pointerEvents = sa > 0.9 ? "auto" : "none";
      Array.from(dots.children).forEach((d, i) => {
        const el = d as HTMLElement, on = i - 1 === idx;
        el.style.width = (on ? 22 : 8) * scaleVar() + "px";
        el.style.backgroundColor = on ? "#118EA3" : "rgba(17,142,163,0.25)";
      });
    }
  };
  const target = () => {
    const r = sec.getBoundingClientRect();
    const H = stage.clientHeight || window.innerHeight;
    const span = Math.max(1, r.height - 2 * H);
    return clamp(-r.top / span, 0, 1);
  };
  const dimEl = q("dim"), oneSec = document.getElementById("one-app");
  let hdrOver: boolean | undefined;
  const hdr = () => {
    if (!header) return;
    const r = sec.getBoundingClientRect();
    const ot = oneSec ? oneSec.getBoundingClientRect().top : Infinity; const over = r.bottom > header.offsetHeight + 1 && ot > header.offsetHeight;
    if (over === hdrOver) return;
    hdrOver = over;
    header.style.transition = "background-color .35s ease, backdrop-filter .35s ease";
    header.style.background = "";
    header.style.backgroundColor = "transparent";
    header.style.backdropFilter = "none";
    header.style.setProperty("-webkit-backdrop-filter", "none");
  };
  const dimPaint = () => {
    if (!dimEl || !oneSec) return;
    const H = stage.clientHeight || window.innerHeight;
    const t = oneSec.getBoundingClientRect().top;
    const d = clamp(1 - t / H, 0, 1);
    dimEl.style.opacity = String(d * 0.5);
    stage.style.transform = d > 0 ? "scale(" + (1 - d * 0.05) + ")" : "";
  };
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDtSafe(now, last);
    last = now;
    const d = tgt - cur;
    const k = 1 - Math.exp(-dt / 0.05);
    cur = Math.abs(d) < 0.0003 ? tgt : cur + d * k;
    if (!carousel() && idx !== 0) { idx = 0; xt = 0; }
    if (!drag?.moved) { const dx = xt - xo; xo = Math.abs(dx) < 0.3 ? xt : xo + dx * (1 - Math.exp(-dt / 0.09)); }
    paint(cur);
    if (cur !== tgt || xo !== xt) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const step = () => (L ? L.w1 + L.gap : 0);
  const go = (i: number) => { idx = clamp(i, -1, 1); xt = -idx * step(); kick(); };
  const onDown = (e: PointerEvent) => { if (carousel()) drag = { x: e.clientX, y: e.clientY, on: true, moved: false }; };
  const onMove = (e: PointerEvent) => {
    if (!drag?.on) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) drag.moved = true;
    if (!drag.moved) return;
    // past the first or last card the row only gives a little
    const raw = -idx * step() + dx, lo = -step(), hi = step();
    xo = raw < lo ? lo + (raw - lo) * 0.3 : raw > hi ? hi + (raw - hi) * 0.3 : raw;
    paint(cur);
  };
  const onUp = (e: PointerEvent) => {
    if (!drag?.on) return;
    const d0 = drag; drag = null;
    if (d0.moved) { const dx = e.clientX - d0.x; go(dx < -40 ? idx + 1 : dx > 40 ? idx - 1 : idx); return; }
    // a tap on a side card brings it to the middle
    const t = e.target as Node | null;
    if (sl && t && sl.contains(t)) go(idx - 1);
    else if (sr && t && sr.contains(t)) go(idx + 1);
  };
  const onCancel = () => { if (drag) { drag = null; go(idx); } };
  const onDot = (e: Event) => { const b = (e.target as HTMLElement).closest("[data-dot]"); if (b && carousel()) go(Number(b.getAttribute("data-dot")) - 1); };
  if (dots) dots.addEventListener("click", onDot);
  stage.addEventListener("pointerdown", onDown);
  window.addEventListener("pointermove", onMove);
  window.addEventListener("pointerup", onUp);
  window.addEventListener("pointercancel", onCancel);
  const onScroll = () => { tgt = target(); hdr(); dimPaint(); kick(); };
  const onResize = () => {
    layout(); tgt = target(); cur = tgt;
    stage.style.touchAction = L && L.mob ? "pan-y" : "";
    if (!carousel()) idx = 0;
    xt = xo = -idx * step();
    paint(cur); hdr(); dimPaint();
  };
  onResize();
  // The card is rendered invisible (home/Hero.tsx) so that its unplaced
  // state never shows; now that layout() has put it on the hand, show it.
  if (card.style.opacity === "0") {
    const reducedHero = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reducedHero) {
      card.style.transition = "opacity .45s ease";
      card.addEventListener("transitionend", () => { card.style.transition = ""; }, { once: true });
    }
    requestAnimationFrame(() => { card.style.opacity = "1"; });
  }
  window.addEventListener("scroll", onScroll, SCROLL_OPTS);
  window.addEventListener("resize", onResize);
  let ro: ResizeObserver | null = null;
  if (typeof ResizeObserver !== "undefined") { ro = new ResizeObserver(onResize); ro.observe(stage); if (outro) ro.observe(outro); }
  return () => {
    window.removeEventListener("scroll", onScroll, true);
    window.removeEventListener("resize", onResize);
    stage.removeEventListener("pointerdown", onDown);
    if (dots) dots.removeEventListener("click", onDot);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", onUp);
    window.removeEventListener("pointercancel", onCancel);
    if (ro) ro.disconnect();
    if (raf) cancelAnimationFrame(raf);
  };
}

/** `_initOneApp` — #one-app: parallax photo collage. */
export function initOneApp(): Cleanup | void {
  const sec = document.getElementById("one-app");
  if (!sec) return;
  const figs = $$("[data-oa]", sec);
  const txt = $("[data-oa-text]", sec);
  let raf = 0;
  const paint = () => {
    raf = 0;
    const r = sec.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const mid = (r.top + r.height / 2 - vh / 2);
    const enter = clamp((vh - r.top) / (vh * 0.42), 0, 1);
    const e = 1 - Math.pow(1 - enter, 3);
    figs.forEach((f, i) => {
      const sp = parseFloat(f.dataset.par || "") || 0;
      const k = clamp(e * 1.25 - i * 0.025, 0, 1);
      f.style.transform = "translate3d(0," + (mid * sp + (1 - k) * 60) + "px,0) scale(" + (0.86 + 0.14 * k) + ")";
      f.style.opacity = String(k);
    });
    if (txt) { txt.style.transform = "translate3d(0," + ((1 - e) * 50) + "px,0)"; txt.style.opacity = String(clamp(e * 1.6, 0, 1)); }
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
  window.addEventListener("scroll", on, SCROLL_OPTS);
  window.addEventListener("resize", on);
  paint();
  return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
}

/** `_initAppCard` — #app-card: the phone rises and tilts upright. */
export function initAppCard(): Cleanup | void {
  const q = (k: string) => $('[data-pc="' + k + '"]');
  const sec = document.getElementById("app-card"), stage = q("stage"), phone = q("phone"), left = q("left"), right = q("right");
  if (!sec || !stage || !phone) return;
  const blurEl = q("blur"), fadeEl = q("fade");
  let cur = 0, tgt = 0, raf = 0, last = 0;
  const target = () => {
    const r = sec.getBoundingClientRect();
    const H = window.innerHeight || 800;
    const pin = clamp(-r.top / Math.max(1, r.height - 2.1 * H), 0, 1);
    return pin;
  };
  const fade = (el: HTMLElement | null, p: number, a: number, b: number) => {
    if (!el) return;
    const t = eo(seg(p, a, b));
    el.style.opacity = String(t);
    el.style.filter = "none";
    el.style.transform = "translate3d(0," + ((1 - t) * 28).toFixed(2) + "px,0)";
  };
  const paint = (p: number) => {
    const H = stage.clientHeight || window.innerHeight;
    const mob = (stage.clientWidth || 1000) < 760;
    const startY = H * (mob ? 0.16 : 0.1);
    const t = eo(seg(p, 0.0, 0.4));
    const tl = eo(seg(p, 0.0, 0.4));
    phone.style.transform = "perspective(950px) translate3d(0," + ((1 - t) * startY).toFixed(2) + "px,0) rotateX(" + ((1 - tl) * 20).toFixed(2) + "deg)";
    const bo = 1 - seg(p, 0.15, 0.5);
    if (blurEl) blurEl.style.opacity = String(bo);
    if (fadeEl) fadeEl.style.opacity = String(0.25 + 0.75 * bo);
    fade(left, p, mob ? 0.06 : 0.14, mob ? 0.34 : 0.42);
    fade(right, p, 0.22, 0.5);
  };
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDtSafe(now, last);
    last = now;
    const d = tgt - cur;
    cur = Math.abs(d) < 0.0003 ? tgt : cur + d * (1 - Math.exp(-dt / 0.06));
    paint(cur);
    if (cur !== tgt) raf = requestAnimationFrame(tick); else last = 0;
  };
  const on = () => { tgt = target(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const rs = () => { tgt = target(); cur = tgt; paint(cur); };
  window.addEventListener("scroll", on, SCROLL_OPTS);
  window.addEventListener("resize", rs);
  rs();
  return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", rs); if (raf) cancelAnimationFrame(raf); };
}

/** `_initCardSec` — #physical-card slides in over #app-card; the card floats and follows the pointer. */
export function initCardSec(): Cleanup | void {
  const q = (k: string) => $('[data-cs="' + k + '"]');
  const sec = document.getElementById("physical-card"), card = q("card"), stage = q("stage"), shine = q("shine"), shadow = q("shadow");
  if (!sec || !card) return;
  let cur = 0, tgt = 0, raf = 0, last = 0, mx = 0, my = 0, cmx = 0, cmy = 0;
  const t0 = performance.now();
  const host = document.getElementById("app-card");
  const dimEl = $('[data-pc="dim"]');
  const target = () => {
    if (!host) return 1;
    const r = host.getBoundingClientRect();
    const H = window.innerHeight || 800;
    return clamp((-r.top - (r.height - 2.1 * H)) / H, 0, 1);
  };
  const fade = (el: HTMLElement | null, t: number, dy: number) => {
    if (!el) return;
    el.style.opacity = String(t);
    el.style.filter = "none";
    el.style.transform = "translate3d(0," + ((1 - t) * dy).toFixed(2) + "px,0)";
  };
  const paint = (now: number) => {
    const sl = eo(clamp(cur / 0.62, 0, 1));
    sec.style.transform = sl >= 1 ? "none" : "translate3d(" + ((1 - sl) * 100).toFixed(3) + "%,0,0)";
    sec.style.borderRadius = (36 * (1 - sl)).toFixed(1) + "px 0 0 " + (36 * (1 - sl)).toFixed(1) + "px";
    if (dimEl) dimEl.style.opacity = String(sl * 0.4);
    const p = clamp((cur - 0.18) / 0.82, 0, 1) * 1.0;
    fade(q("title"), eo(seg(p, 0.05, 0.4)), 30);
    const c = eo(seg(p, 0.12, 0.72));
    const float = Math.sin((now - t0) / 900) * 6 * c;
    const after = clamp(p - 1, 0, 0.6);
    const rx = (1 - c) * 62 + cmy * -9 + after * 14;
    const ry = (1 - c) * -18 + cmx * 12;
    const rz = (1 - c) * 8;
    card.style.opacity = String(clamp(c * 1.6, 0, 1));
    card.style.transform = "translate3d(0," + ((1 - c) * 140 + float).toFixed(2) + "px,0) rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg) rotateZ(" + rz.toFixed(2) + "deg) scale(" + (0.78 + 0.22 * c).toFixed(4) + ")";
    if (shadow) { shadow.style.opacity = String(c * 0.9); shadow.style.transform = "scale(" + (0.7 + 0.3 * c - float * 0.004).toFixed(3) + ")"; }
    if (shine) shine.style.transform = "translateX(" + (-60 + seg(p, 0.45, 1.0) * 120 + cmx * 12).toFixed(2) + "%)";
    fade(q("body"), eo(seg(p, 0.55, 0.9)), 26);
    fade(q("cta"), eo(seg(p, 0.65, 0.98)), 22);
  };
  const visible = () => { const r = host ? host.getBoundingClientRect() : sec.getBoundingClientRect(); return cur > 0.001 && r.bottom > 0 && r.top < (window.innerHeight || 800); };
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDtSafe(now, last);
    last = now;
    const k = 1 - Math.exp(-dt / 0.07);
    cur += (tgt - cur) * k; cmx += (mx - cmx) * k; cmy += (my - cmy) * k;
    paint(now);
    if (visible()) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const on = () => { tgt = target(); kick(); };
  const move = (e: PointerEvent) => {
    const r = (stage || card).getBoundingClientRect();
    mx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
    my = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
    kick();
  };
  const leave = () => { mx = 0; my = 0; kick(); };
  window.addEventListener("scroll", on, SCROLL_OPTS);
  window.addEventListener("resize", on);
  sec.addEventListener("pointermove", move);
  sec.addEventListener("pointerleave", leave);
  tgt = target(); cur = tgt; paint(performance.now()); kick();
  return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", on); sec.removeEventListener("pointermove", move); sec.removeEventListener("pointerleave", leave); if (raf) cancelAnimationFrame(raf); };
}

/**
 * `_initVirtual` — #virtual-cards: the card animation plays as a video; the
 * section's entrance and the sheet that drops over it still follow the scroll.
 *
 * The design animated three 3D cards dropping into a phone, a halo and the
 * phone's screen on every frame (t = 0 … 6.6s from the moment the section is
 * 30% in view). That is now a pre-rendered video of exactly that timeline
 * (public/assets/vc-anim-2.mp4, recorded frame by frame from the original code
 * at 60fps on a 1920×1000 desktop), started at the same moment. The same file
 * serves every screen (the user's choice; home/extra.ts sizes it), is loaded
 * once the section is near, and plays once; scrolling back above the section
 * rewinds it, as the design restarted its timeline. With reduced motion the
 * video is never loaded and its poster is the last frame.
 */
export function initVirtual(): Cleanup | void {
  const sec = document.getElementById("virtual-cards");
  if (!sec) return;
  const q = (k: string) => $('[data-vc="' + k + '"]', sec);
  const scene = q("scene"), copy = q("copy");
  const video = q("video") as HTMLVideoElement | null;
  const eio5 = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
  const dropEl = q("drop"), dropDim = q("dropdim");
  const dphones = $$('[data-dp="phone"], [data-dp="text"]', sec);
  // #pillars follows this section in the normal flow (it used to slide over
  // its last screen; removed at the user's request, Dec 2026). Once #pillars
  // reaches the top of the screen this section is out of view: its scene is
  // hidden and the video swapped for its still (see home/extra.ts).
  const cover = document.getElementById("pillars");
  const covered = () => !!cover && cover.getBoundingClientRect().top <= 0;
  const reduced = !!window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  // The video (public/assets/vc-anim-2.mp4: 1920×1000, 60fps, 1.2 MB; the
  // first cut was 2400×1250 and 6 MB) is fetched whole before it may play:
  // streamed from the host it stalled mid-animation on slower connections and
  // dropped frames while it decoded. Until it is in memory the element shows
  // its first frame (its CSS background) and the timeline waits for it.
  let loaded = false, ready = false, done = false, blobUrl = "";
  let aborter: AbortController | null = null;
  const SRC = "/assets/vc-anim-2.mp4";
  const onReady = () => { ready = true; paint(); };
  const load = () => {
    if (!video || reduced || loaded) return;
    loaded = true;
    video.preload = "auto";
    video.addEventListener("canplaythrough", onReady, { once: true });
    const direct = () => { if (!video.src) video.src = SRC; };
    if (typeof fetch !== "function" || typeof URL.createObjectURL !== "function") { direct(); return; }
    aborter = typeof AbortController === "function" ? new AbortController() : null;
    fetch(SRC, aborter ? { signal: aborter.signal } : undefined)
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); })
      .then((b) => { blobUrl = URL.createObjectURL(b); video.src = blobUrl; })
      .catch((e) => { if (!(e && e.name === "AbortError")) direct(); });
  };
  // Once #pillars has covered the section, the <video> is swapped for a plain
  // <div> showing a still of its last frame (it carries data-vc="video" too,
  // so the same CSS sizes and masks it). A <video> that comes back into view
  // after being covered by #pillars cost a 50-100ms frame on the way back up:
  // the "lag" when scrolling up out of #pillars. The swap happens only while
  // the section is covered (never in view, where it blinked) and only once
  // the still has been decoded. When the video ends it simply stays paused on
  // its last frame. Scrolling back above the section (the reset below) puts
  // the video back, rewound, for the next entrance.
  const STILL = "/assets/vc-anim-last.webp";
  const still = document.createElement("div");
  still.dataset.vc = "video";
  still.setAttribute("aria-hidden", "true");
  still.style.backgroundImage = 'url("' + STILL + '")';
  let stillReady = false;
  if (!reduced && typeof Image === "function") {
    const im = new Image();
    im.src = STILL;
    const ok = () => { stillReady = true; };
    if (typeof im.decode === "function") im.decode().then(ok, ok); else im.onload = ok;
  }
  const finish = () => {
    if (!video || done || !loaded || !stillReady) return;
    done = true;
    video.pause();
    video.replaceWith(still);
  };
  const unfinish = () => {
    if (!video || !done) return;
    done = false;
    still.replaceWith(video);
  };
  let dcur = 0;
  let raf = 0, last = 0, en = 0, start = -1;
  const enter = () => { const r = sec.getBoundingClientRect(); const H = window.innerHeight || 800; return clamp((H - r.top) / H, 0, 1); };
  // Keep the video in step with the timeline: rewound before it starts,
  // playing once it has (from wherever it is: a file that arrives late starts
  // late rather than skipping the cards' entrance).
  const sync = () => {
    if (!video || !loaded || done) return;
    if (start < 0) { if (!video.paused) video.pause(); if (video.currentTime !== 0 && video.readyState > 0) video.currentTime = 0; return; }
    if (ready && video.paused && !video.ended) video.play().catch(() => {});
  };
  const paint = () => {
    const e = eo(en);
    if (scene) { scene.style.opacity = String(clamp(en * 1.4, 0, 1)); scene.style.transform = "translate3d(0," + ((1 - e) * 140).toFixed(1) + "px,0)"; }
    if (copy) { copy.style.opacity = String(clamp(en * 1.6 - 0.3, 0, 1)); copy.style.transform = "translate3d(0," + ((1 - e) * 40).toFixed(1) + "px,0)"; }
    sync();
  };
  const tick = (now: number) => {
    raf = 0;
    // Hidden below desktop width (home/extra.ts): nothing to animate or load.
    if (!sec.getClientRects().length) { last = 0; return; }
    const dt = frameDtSafe(now, last);
    last = now;
    const tg = enter();
    const r = sec.getBoundingClientRect();
    const H0 = window.innerHeight || 800;
    const dt2 = clamp((-r.top - 0.9 * H0) / H0, 0, 1);
    dcur += (dt2 - dcur) * (1 - Math.exp(-dt / 0.08)); if (Math.abs(dt2 - dcur) < 0.0005) dcur = dt2;
    if (dropEl) {
      const dp = eio5(dcur);
      dropEl.style.transform = dcur >= 1 ? "none" : "translate3d(0," + (101 * (1 - dp)).toFixed(3) + "%,0)";
      dropEl.style.borderRadius = (40 * (1 - dp)).toFixed(1) + "px " + (40 * (1 - dp)).toFixed(1) + "px 0 0";
      if (dropDim) dropDim.style.opacity = String(dp * 0.35);
      dropEl.style.boxShadow = dcur >= 0.999 ? "none" : "0 -30px 80px rgba(11,40,46," + (0.25 * (1 - dp)).toFixed(3) + ")";
      dphones.forEach((ph, i) => {
        const k = eo(clamp((dcur - 0.35 - i * 0.12) / 0.5, 0, 1));
        ph.style.opacity = String(k);
        ph.style.transform = "translate3d(0," + ((1 - k) * 70).toFixed(1) + "px,0) scale(" + (0.96 + 0.04 * k).toFixed(4) + ")";
      });
    }
    en += (tg - en) * (1 - Math.exp(-dt / 0.14));
    if (Math.abs(tg - en) < 0.0005) en = tg;
    if (start < 0 && tg > 0.3) start = now;
    if (r.top < H0 * 2.5 && r.bottom > -H0) load();
    paint();
    const hid = covered();
    if (hid !== (sec.dataset.covered === "1")) sec.dataset.covered = hid ? "1" : "0";
    if (hid) finish();
    // Only the entrance and the drop need frames now; the video runs itself.
    const moving = en !== tg || dcur !== dt2;
    if (r.bottom > 0 && r.top < H0 && !hid && moving) raf = requestAnimationFrame(tick);
    else { last = 0; if (r.top >= H0) { start = -1; en = 0; unfinish(); paint(); } }
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  const onResize = kick;
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  window.addEventListener("resize", onResize);
  en = enter(); paint(); kick();
  return () => {
    window.removeEventListener("scroll", kick, true);
    window.removeEventListener("resize", onResize);
    if (raf) cancelAnimationFrame(raf);
    if (aborter) aborter.abort();
    if (video) { video.pause(); video.removeEventListener("canplaythrough", onReady); if (done) still.replaceWith(video); }
    if (blobUrl) URL.revokeObjectURL(blobUrl);
  };
}

/** `_initInside` — #inside-app: app screens sweep across with their captions. */
export function initInside(): Cleanup | void {
  const sec = document.getElementById("inside-app");
  if (!sec) return;
  const fcCards = $$('[data-fc="card"]', sec);
  const txts = $$('[data-ia="txt"]', sec);
  const edges = fcCards.map((cd) => $$(':scope > div > span[aria-hidden="true"]', cd));
  const edgeOn = fcCards.map(() => true);
  const head = $('[data-ia="head"]', sec);
  const h2 = head ? head.querySelector("h2") : null;
  const A = 0.22, B = 0.5, C = 0.72, D = 0.5;
  let fcCur = -0.05, raf = 0, last = 0, hd = 0, iaW = -1;
  // Width of the widest caption heading on one line (they are nowrap on desktop).
  const headW = () => txts.reduce((m, t) => {
    const h = t.querySelector("h3");
    if (!h) return m;
    const r = document.createRange(); r.selectNodeContents(h);
    return Math.max(m, r.getBoundingClientRect().width);
  }, 0);
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800, W = window.innerWidth || 1200, r0 = sec.getBoundingClientRect();
    const S = scaleVar();
    const ht = clamp((H - r0.top) / (H * 0.7), 0, 1);
    hd += (ht - hd) * (1 - Math.exp(-dt / 0.12)); if (Math.abs(ht - hd) < 0.001) hd = ht;
    const f = clamp((H * 0.15 - r0.top) / Math.max(1, r0.height - H * 2.75), 0, 1);
    // heading: centre -> top
    if (head) {
      const k = eo(hd), m = eio(clamp((-r0.top) / (H * 0.5), 0, 1));
      const hh = h2 ? h2.offsetHeight : 120, sc = 1 - 0.34 * m;
      const ty = -(H / 2 - (28 * S + (hh * sc) / 2)) * m;
      head.style.opacity = k.toFixed(3);
      head.style.transform = "translate3d(0," + (ty + (1 - k) * 60).toFixed(1) + "px,0) scale(" + sc.toFixed(4) + ")";
    }
    const N = fcCards.length;
    const fp = clamp((f - 0.04) / 0.96, 0, 1);
    const tg = -0.02 + fp * ((N - 1) * D + 0.6);
    fcCur += (tg - fcCur) * (1 - Math.exp(-dt / 0.09)); if (Math.abs(tg - fcCur) < 0.0003) fcCur = tg;
    const w = fcCards.length ? fcCards[0].offsetWidth : 250;
    const gap = Math.max(20, w * 0.18);
    // Desktop: the phone + caption group starts at 240px or sits centred,
    // whichever is further right (it used to hug the nav pill at 150px; the
    // user asked for it a little to the right), never left of 150px and never so far right that the widest one-line
    // heading runs off the screen.
    let focusLeft = W > 760 ? 32 : 14;
    if (W > 1080) {
      if (iaW < 0) iaW = headW();
      const room = W - w - gap - iaW - 48;
      const centre = (W - (w + gap + Math.max(iaW, 560 * S))) / 2;
      focusLeft = Math.max(150 * S, Math.min(room, Math.max(centre, 240 * S)));
    }
    const focusX = focusLeft + w / 2 - W / 2;
    const startX = W / 2 + w * 0.9, endX = -W / 2 - w * 0.9;
    const tLeft = focusLeft + w + gap, tW = Math.max(120, Math.min(640 * S, W - tLeft - (W > 760 ? 48 : 12)));
    const cy = H * (W <= 760 ? 0.03 : 0.05);
    fcCards.forEach((cd, n) => {
      let c = fcCur - n * D;
      if (n === N - 1) c = Math.min(c, B - 0.001);
      const tx = txts[n];
      if (c <= 0 || c >= C) {
        cd.style.opacity = "0"; cd.style.visibility = "hidden";
        if (tx) { tx.style.opacity = "0"; tx.style.visibility = "hidden"; }
        return;
      }
      cd.style.visibility = "visible";
      let x: number, ry: number, sc: number;
      if (c < A) { const q = eio(c / A); x = startX + (focusX - startX) * q; ry = 52 * Math.pow(1 - q, 1.2); sc = 0.84 + 0.16 * q; }
      else if (c <= B) { x = focusX; ry = 0; sc = 1; }
      else { const q = eio((c - B) / (C - B)); x = focusX + (endX - focusX) * q; ry = -52 * q; sc = 1 - 0.12 * q; }
      const op = Math.min(clamp(c / 0.06, 0, 1), clamp((C - c) / 0.04, 0, 1));
      cd.style.opacity = op.toFixed(3);
      cd.style.transform = "translate3d(" + x.toFixed(1) + "px," + cy.toFixed(1) + "px,0) rotateY(" + ry.toFixed(2) + "deg) scale(" + sc.toFixed(4) + ")";
      const wantEdge = Math.abs(ry) > 6;
      if (wantEdge !== edgeOn[n]) { edgeOn[n] = wantEdge; edges[n].forEach((e) => { e.style.display = wantEdge ? "" : "none"; }); }
      if (tx) {
        const tin = eo(clamp((c - 0.12) / 0.1, 0, 1));
        const tout = n === N - 1 ? 0 : eo(clamp((c - (B - 0.07)) / 0.07, 0, 1));
        const o = tin * (1 - tout);
        tx.style.visibility = o > 0.001 ? "visible" : "hidden";
        tx.style.opacity = o.toFixed(3);
        tx.style.width = tW.toFixed(0) + "px";
        tx.style.transform = "translate3d(" + (tLeft + (1 - tin) * 40).toFixed(1) + "px,calc(-50% + " + (cy - tout * 24).toFixed(1) + "px),0)";
      }
    });
    if (r0.bottom > 0 && r0.top < H) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  const onResize = () => { iaW = -1; kick(); };
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  window.addEventListener("resize", onResize);
  kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", onResize); if (raf) cancelAnimationFrame(raf); };
}

/**
 * `_initPillars` — #pillars: hover / click / Enter opens a panel.
 *
 * Hover differs from the design on purpose. The design opened a panel on
 * `mouseenter` after 90ms, but opening animates every panel's width for .85s,
 * which slides the panels under a cursor that has not moved: the browser then
 * fires `mouseenter` on the neighbour, that one opens, the row slides back,
 * and the panels flip back and forth ("glitching"). Here hover only counts
 * when the pointer really moves, it has to stay over one panel for 90ms (moving
 * within it is fine), no switch happens while the row is still animating, and the
 * panel is picked from the settled layout. Click and the keyboard open a panel
 * immediately, as before.
 */
export function initPillars(): Cleanup | void {
  const row = $('[data-px="row"]');
  if (!row) return;
  const panels = $$('[data-px="panel"]', row);
  const canHover = !!(window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches);
  const DWELL = 90, SETTLE = 850; // ms; DWELL is the design's; SETTLE matches the .85s flex-grow transition
  let timer = 0, pending = -1, lockUntil = 0, lastX = -1, lastY = -1;
  let current = Math.max(0, panels.findIndex((p) => p.dataset.open === "1"));
  const open = (idx: number) => {
    if (idx !== current) lockUntil = performance.now() + SETTLE;
    current = idx;
    panels.forEach((p, i) => { const on = i === idx; p.dataset.open = on ? "1" : "0"; p.setAttribute("aria-expanded", on ? "true" : "false"); });
  };
  const cancel = () => { clearTimeout(timer); timer = 0; pending = -1; };
  // The panel under the pointer now, read from the layout as it is.
  // The panel whose box holds the point, read from the layout as it is. Boxes,
  // not hit testing: a panel's rounded corners are outside it for hit testing,
  // so a pointer resting on a corner flickered in and out of :hover with every
  // pixel it moved, restarting the highlight each time.
  const at = (x: number, y: number) => panels.findIndex((p) => {
    const r = p.getBoundingClientRect();
    return x >= r.left && x < r.right && y >= r.top && y < r.bottom;
  });
  const under = () => (lastX < 0 ? -1 : at(lastX, lastY));
  // The hover highlight on a closed panel (data-hot; CSS in home/extra.ts).
  let hot = -1;
  const setHot = (idx: number) => {
    if (idx === hot) return;
    hot = idx;
    panels.forEach((p, i) => { if (i === idx) p.dataset.hot = "1"; else delete p.dataset.hot; });
  };
  const schedule = (idx: number) => {
    if (idx === pending) return; // already waiting for this one: keep the clock running
    clearTimeout(timer);
    pending = idx;
    // wait out the rest of the width animation, and at least the dwell time
    timer = window.setTimeout(fire, Math.max(DWELL, lockUntil - performance.now()));
  };
  function fire() {
    timer = 0; pending = -1;
    // Decide on the settled layout, not on where the pointer was when the
    // timer started: the panels may have slid since.
    const idx = under();
    if (idx < 0 || idx === current) return;
    if (performance.now() < lockUntil) { schedule(idx); return; }
    open(idx);
  }
  const onMove = (e: PointerEvent) => {
    if (!canHover || e.pointerType !== "mouse" || window.innerWidth <= 760) return;
    // Panels sliding under a still cursor is not movement (browsers send a
    // pointermove with unchanged coordinates when the layout moves).
    if (e.clientX === lastX && e.clientY === lastY) return;
    lastX = e.clientX; lastY = e.clientY;
    const idx = at(lastX, lastY);
    setHot(idx);
    if (idx < 0 || idx === current) { cancel(); return; }
    schedule(idx);
  };
  const onLeave = () => { cancel(); setHot(-1); lastX = lastY = -1; };
  row.addEventListener("pointermove", onMove);
  row.addEventListener("pointerleave", onLeave);
  // A mouse press must not focus the panel: some browsers (Safari) then match
  // :focus-visible and draw the keyboard ring (box-shadow 0 0 0 3px #118EA3)
  // round the panel that was just clicked. Tab + Enter still shows the ring.
  const noMouseFocus = (e: MouseEvent) => e.preventDefault();
  const hs: [HTMLElement, () => void, (e: KeyboardEvent) => void][] = [];
  panels.forEach((p, i) => {
    const onClick = () => { cancel(); open(i); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cancel(); open(i); } };
    p.addEventListener("click", onClick); p.addEventListener("keydown", onKey);
    p.addEventListener("mousedown", noMouseFocus);
    hs.push([p, onClick, onKey]);
  });
  return () => {
    clearTimeout(timer);
    setHot(-1);
    row.removeEventListener("pointermove", onMove);
    row.removeEventListener("pointerleave", onLeave);
    hs.forEach(([p, c, k]) => { p.removeEventListener("click", c); p.removeEventListener("keydown", k); p.removeEventListener("mousedown", noMouseFocus); });
  };
}

/** `_initPlansSlide` — #plans slides in from the right over #inside-app. */
export function initPlansSlide(): Cleanup | void {
  const sec = document.getElementById("plans"), wrap = $('[data-pl="wrap"]');
  if (!sec || !wrap) return;
  const dim = $('[data-ia="dim"]');
  let cur = 0, raf = 0, last = 0;
  const paint = () => {
    const sl = eo(cur);
    if (cur >= 1) { sec.style.visibility = ""; sec.style.transform = "none"; sec.style.borderRadius = "0"; sec.style.boxShadow = "none"; }
    else if (sl < 0.001) {
      // Not slid in yet: hidden, shadow and all. While the section is still
      // scrolling up into place its left shadow showed at the screen's right
      // edge, so it looked as if it rose from below before sliding in; now it
      // only ever comes in from the right, like #physical-card.
      sec.style.transform = "translate3d(100%,0,0)"; sec.style.boxShadow = "none"; sec.style.visibility = "hidden";
    } else {
      sec.style.visibility = "";
      sec.style.transform = "translate3d(" + ((1 - sl) * 100).toFixed(3) + "%,0,0)";
      const rr = (36 * (1 - sl)).toFixed(1) + "px";
      sec.style.borderRadius = rr + " 0 0 " + rr;
      sec.style.boxShadow = "-30px 0 70px rgba(14,21,18," + (0.18 * (1 - sl * 0.6)).toFixed(3) + ")";
    }
    if (dim) dim.style.opacity = String(sl * 0.35);
  };
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDt(now, last); last = now;
    const H = window.innerHeight || 800;
    const wt = wrap.getBoundingClientRect().top;
    const tg = clamp(-wt / (H * 0.9), 0, 1);
    cur += (tg - cur) * (1 - Math.exp(-dt / 0.06)); if (Math.abs(tg - cur) < 0.0005) cur = tg;
    // Once the section is no longer pinned (scrolling back up) it is out: the
    // last sliver of the slide would otherwise be seen moving down.
    if (wt > 0) cur = 0;
    paint();
    if (cur !== tg) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) raf = requestAnimationFrame(tick); };
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  window.addEventListener("resize", kick);
  kick();
  return () => { window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf); };
}

/** `_initPlans` — the plan cards rise in one by one. */
export function initPlans(): Cleanup | void {
  const sec = document.getElementById("plans");
  if (!sec) return;
  const items = [$('[data-pl="title"]', sec)].concat($$('[data-pl="card"]', sec)).filter((x): x is HTMLElement => !!x);
  const cur = items.map(() => 0);
  let raf = 0, last = 0;
  const tick = (now: number) => {
    raf = 0;
    const dt = frameDtSafe(now, last);
    last = now;
    const H = window.innerHeight || 800, k = 1 - Math.exp(-dt / 0.12);
    let moving = false;
    items.forEach((el, i) => {
      const r = el.getBoundingClientRect();
      const tg = clamp((H - r.top) / (H * 0.35), 0, 1);
      cur[i] += (tg - cur[i]) * k;
      if (Math.abs(tg - cur[i]) > 0.001) moving = true; else cur[i] = tg;
      const e = eo(cur[i]);
      el.style.opacity = String(e);
      el.style.transform = "translate3d(0," + ((1 - e) * 70).toFixed(1) + "px,0)";
    });
    if (moving) raf = requestAnimationFrame(tick); else last = 0;
  };
  const kick = () => { if (!raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  window.addEventListener("scroll", kick, SCROLL_OPTS);
  window.addEventListener("resize", kick);
  kick();
  // Dots under the swiped cards (phones, portrait tablets): they follow the
  // row's scroll, and a tap on one scrolls its card into view. Both listen on
  // the document and look the row up each time, so they keep working if
  // React replaces the cards' elements.
  const row = () => sec.querySelector<HTMLElement>('[data-pl="grid"]');
  const markDots = () => {
    const grid = row(), dots = sec.querySelector<HTMLElement>('[data-pl="dots"]');
    if (!grid || !dots) return;
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('[data-pl="card"]'));
    const S = scaleVar(), g = grid.getBoundingClientRect();
    let best = 0, bd = Infinity;
    cards.forEach((c, i) => { const d = Math.abs(c.getBoundingClientRect().left - g.left - 24 * S); if (d < bd) { bd = d; best = i; } });
    if (grid.scrollLeft > 0 && grid.scrollLeft + grid.clientWidth >= grid.scrollWidth - 2) best = cards.length - 1;
    Array.from(dots.children).forEach((d, i) => {
      const el = d as HTMLElement;
      el.style.width = (i === best ? 22 : 8) * S + "px";
      el.style.backgroundColor = i === best ? "#118EA3" : "rgba(17,142,163,0.25)";
    });
  };
  const onRowScroll = (e: Event) => { const t = e.target as HTMLElement | null; if (t && t.getAttribute && t.getAttribute("data-pl") === "grid") markDots(); };
  const onDot = (e: Event) => {
    const b = (e.target as HTMLElement | null)?.closest?.('[data-pl="dots"] [data-dot]');
    const grid = row();
    if (!b || !grid) return;
    const c = grid.querySelectorAll<HTMLElement>('[data-pl="card"]')[Number(b.getAttribute("data-dot"))];
    if (c) grid.scrollTo({ left: c.offsetLeft - grid.offsetLeft - 24 * scaleVar(), behavior: reducedMotion() ? "auto" : "smooth" });
  };
  document.addEventListener("scroll", onRowScroll, { capture: true, passive: true });
  document.addEventListener("click", onDot);
  window.addEventListener("resize", markDots);
  markDots();
  return () => {
    window.removeEventListener("scroll", kick, true); window.removeEventListener("resize", kick); if (raf) cancelAnimationFrame(raf);
    document.removeEventListener("scroll", onRowScroll, true);
    document.removeEventListener("click", onDot);
    window.removeEventListener("resize", markDots);
  };
}
