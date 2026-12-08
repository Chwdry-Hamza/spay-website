import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";
import LanguageSwitch from "./LanguageSwitch";

/**
 * Site footer, ported from the design (identical on every page).
 * Removed from the design: "Crypto wallet" (/#wallet), "Instant transfers"
 * (/#send), "Rewards & referral" (/#rewards) and "Security" (/about#security)
 * — none of those sections exist on the new pages.
 */
export default function Footer({
  t,
  stores,
  locale = "en",
}: {
  t: WebDict["chrome"]["footer"];
  stores: WebDict["chrome"]["stores"];
  locale?: Locale;
}) {
  return (
    <footer data-ft="root" style={{ position: "relative", marginTop: "0", overflow: "hidden", background: "#2f7fd0" }}>
      <div style={{ position: "relative", zIndex: "2", maxWidth: "calc(1600px * var(--s, 1))", margin: "0 auto", padding: "calc(64px * var(--s, 1)) calc(72px * var(--s, 1)) 0", display: "grid", gridTemplateColumns: "minmax(calc(280px * var(--s, 1)), 1.5fr) repeat(4, minmax(0, 1fr))", gap: "calc(48px * var(--s, 1))" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: "calc(22px * var(--s, 1))", minWidth: "0" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "calc(12px * var(--s, 1))" }}>
            <a className="dc-f0c6b3" data-getapp="apple" href="https://apps.apple.com/us/app/spay/id6762744741" style={{ display: "inline-flex", alignItems: "center", gap: "calc(14px * var(--s, 1))", background: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", color: "#0b0f0e", padding: "calc(14px * var(--s, 1)) calc(26px * var(--s, 1)) calc(14px * var(--s, 1)) calc(20px * var(--s, 1))", borderRadius: "calc(18px * var(--s, 1))", minWidth: "calc(230px * var(--s, 1))", boxSizing: "border-box", textDecoration: "none", transition: "background .2s ease" }}>
              <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.3z"></path>
              </svg>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.1" }}>
                <span style={{ fontSize: "calc(12px * var(--s, 1))", opacity: ".85" }}>{stores.appStoreSmall}</span>
                <span style={{ fontSize: "calc(21px * var(--s, 1))", fontWeight: "700", letterSpacing: "-0.01em" }}>{stores.appStore}</span>
              </span>
            </a>
            <a className="dc-f0c6b3" data-getapp="play" href="https://play.google.com/store/apps/details?id=com.spay.wallet&hl=en" style={{ display: "inline-flex", alignItems: "center", gap: "calc(14px * var(--s, 1))", background: "rgba(255,255,255,0.55)", border: "1px solid rgba(255,255,255,0.75)", backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", color: "#0b0f0e", padding: "calc(14px * var(--s, 1)) calc(26px * var(--s, 1)) calc(14px * var(--s, 1)) calc(20px * var(--s, 1))", borderRadius: "calc(18px * var(--s, 1))", minWidth: "calc(230px * var(--s, 1))", boxSizing: "border-box", textDecoration: "none", transition: "background .2s ease" }}>
              <svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 3.5v17l9.2-8.5z" fill="#34a853"></path>
                <path d="M4 3.5l12.6 7.1-3.4 1.9z" fill="#4285f4"></path>
                <path d="M4 20.5l9.2-8.5 3.4 1.9z" fill="#ea4335"></path>
                <path d="M16.6 10.6l3.2 1.8c.5.3.5.9 0 1.2l-3.2 1.8-3.4-3.4z" fill="#fbbc04"></path>
              </svg>
              <span style={{ display: "flex", flexDirection: "column", lineHeight: "1.1" }}>
                <span style={{ fontSize: "calc(12px * var(--s, 1))", opacity: ".85" }}>{stores.googlePlaySmall}</span>
                <span style={{ fontSize: "calc(21px * var(--s, 1))", fontWeight: "700", letterSpacing: "-0.01em" }}>{stores.googlePlay}</span>
              </span>
            </a>
          </div>
        </div>
        <nav aria-label={t.product} style={{ minWidth: "0" }}>
          <h3 style={{ margin: "0 0 calc(18px * var(--s, 1))", fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", letterSpacing: "1.6px", textTransform: "uppercase", color: "rgba(11,15,14,0.62)" }}>{t.product}</h3>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(12px * var(--s, 1))" }}>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/card/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.usdVisaCard}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/#plans")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.plansPricing}</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={t.learn} style={{ minWidth: "0" }}>
          <h3 style={{ margin: "0 0 calc(18px * var(--s, 1))", fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", letterSpacing: "1.6px", textTransform: "uppercase", color: "rgba(11,15,14,0.62)" }}>{t.learn}</h3>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(12px * var(--s, 1))" }}>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/blog/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.blog}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/blog/category/crypto-visa-card/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.cardGuides}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/blog/category/crypto-wallet/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.walletGuides}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/blog/crypto-wallet-with-card/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.walletWithCard}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/blog/spend-crypto-uae-beginners-guide/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.spendingUae}</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={t.company} style={{ minWidth: "0" }}>
          <h3 style={{ margin: "0 0 calc(18px * var(--s, 1))", fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", letterSpacing: "1.6px", textTransform: "uppercase", color: "rgba(11,15,14,0.62)" }}>{t.company}</h3>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(12px * var(--s, 1))" }}>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/about/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.aboutSpay}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href={lhref(locale, "/contact/")} style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.contact}</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label={t.legal} style={{ minWidth: "0" }}>
          <h3 style={{ margin: "0 0 calc(18px * var(--s, 1))", fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", letterSpacing: "1.6px", textTransform: "uppercase", color: "rgba(11,15,14,0.62)" }}>{t.legal}</h3>
          <ul style={{ listStyle: "none", margin: "0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(12px * var(--s, 1))" }}>
            <li>
              <Link className="dc-767cc0" href="/card-terms/" style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.cardTerms}</Link>
            </li>
            <li>
              <Link className="dc-767cc0" href="/privacy-policy/" style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.privacyPolicy}</Link>
            </li>
            <li>
              <a className="dc-767cc0" href="https://legal.raincards.xyz/legal/electronic-communications-notice" style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.eSignConsent}</a>
            </li>
            <li>
              <a className="dc-767cc0" href="https://legal.raincards.xyz/legal/prohibitions" style={{ color: "#0b0f0e", fontSize: "calc(16px * var(--s, 1))", fontWeight: "500", textDecoration: "none", transition: "opacity .2s ease" }}>{t.prohibitedActivities}</a>
            </li>
          </ul>
        </nav>
      </div>
      <div aria-hidden="true" style={{ height: "clamp(calc(70px * var(--s, 1)), 7vw, calc(130px * var(--s, 1)))" }}></div>
      <div data-ft="scene" aria-hidden="true" style={{ position: "absolute", zIndex: "0", left: "0", right: "0", top: "-8%", bottom: "0", backgroundImage: "url('/assets/footer-sky.webp')", backgroundSize: "cover", backgroundPosition: "center bottom", willChange: "transform" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", zIndex: "1", left: "0", right: "0", bottom: "0", height: "30%", background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.34) 100%)", pointerEvents: "none" }}></div>
      <div aria-hidden="true" style={{ position: "absolute", zIndex: "1", left: "0", right: "0", top: "0", height: "75%", background: "linear-gradient(180deg, rgba(255,255,255,0.5) 0%, rgba(255,255,255,0.28) 60%, rgba(255,255,255,0) 100%)", pointerEvents: "none" }}></div>
      <div style={{ position: "relative", zIndex: "3", maxWidth: "calc(1600px * var(--s, 1))", margin: "0 auto", padding: "0 calc(72px * var(--s, 1)) calc(26px * var(--s, 1))", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "calc(18px * var(--s, 1))" }}>
        <span style={{ fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", letterSpacing: "1.6px", textTransform: "uppercase", color: "#1a211f" }}>{t.follow}</span>
        <div style={{ display: "flex", gap: "calc(10px * var(--s, 1))" }}>
          <a className="dc-beab7a" href="https://www.instagram.com/spay.card/" aria-label={t.instagramAria} style={{ width: "calc(44px * var(--s, 1))", height: "calc(44px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#0b0f0e", transition: "background .2s ease, transform .2s ease" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7zm5 3.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM17.3 5.4a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"></path>
            </svg>
          </a>
          <a className="dc-beab7a" href="https://www.facebook.com/profile.php?id=61590269537086" aria-label={t.facebookAria} style={{ width: "calc(44px * var(--s, 1))", height: "calc(44px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#0b0f0e", transition: "background .2s ease, transform .2s ease" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047V9.413c0-3.025 1.792-4.697 4.533-4.697 1.312 0 2.686.236 2.686.236v2.971H15.83c-1.491 0-1.956.93-1.956 1.886v2.264h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z"></path>
            </svg>
          </a>
          <a className="dc-beab7a" href="https://x.com/Spay_card" aria-label={t.xAria} style={{ width: "calc(44px * var(--s, 1))", height: "calc(44px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#0b0f0e", transition: "background .2s ease, transform .2s ease" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18.901 1.153h3.68l-8.04 9.19L24 22.846h-7.406l-5.8-7.584-6.638 7.584H.474l8.6-9.83L0 1.154h7.594l5.243 6.932ZM17.61 20.644h2.039L6.486 3.24H4.298Z"></path>
            </svg>
          </a>
          <a className="dc-beab7a" href="https://www.tiktok.com/@spaycard" aria-label={t.tiktokAria} style={{ width: "calc(44px * var(--s, 1))", height: "calc(44px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", background: "rgba(255,255,255,0.5)", border: "1px solid rgba(255,255,255,0.7)", backdropFilter: "blur(8px)", WebkitBackdropFilter: "blur(8px)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#0b0f0e", transition: "background .2s ease, transform .2s ease" }}>
            <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"></path>
            </svg>
          </a>
        </div>
        <LanguageSwitch locale={locale} label={t.language} />
      </div>
      <div style={{ position: "relative", zIndex: "3", maxWidth: "calc(1600px * var(--s, 1))", margin: "0 auto", padding: "0 calc(72px * var(--s, 1)) calc(34px * var(--s, 1))", display: "flex", flexWrap: "wrap", gap: "calc(10px * var(--s, 1)) calc(48px * var(--s, 1))", justifyContent: "space-between", fontSize: "calc(13px * var(--s, 1))", lineHeight: "1.7", color: "#1a211f" }}>
        <span>{t.copyright}</span>
        <span style={{ maxWidth: "72ch" }}>{t.issuer}</span>
      </div>
    </footer>
  );
}
