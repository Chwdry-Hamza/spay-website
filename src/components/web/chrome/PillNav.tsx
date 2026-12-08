import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";
import { HereLink, navItems, type WebPage } from "./nav";

const ITEM = { display: "flex", alignItems: "center", height: "calc(48px * var(--s, 1))", padding: "0 calc(18px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))" } as const;
const ITEM_REST = { color: "#0b1f24", fontSize: "calc(16px * var(--s, 1))", fontWeight: "600", whiteSpace: "nowrap", textDecoration: "none", transition: "background .2s ease, color .2s ease" } as const;
/** The design's active item adds a frosted fill between border-radius and colour. */
const ACTIVE = { background: "rgba(255,255,255,0.72)", boxShadow: "inset 0 1px 0 #ffffff, 0 2px 8px rgba(15,30,50,0.08)" } as const;

/**
 * Main nav. A pill floating at the bottom of the screen up to 1080px; above
 * that the page's CSS turns it into the left sidebar (web.css, `pillnav`).
 *
 * No backdrop-filter (the design had blur(24px) saturate(180%) over a 50%
 * white fill): the nav is fixed, so the GPU re-blurred the page under it on
 * every scroll frame. Measured in a GPU Chrome at DPR 2 scrolling the
 * homepage upwards, removing this and the plans cards' blur cut frames over
 * 20ms from 57 to about 27. An 86% white fill looks almost the same.
 */
export default function PillNav({ active, t, locale = "en" }: { active?: WebPage; t: WebDict["chrome"]["nav"]; locale?: Locale }) {
  return (
    <nav data-r="pillnav" aria-label={t.mainAria} style={{ position: "fixed", left: "50%", bottom: "calc(calc(20px * var(--s, 1)) + env(safe-area-inset-bottom, 0px))", transform: "translateX(-50%)", zIndex: "70", display: "flex", alignItems: "center", gap: "calc(4px * var(--s, 1))", padding: "calc(7px * var(--s, 1))", maxWidth: "calc(100% - calc(24px * var(--s, 1)))", boxSizing: "border-box", background: "rgba(255,255,255,0.86)", border: "1px solid rgba(255,255,255,0.6)", borderRadius: "calc(999px * var(--s, 1))", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.75), inset 0 -1px 0 rgba(255,255,255,0.2), 0 10px 34px rgba(15,30,50,0.18)" }}>
      <HereLink here={active === "home"} href={lhref(locale, "/")} className="dc-5f4802" aria-label={t.home} aria-current={active === "home" ? "page" : undefined} style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "calc(66px * var(--s, 1))", height: "calc(66px * var(--s, 1))", margin: "-14px calc(6px * var(--s, 1)) -14px -2px", flex: "none", borderRadius: "calc(999px * var(--s, 1))", background: "rgba(255,255,255,0.92)", color: "#0b1f24", textDecoration: "none", border: "1px solid rgba(255,255,255,0.9)", boxShadow: "0 6px 18px rgba(15,30,50,0.16), inset 0 1px 0 #ffffff", boxSizing: "border-box", transition: "transform .2s ease" }}>
        <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M11.3 2.7a1.1 1.1 0 0 1 1.4 0l8.4 7a1.1 1.1 0 0 1-.7 2H19v7.6A1.7 1.7 0 0 1 17.3 21H14.6v-5.2a1 1 0 0 0-1-1h-3.2a1 1 0 0 0-1 1V21H6.7A1.7 1.7 0 0 1 5 19.3V11.7H3.6a1.1 1.1 0 0 1-.7-2z"></path>
        </svg>
      </HereLink>
      {navItems(t, locale).filter((i) => i.page !== "home").map((item) => {
        const here = item.page === active;
        return (
          <HereLink key={item.page} here={here} href={item.href} className="dc-a852ee" aria-current={here ? "page" : undefined} style={here ? { ...ITEM, ...ACTIVE, ...ITEM_REST } : { ...ITEM, ...ITEM_REST }}>
            <svg className="nav-ic" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" style={{ display: "none" }}>
              {item.icon}
            </svg>
            <span>{item.label}</span>
          </HereLink>
        );
      })}
    </nav>
  );
}
