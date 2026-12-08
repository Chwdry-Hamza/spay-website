"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { getLenis } from "../motion/lenis";
import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";
import { fmt } from "../i18n/fmt";

type Hit = { title: string; slug: string; excerpt: string; categoryName: string };
type State = "idle" | "loading" | "done" | "error";

const Icon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2"></circle><path d="m20 20-3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"></path></svg>
);

/**
 * The blog's "Search articles" box. It opens a popup over the page where the
 * search happens as you type (results from /api/search/). Enter on a result,
 * or a click, opens that article; Enter with nothing picked opens the full
 * /search page. Esc, the close button or a click outside closes it.
 *
 * Without JavaScript the box is a plain link to /search.
 */
export default function BlogSearch({ t, locale = "en" }: { t: WebDict["blog"]["search"]; locale?: Locale }) {
  const [open, setOpen] = useState(false);
  const [shown, setShown] = useState(false); // drives the fade/slide in
  const [q, setQ] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [state, setState] = useState<State>("idle");
  const [active, setActive] = useState(-1);
  const [root, setRoot] = useState<Element | null>(null);
  const trigger = useRef<HTMLAnchorElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const ids = useId();
  const listId = `${ids}-list`;

  // Render into the page root so the popup's position: fixed is not caught by
  // a transformed ancestor, and the .spay-web styles still apply.
  useEffect(() => setRoot(document.querySelector(".spay-web")), []);

  const close = useCallback(() => {
    setShown(false);
    window.setTimeout(() => {
      setOpen(false);
      trigger.current?.focus();
    }, 220);
  }, []);

  // Open: hold the page still behind the popup, focus the box.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const raf = requestAnimationFrame(() => { setShown(true); input.current?.focus(); });
    return () => { cancelAnimationFrame(raf); html.style.overflow = prev; lenis?.start(); };
  }, [open]);

  // Search as you type: wait for a pause, drop answers that come back late.
  useEffect(() => {
    if (!open) return;
    const term = q.trim();
    if (term.length < 2) { setHits([]); setState("idle"); setActive(-1); return; }
    setState("loading");
    const ctrl = new AbortController();
    const t = window.setTimeout(async () => {
      try {
        const loc = locale === "en" ? "" : `&locale=${encodeURIComponent(locale)}`;
        const res = await fetch(`/api/search/?q=${encodeURIComponent(term)}${loc}`, { signal: ctrl.signal });
        const data = (await res.json()) as { items?: Hit[]; error?: boolean };
        if (!res.ok || data.error) throw new Error("search failed");
        setHits(data.items ?? []);
        setActive(-1);
        setState("done");
      } catch (e) {
        if ((e as Error).name !== "AbortError") setState("error");
      }
    }, 220);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [q, open, locale]);

  // Keep the highlighted result in view.
  useEffect(() => {
    if (active < 0 || !list.current) return;
    (list.current.children[active] as HTMLElement | undefined)?.scrollIntoView({ block: "nearest" });
  }, [active]);

  const go = (href: string) => { window.location.href = href; };
  const searchPath = lhref(locale, "/search/");
  const postPath = (slug: string) => lhref(locale, `/blog/${slug}/`);
  const allHref = `${searchPath}?q=${encodeURIComponent(q.trim())}`;

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key === "ArrowDown" && hits.length) { e.preventDefault(); setActive((a) => (a + 1) % hits.length); return; }
    if (e.key === "ArrowUp" && hits.length) { e.preventDefault(); setActive((a) => (a <= 0 ? hits.length - 1 : a - 1)); return; }
    if (e.key === "Enter") {
      e.preventDefault();
      if (active >= 0 && hits[active]) go(postPath(hits[active].slug));
      else if (q.trim()) go(allHref);
      return;
    }
    // Tab stays inside the popup.
    if (e.key === "Tab") {
      const f = Array.from((e.currentTarget as HTMLElement).querySelectorAll<HTMLElement>("input, a[href], button"));
      if (!f.length) return;
      const first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  };

  const term = q.trim();
  const popup = open && root
    ? createPortal(
        <div className={`bs-root${shown ? " on" : ""}`} onKeyDown={onKey}>
          <div className="bs-backdrop" onClick={close} aria-hidden="true"></div>
          <div className="bs-card" role="dialog" aria-modal="true" aria-label={t.label}>
            <div className="bs-field">
              <Icon />
              <input
                ref={input}
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={t.label}
                aria-label={t.label}
                autoComplete="off"
                role="combobox"
                aria-expanded={hits.length > 0}
                aria-controls={listId}
                aria-activedescendant={active >= 0 ? `${listId}-${active}` : undefined}
              />
              {state === "loading" ? <span className="bs-spin" aria-hidden="true"></span> : null}
              <button type="button" className="bs-close" onClick={close} aria-label={t.closeAria}>{t.close}</button>
            </div>
            <div className="bs-body" data-lenis-prevent>
              {term.length < 2 ? (
                <p className="bs-note">{t.tooShort}</p>
              ) : state === "error" ? (
                <p className="bs-note">{t.unavailable}</p>
              ) : state === "done" && hits.length === 0 ? (
                <p className="bs-note">{fmt(t.noResults, { term })}</p>
              ) : (
                <ul className="bs-list" id={listId} role="listbox" ref={list} aria-busy={state === "loading"}>
                  {hits.map((h, i) => (
                    <li key={h.slug} id={`${listId}-${i}`} role="option" aria-selected={i === active}>
                      <a href={postPath(h.slug)} className={i === active ? "on" : undefined} onMouseEnter={() => setActive(i)}>
                        {h.categoryName ? <span className="bs-cat">{h.categoryName}</span> : null}
                        <span className="bs-title">{h.title}</span>
                        {h.excerpt ? <span className="bs-ex">{h.excerpt}</span> : null}
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            {term.length >= 2 ? (
              <div className="bs-foot">
                <a href={allHref}>{fmt(t.seeAll, { term })}{" "}<span aria-hidden="true">→</span></a>
              </div>
            ) : null}
          </div>
        </div>,
        root,
      )
    : null;

  return (
    <>
      <a
        ref={trigger}
        className="bl-search"
        href={searchPath}
        role="button"
        aria-haspopup="dialog"
        onClick={(e) => { e.preventDefault(); setOpen(true); }}
      >
        <span className="bl-search-ph">{t.label}</span>
        <span className="bl-search-ic"><Icon /></span>
      </a>
      {popup}
    </>
  );
}
