"use client";

import { usePathname } from "next/navigation";
import { LOCALES, splitLocale, switchHref, type Locale } from "@/i18n/locales";

/**
 * The language list in the footer: the same page in another language when it
 * exists there, otherwise that language's homepage (switchHref).
 *
 * Plain links, not next/link: <html lang> and <html dir> belong to the root
 * layout, which a client-side navigation keeps, so switching language has to
 * load the page afresh.
 */
export default function LanguageSwitch({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() || "/";
  const { rest } = splitLocale(pathname.endsWith("/") ? pathname : `${pathname}/`);
  return (
    <nav className="ft-lang" aria-label={label}>
      <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
        <path d="M3 12h18M12 3c2.6 2.8 3.9 5.8 3.9 9s-1.3 6.2-3.9 9c-2.6-2.8-3.9-5.8-3.9-9S9.4 5.8 12 3z" fill="none" stroke="currentColor" strokeWidth="1.8" />
      </svg>
      <ul>
        {LOCALES.map((l) => (
          <li key={l.code}>
            <a
              href={switchHref(l.code, rest)}
              hrefLang={l.htmlLang}
              lang={l.htmlLang}
              aria-current={l.code === locale ? "true" : undefined}
              className={l.code === locale ? "on" : undefined}
            >
              {l.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
