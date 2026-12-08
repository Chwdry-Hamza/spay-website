import { $, $$, SCROLL_OPTS, type Cleanup } from "./util";
import { APP_STORE_URL, PLAY_STORE_URL } from "@/lib/appStore";

/** `_initNav` — the (always hidden, see Header) hamburger panel. */
export function initNav(): Cleanup | void {
  const btn = $('[data-r="hdr-toggle"]');
  const panel = $('[data-r="hdr-panel"]');
  if (!btn || !panel) return;
  const close = () => { delete panel.dataset.open; btn.setAttribute("aria-expanded", "false"); };
  const onBtn = () => {
    if (panel.dataset.open) { close(); return; }
    panel.dataset.open = "1";
    btn.setAttribute("aria-expanded", "true");
  };
  const onPanel = (e: MouseEvent) => { if ((e.target as Element).closest("a")) close(); };
  const onResize = () => { if (window.innerWidth > 1080) close(); };
  btn.addEventListener("click", onBtn);
  panel.addEventListener("click", onPanel);
  window.addEventListener("resize", onResize);
  return () => {
    btn.removeEventListener("click", onBtn);
    panel.removeEventListener("click", onPanel);
    window.removeEventListener("resize", onResize);
  };
}

/** `_initFooter` — parallax on the footer sky. */
export function initFooter(): Cleanup | void {
  const root = $('[data-ft="root"]');
  if (!root) return;
  const scene = $('[data-ft="scene"]', root);
  let raf = 0;
  const paint = () => {
    raf = 0;
    const r = root.getBoundingClientRect();
    const H = window.innerHeight || 800;
    if (!scene || r.top > H || r.bottom < 0) return;
    const p = Math.max(0, Math.min(1, (H - r.top) / (r.height + H)));
    scene.style.transform = "translate3d(0," + ((p - 0.5) * 60).toFixed(1) + "px,0) scale(1.04)";
  };
  const on = () => { if (!raf) raf = requestAnimationFrame(paint); };
  window.addEventListener("scroll", on, SCROLL_OPTS);
  window.addEventListener("resize", on);
  paint();
  return () => { window.removeEventListener("scroll", on, true); window.removeEventListener("resize", on); if (raf) cancelAnimationFrame(raf); };
}

/**
 * The store for this device when it is a phone or tablet, else null (a
 * computer). iPadOS Safari reports a Mac User-Agent, so a "Mac" with a
 * touch screen is an iPad (no Mac has one).
 */
function mobileStore(): string | null {
  const ua = navigator.userAgent || "";
  if (/android/i.test(ua)) return PLAY_STORE_URL;
  if (/iphone|ipad|ipod/i.test(ua)) return APP_STORE_URL;
  if (/macintosh/i.test(ua) && navigator.maxTouchPoints > 1) return APP_STORE_URL;
  return null;
}

/**
 * `_initGetApp` — any [data-getapp] link.
 *
 * A store badge (data-getapp="apple" / "play") means that store: on a
 * computer it opens the "Get the SPay app" dialog showing only that store's
 * QR code; on a phone or tablet it simply opens that store's link.
 *
 * A plain "Get app" button (data-getapp="") names no store, so the device
 * decides: a phone or tablet goes straight to its own store (Google Play on
 * Android, the App Store on iPhone and iPad); a computer gets the dialog with
 * the App Store code on a Mac and the Google Play code anywhere else.
 */
export function initGetApp(): Cleanup | void {
  const root = $('[data-gm="root"]');
  if (!root) return;
  const bd = $('[data-gm="backdrop"]', root)!, card = $('[data-gm="card"]', root)!, close = $('[data-gm="close"]', root);
  const qrs = $$("[data-gm-qr]", root);
  let open = false, t = 0;
  const show = (v: boolean, store: "apple" | "play" = "apple") => {
    open = v; clearTimeout(t);
    if (v) {
      qrs.forEach((f) => { f.style.display = f.dataset.gmQr === store ? "flex" : "none"; });
      root.style.visibility = "visible"; root.style.pointerEvents = "auto";
      requestAnimationFrame(() => { bd.style.opacity = "1"; card.style.opacity = "1"; card.style.transform = "translate3d(0,0,0) scale(1)"; });
      if (close) close.focus();
    } else {
      bd.style.opacity = "0"; card.style.opacity = "0"; card.style.transform = "translate3d(0,40px,0) scale(0.96)";
      t = window.setTimeout(() => { root.style.visibility = "hidden"; root.style.pointerEvents = "none"; }, 380);
    }
  };
  const onClick = (e: MouseEvent) => {
    const target = e.target as Element | null;
    const a = target?.closest && target.closest("[data-getapp]");
    if (a) {
      e.preventDefault();
      const kind = a.getAttribute("data-getapp");
      const badge = kind === "apple" || kind === "play" ? kind : null;
      const mobile = mobileStore();
      if (mobile) { window.location.href = badge ? (badge === "play" ? PLAY_STORE_URL : APP_STORE_URL) : mobile; return; }
      show(true, badge ?? (/mac/i.test(navigator.userAgent) ? "apple" : "play"));
      return;
    }
    if (open && (target === bd || (close && target && close.contains(target)))) show(false);
  };
  const onKey = (e: KeyboardEvent) => { if (open && e.key === "Escape") show(false); };
  document.addEventListener("click", onClick, true);
  document.addEventListener("keydown", onKey);
  return () => { clearTimeout(t); document.removeEventListener("click", onClick, true); document.removeEventListener("keydown", onKey); };
}

/**
 * The tail of every artboard's componentDidMount: the header hairline
 * ([data-hdr-line]) and the [data-reveal] scroll-in. Neither hook is used by
 * the current markup, but the reveal also sets the page's horizontal clip.
 */
export function initReveal(motion = true): Cleanup {
  const offs: Cleanup[] = [];
  const line = $("[data-hdr-line]");
  if (line) {
    const sent = document.createElement("div");
    sent.setAttribute("data-hdr-sentinel", "");
    sent.style.cssText = "position:absolute;top:0;left:0;width:1px;height:6px;pointer-events:none;opacity:0";
    document.body.prepend(sent);
    const setLine = (on: boolean) => { line.style.opacity = on ? "1" : "0"; };
    const lineScroll = () => {
      const y = window.scrollY || document.body.scrollTop || document.documentElement.scrollTop || 0;
      setLine(y <= 6 && sent.getBoundingClientRect().top > -6);
    };
    window.addEventListener("scroll", lineScroll, SCROLL_OPTS);
    document.addEventListener("scroll", lineScroll, SCROLL_OPTS);
    lineScroll();
    offs.push(() => { window.removeEventListener("scroll", lineScroll, true); document.removeEventListener("scroll", lineScroll, true); sent.remove(); });
  }
  const reveal = (n: HTMLElement) => { n.style.opacity = "1"; n.style.transform = "none"; };
  const all = () => $$("[data-reveal]");
  const showAll = () => all().forEach(reveal);
  window.addEventListener("beforeprint", showAll);
  offs.push(() => { showAll(); window.removeEventListener("beforeprint", showAll); });
  const done = () => offs.forEach((f) => f());
  if (motion === false || typeof IntersectionObserver === "undefined") { showAll(); return done; }
  // The design sets overflow-x:hidden here. On the real site that would make
  // <body> a scroll container and break every position:sticky (the preview
  // scrolls <body> itself); `clip` clips the same way without that.
  const prevOverflow = document.body.style.overflowX;
  document.body.style.overflowX = "clip";
  offs.push(() => { document.body.style.overflowX = prevOverflow; });
  const offFor = (n: HTMLElement) => {
    const d = n.dataset.reveal;
    if (d !== "left" && d !== "right") return "translateY(28px)";
    const b = n.getBoundingClientRect();
    const w = window.innerWidth || 1200;
    return d === "left" ? "translateX(" + -(b.right + 80) + "px)" : "translateX(" + (w - b.left + 80) + "px)";
  };
  const vh = window.innerHeight || 800;
  const nodes = all();
  const timers: number[] = [];
  nodes.forEach((n, idx) => {
    const box = n.getBoundingClientRect();
    const dir = n.dataset.reveal;
    const dur = dir === "left" || dir === "right" ? "1.05s" : ".7s";
    n.style.transition = "opacity " + dur + " cubic-bezier(.22,.61,.36,1), transform " + dur + " cubic-bezier(.22,.61,.36,1)";
    n.style.willChange = "transform, opacity";
    n.style.opacity = "0";
    n.style.transform = offFor(n);
    if (box.top < vh * 0.95 && box.bottom > 0) { timers.push(window.setTimeout(() => reveal(n), 120 + idx * 110)); }
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e, i) => {
      if (!e.isIntersecting) return;
      const el = e.target as HTMLElement;
      timers.push(window.setTimeout(() => reveal(el), i * 70));
      io.unobserve(el);
    });
  }, { threshold: 0.05, rootMargin: "0px 0px -6% 0px" });
  nodes.forEach((n) => io.observe(n));
  const safety = window.setInterval(() => {
    const vh2 = window.innerHeight || 800;
    all().forEach((n) => {
      if (n.style.opacity !== "0") return;
      const b = n.getBoundingClientRect();
      if (b.top < vh2) reveal(n);
    });
  }, 600);
  offs.push(() => { io.disconnect(); clearInterval(safety); timers.forEach(clearTimeout); });
  return done;
}
