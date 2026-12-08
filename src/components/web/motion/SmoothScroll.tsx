"use client";

import { useEffect } from "react";
import "lenis/dist/lenis.css";
import { initLenis } from "./lenis";

/** Starts Lenis smooth scrolling for the page (see lenis.ts). Renders nothing. */
export default function SmoothScroll() {
  useEffect(() => initLenis() || undefined, []);
  return null;
}
