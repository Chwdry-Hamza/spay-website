import { $, SCROLL_OPTS, reducedMotion, type Cleanup } from "./util";
import { getLenis } from "./lenis";

/**
 * Snap scrolling — one small scroll moves a whole section into place, in both
 * directions. Shared engine for `_initSnapOne` (homepage) and `_initSnap`
 * (every other page); the two differ only in which ranges and section
 * entries they snap to.
 *
 * The design looked for the element that actually scrolls (the preview
 * scrolls <body>). On the site the scroller is always the window.
 */
type Range = [d: number, a: number, b: number];

function snapEngine(enters: HTMLElement[], ranges: () => Range[]): Cleanup {
  const reduce = reducedMotion();
  const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  let lastY: number | null = null, busy = false, raf = 0, until = 0, safety = 0;
  const getY = () => window.scrollY;
  // "instant": the root layout puts scroll-behavior:smooth on <html>; this loop
  // animates the position itself, one frame at a time.
  const setY = (y: number) => window.scrollTo({ top: y, left: 0, behavior: "instant" });
  const go = (dy: number) => {
    if (Math.abs(dy) < 2) return;
    busy = true;
    const from = getY(), to = Math.max(0, from + dy), dur = reduce ? 1 : Math.min(850, Math.max(420, Math.abs(dy) * 0.9));
    const done = () => { clearTimeout(safety); raf = 0; busy = false; until = performance.now() + 120; lastY = getY(); };
    // With Lenis (lenis.ts) the snap is Lenis' own animation: setting the
    // position underneath it would fight its smoothing. `lock` holds off the
    // wheel meanwhile (Lenis ignores the preventDefault in `block`). A touch
    // scroll can cancel it without onComplete, hence the safety timer.
    const lenis = getLenis();
    clearTimeout(safety);
    if (lenis) {
      safety = window.setTimeout(done, dur + 300);
      lenis.scrollTo(to, { duration: dur / 1000, easing: eio, lock: true, force: true, onComplete: done });
      return;
    }
    const t0 = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - t0) / dur);
      setY(from + (to - from) * eio(t));
      if (t < 1) raf = requestAnimationFrame(step);
      else done();
    };
    raf = requestAnimationFrame(step);
  };
  const onScroll = () => {
    const y = getY();
    if (busy) { lastY = y; return; }
    const prev = lastY; lastY = y;
    if (prev === null || performance.now() < until) return;
    const dir = y - prev; if (Math.abs(dir) < 1) return;
    const H = window.innerHeight || 800;
    for (const [d, a, b] of ranges()) {
      if (b - a < 4 || d <= a + 1 || d >= b - 1) continue;
      go(dir > 0 ? b - d : a - d); return;
    }
    // Only sections that are shown: a hidden one (#virtual-cards below
    // desktop width) has a top of 0, which would stop the snap back up.
    const shown = enters.filter((el) => el.getClientRects().length > 0);
    for (const el of shown) {
      const top = el.getBoundingClientRect().top;
      if (dir > 0 && top > 2 && top < H - 6) { go(top); return; }
      if (dir < 0 && top > 6 && top < H - 2) {
        const k = shown.indexOf(el), pv = k > 0 ? shown[k - 1].getBoundingClientRect().top : -Infinity;
        go(Math.max(top - H, Math.min(pv, top))); return;
      }
    }
  };
  // While a snap is running, wheel and touch input is swallowed so the user
  // cannot fight the animation.
  const block = (e: Event) => { if (busy) e.preventDefault(); };
  lastY = getY();
  window.addEventListener("scroll", onScroll, SCROLL_OPTS);
  window.addEventListener("wheel", block, { passive: false, capture: true });
  window.addEventListener("touchmove", block, { passive: false, capture: true });
  return () => {
    window.removeEventListener("scroll", onScroll, true);
    window.removeEventListener("wheel", block, true);
    window.removeEventListener("touchmove", block, true);
    if (raf) cancelAnimationFrame(raf);
    clearTimeout(safety);
  };
}

/** `_initSnapOne` — homepage. */
export function initSnapOne(): Cleanup {
  const enters = ["#one-app", "#app-card", "#virtual-cards", "#pillars", "#inside-app", "#cta"].map((q) => $(q)).filter((x): x is HTMLElement => !!x);
  const hero = $("#top"), plans = $('[data-pl="wrap"]');
  const getY = () => window.scrollY;
  return snapEngine(enters, () => {
    const H = window.innerHeight || 800, y = getY(), out: Range[] = [];
    if (hero) { const d = -hero.getBoundingClientRect().top, a = d - y; out.push([d, a, a + Math.max(0, hero.offsetHeight - 2 * H)]); }
    const ac = $("#app-card");
    if (ac) { const a2 = ac.offsetHeight - 2.1 * H; const dd = -ac.getBoundingClientRect().top; out.push([dd, 0, a2]); out.push([dd, a2, a2 + H]); }
    if (plans) out.push([-plans.getBoundingClientRect().top, 0, Math.max(H * 0.9, plans.offsetHeight - H)]);
    return out;
  });
}

/**
 * `_initSnap` — the other pages. `enters` are the sections that snap to the
 * top of the screen; `ranges` are the sticky sections snapped end to end
 * ("hero" = the pinned about-hero, "plain" = any other pinned section).
 */
export function initSnap(enterSel: string[], rangeSel: [kind: "hero" | "plain", sel: string][]): Cleanup {
  const enters = enterSel.map((q) => $(q)).filter((x): x is HTMLElement => !!x);
  const rangeDefs = rangeSel.map(([k, q]) => [k, $(q)] as const).filter((x): x is readonly ["hero" | "plain", HTMLElement] => !!x[1]);
  return snapEngine(enters, () => {
    const H = window.innerHeight || 800, y = window.scrollY;
    return rangeDefs.map(([k, el]): Range => {
      const d = -el.getBoundingClientRect().top;
      if (k === "hero") { const a = d - y; return [d, a, a + Math.max(0, el.offsetHeight - 2 * H)]; }
      return [d, 0, Math.max(H * 0.9, el.offsetHeight - H)];
    });
  });
}
