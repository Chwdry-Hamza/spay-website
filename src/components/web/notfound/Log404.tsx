"use client";
import { useEffect } from "react";

/**
 * Reports this missing URL to the CMS 404 log (via /api/log-404/) once the
 * 404 page is really on screen. Rendering nothing, it runs only when Next
 * shows the not-found page — never for a valid page.
 */
export default function Log404() {
  useEffect(() => {
    const path = window.location.pathname + window.location.search;
    fetch("/api/log-404/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ path }),
      keepalive: true,
    }).catch(() => {});
  }, []);
  return null;
}
