import Lenis from "lenis";
import { reducedMotion, type Cleanup } from "./util";

/**
 * Smooth scrolling for the pages of the new design (Lenis,
 * https://github.com/darkroomengineering/lenis).
 *
 * Lenis smooths wheel and trackpad input and still moves the real window
 * scroll position, so every scroll listener and `position: sticky` here works
 * as before. Touch keeps the phone's own native scrolling (Lenis' default).
 *
 * The snap engine (snap.ts) animates the page itself. With Lenis running it
 * hands that animation to `getLenis().scrollTo` instead of setting the
 * position frame by frame, so the two never pull the page in different
 * directions.
 *
 * Not started for prefers-reduced-motion: the page then scrolls natively.
 */
let current: Lenis | null = null;

/** The running instance, or null (reduced motion, or no page mounted). */
export const getLenis = () => current;

export function initLenis(): Cleanup | void {
  if (reducedMotion()) return;
  const lenis = new Lenis({
    autoRaf: true,
    // in-page links (#…) glide there too; Lenis honours scroll-margin-top
    anchors: true,
    // inner scrollers (the article's contents list, the sideways card rows)
    // keep scrolling themselves instead of scrolling the page
    allowNestedScroll: true,
    stopInertiaOnNavigate: true,
  });
  current = lenis;
  return () => {
    if (current === lenis) current = null;
    lenis.destroy();
  };
}
