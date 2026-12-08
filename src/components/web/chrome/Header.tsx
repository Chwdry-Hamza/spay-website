import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";
import { APP_STORE_URL, HereLink, navItems, type WebPage } from "./nav";
import LangMenu from "./LangMenu";

/**
 * Site header: logo + "Get app". Ported from the design (identical on every
 * page apart from the active item).
 *
 * The `hdr-toggle` / `hdr-panel` menu is in the design's markup but
 * responsive.css hides it at every width — below 1080px the pill nav takes
 * over. It is kept so the DOM matches the design.
 */
export default function Header({
  active,
  t,
  nav,
  locale = "en",
  language,
}: {
  active?: WebPage;
  t: WebDict["chrome"]["header"];
  nav: WebDict["chrome"]["nav"];
  locale?: Locale;
  /** "Language" in the page's language: the dropdown's name. */
  language: string;
}) {
  return (
    <header style={{ position: "relative", zIndex: "60", background: "transparent" }}>
      <div style={{ maxWidth: "calc(1600px * var(--s, 1))", margin: "0 auto", padding: "calc(26px * var(--s, 1)) calc(72px * var(--s, 1)) calc(22px * var(--s, 1))" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(24px * var(--s, 1))", flexWrap: "wrap" }}>
          <HereLink here={active === "home"} href={lhref(locale, "/")} style={{ display: "flex", alignItems: "center" }}>
            <img src="/assets/spay-logo-hd.webp" alt={t.logoAlt} style={{ height: "calc(62px * var(--s, 1))", width: "auto", display: "block" }} />
          </HereLink>
          <LangMenu locale={locale} label={language} />
          <div data-r="hdr-cta" style={{ display: "flex", alignItems: "center", flexWrap: "wrap", gap: "calc(14px * var(--s, 1))" }}>
            <a className="dc-200d69" data-getapp="" href={APP_STORE_URL} style={{ background: "#118EA3", color: "#ffffff", fontSize: "calc(16px * var(--s, 1))", fontWeight: "600", letterSpacing: "0.8px", textTransform: "uppercase", padding: "calc(16px * var(--s, 1)) calc(32px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", transition: "all .22s ease" }}>{t.getApp}</a>
          </div>
          <a data-getapp="" data-r="hdr-app" href={APP_STORE_URL} style={{ display: "none", alignItems: "center", gap: "calc(8px * var(--s, 1))", flex: "none", background: "#118EA3", color: "#ffffff", fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", padding: "calc(12px * var(--s, 1)) calc(18px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", whiteSpace: "nowrap" }}>{t.getApp}</a>
          <button data-r="hdr-toggle" type="button" aria-label={t.openMenu} aria-expanded="false" style={{ display: "none", flex: "none", width: "calc(52px * var(--s, 1))", height: "calc(52px * var(--s, 1))", alignItems: "center", justifyContent: "center", gap: "0", background: "transparent", border: "1.5px solid #0b3c44", borderRadius: "calc(999px * var(--s, 1))", color: "#0b3c44", cursor: "pointer", padding: "0" }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M3 6h18"></path>
              <path d="M3 12h18"></path>
              <path d="M3 18h18"></path>
            </svg>
          </button>
        </div>
        <div data-r="hdr-panel" style={{ display: "none", flexDirection: "column", gap: "calc(22px * var(--s, 1))", padding: "calc(22px * var(--s, 1)) 0 calc(24px * var(--s, 1))" }}>
          <nav style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "calc(20px * var(--s, 1))" }}>
            {/* As in the design: Contact is listed only on its own page. */}
            {navItems(nav, locale).filter((item) => item.page !== "contact" || active === "contact").map((item) =>
              item.page === active ? (
                <a key={item.page} href="#top" style={{ fontSize: "calc(17px * var(--s, 1))", fontWeight: "700", letterSpacing: "0.6px", textTransform: "uppercase", color: "#ffffff", background: "#118EA3", borderRadius: "calc(999px * var(--s, 1))", padding: "calc(11px * var(--s, 1)) calc(24px * var(--s, 1))" }}>{item.label}</a>
              ) : (
                <HereLink key={item.page} here={false} href={item.href} className="dc-376614" style={{ fontSize: "calc(16px * var(--s, 1))", fontWeight: "400", letterSpacing: "0.6px", textTransform: "uppercase", color: "#000000" }}>{item.label}</HereLink>
              ),
            )}
          </nav>
          <div style={{ display: "flex", flexDirection: "column", gap: "calc(12px * var(--s, 1))", textAlign: "center" }}>
            <a className="dc-200d69" data-getapp="" href={APP_STORE_URL} style={{ background: "#118EA3", color: "#ffffff", fontSize: "calc(16px * var(--s, 1))", fontWeight: "600", letterSpacing: "0.8px", textTransform: "uppercase", padding: "calc(16px * var(--s, 1)) calc(32px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", transition: "all .22s ease" }}>{t.getApp}</a>
          </div>
        </div>
      </div>
    </header>
  );
}
