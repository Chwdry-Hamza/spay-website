"use client";

import { useEffect, useId, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { LOCALES, localeDef, splitLocale, switchHref, type Locale } from "@/i18n/locales";

const Globe = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
    <path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.4 5.8 12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" />
  </svg>
);

/**
 * The language dropdown in the header. Each entry opens the same page in that
 * language when it exists there, otherwise that language's homepage.
 *
 * Plain links, not next/link: <html lang> and <html dir> belong to the root
 * layout, which a client-side navigation keeps. Never redirects by itself.
 */
export default function LangMenu({ locale, label }: { locale: Locale; label: string }) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  const pathname = usePathname() || "/";
  const { rest } = splitLocale(pathname.endsWith("/") ? pathname : `${pathname}/`);
  const current = localeDef(locale);

  // Close on a click outside or Esc (focus back on the button).
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => { if (!root.current?.contains(e.target as Node)) setOpen(false); };
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); btn.current?.focus(); } };
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => { document.removeEventListener("pointerdown", onDown); document.removeEventListener("keydown", onKey); };
  }, [open]);

  const items = () => Array.from(root.current?.querySelectorAll<HTMLAnchorElement>(".lm-list a") ?? []);

  // Opening with the keyboard puts focus on the current language.
  const openMenu = (focus: boolean) => {
    setOpen(true);
    if (focus) requestAnimationFrame(() => (items().find((a) => a.getAttribute("aria-current")) ?? items()[0])?.focus());
  };

  const onListKey = (e: React.KeyboardEvent) => {
    const list = items();
    const i = list.indexOf(document.activeElement as HTMLAnchorElement);
    const go = (n: number) => { e.preventDefault(); list[(n + list.length) % list.length]?.focus(); };
    if (e.key === "ArrowDown") go(i + 1);
    else if (e.key === "ArrowUp") go(i - 1);
    else if (e.key === "Home") go(0);
    else if (e.key === "End") go(list.length - 1);
    else if (e.key === "Tab") setOpen(false);
  };

  return (
    <div className={`lm${open ? " open" : ""}`} ref={root} data-r="hdr-lang">
      <button
        ref={btn}
        type="button"
        className="lm-btn"
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`${label}: ${current.label}`}
        onClick={() => (open ? setOpen(false) : openMenu(false))}
        onKeyDown={(e) => { if (e.key === "ArrowDown" && !open) { e.preventDefault(); openMenu(true); } }}
      >
        <Globe />
        <span className="lm-name" lang={current.htmlLang}>{current.label}</span>
        <svg className="lm-chev" viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
      </button>
      <div className="lm-pop" id={menuId} hidden={!open} onKeyDown={onListKey}>
        <p className="lm-title">{label}</p>
        <ul className="lm-list">
          {LOCALES.map((l) => (
            <li key={l.code}>
              <a
                href={switchHref(l.code, rest)}
                hrefLang={l.htmlLang}
                lang={l.htmlLang}
                aria-current={l.code === locale ? "true" : undefined}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
