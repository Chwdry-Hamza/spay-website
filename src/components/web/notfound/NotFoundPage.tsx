import Link from "next/link";
import WebShell from "../WebShell";
import { ShellMotion } from "../motion/PageMotion";
import { getDict, lhref } from "../i18n";
import { navItems } from "../chrome/nav";
import type { Locale } from "@/i18n/locales";
import css from "./styles";
import Log404 from "./Log404";

/**
 * The 404 page: one full-screen section (it slides up under the transparent
 * header so the whole first screen is the 404), a large "404", the message,
 * two buttons and quick links to the site's pages. app/not-found.tsx picks
 * the language from the requested URL (/ur/… → Urdu).
 */
export default function NotFoundPage({ locale = "en" }: { locale?: Locale }) {
  const d = getDict(locale);
  const t = d.notFound;
  const links = navItems(d.chrome.nav, locale).filter((i) => i.page !== "home");
  return (
    <WebShell background="sand" css={css} motion={<ShellMotion />} locale={locale}>
      <Log404 />
      <section className="nf" aria-labelledby="nf-title">
        <div className="nf-glow" aria-hidden="true" />
        <div className="nf-in">
          <div className="nf-num nf-a" aria-hidden="true">
            <span>4</span>
            <span className="nf-coin">
              <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
            </span>
            <span>4</span>
          </div>
          <h1 id="nf-title" className="nf-a">{t.heading}</h1>
          <p className="nf-lead nf-a">{t.lead}</p>
          <div className="nf-btns nf-a">
            <Link className="nf-btn" href={lhref(locale, "/")}>
              {t.home}
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
            </Link>
            <Link className="nf-btn ghost" href={lhref(locale, "/search/")}>{t.search}</Link>
          </div>
          <nav className="nf-links nf-a" aria-label={t.linksAria}>
            {links.map((l) => (
              <Link key={l.page} href={l.href} className="nf-link">
                <svg viewBox="0 0 24 24" aria-hidden="true">{l.icon}</svg>
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </WebShell>
  );
}
