/**
 * Shared helpers for the ported animations.
 *
 * Every init*() in this folder is a straight port of one `_initX()` method from
 * the design's `<script type="text/x-dc">` blocks: same rAF loops, easing,
 * smoothing time constants and scroll maths. The only changes are types, and
 * that each init returns its own cleanup (the design kept them on `this` and
 * ran them from componentWillUnmount).
 */

export type Cleanup = () => void;
export type Init = () => Cleanup | void;

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
export const seg = (p: number, a: number, b: number) => clamp((p - a) / (b - a), 0, 1);
/** ease-out cubic */
export const eo = (t: number) => 1 - Math.pow(1 - t, 3);
/** ease-in-out cubic */
export const eio = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** The `--s` scale the root layout sets on <html> (1 up to 1600px wide, up to 3 on 4K). */
export const scaleVar = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--s")) || 1;

export const reducedMotion = () => !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

export const $ = (sel: string, root: ParentNode = document) => root.querySelector<HTMLElement>(sel);
export const $$ = (sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<HTMLElement>(sel));

/**
 * Frame delta in seconds, as every loop in the design computes it:
 * clamped to [1ms, 50ms], 16ms when there is no previous frame.
 */
export const frameDt = (now: number, last: number) => Math.min(0.05, Math.max(0.001, ((now - (last || now)) / 1000) || 0.016));

/** Same as frameDt, in the variant that tolerates a missing `now` (homepage loops). */
export const frameDtSafe = (now: number, last: number) =>
  Math.min(0.05, Math.max(0.001, ((now || performance.now()) - (last || now || performance.now())) / 1000 || 0.016));

/** The design's scroll listeners are capture-phase on window so they also see
 *  scrolls of inner containers (the preview scrolls <body>). */
export const SCROLL_OPTS: AddEventListenerOptions = { passive: true, capture: true };
