
import type { WebDict } from "../i18n";

/** "Ready to shop with crypto?" band shown above the footer on every page. */
export default function CtaBand({ t, stores }: { t: WebDict["chrome"]["ctaBand"]; stores: WebDict["chrome"]["stores"] }) {
  return (
    <section id="cta" aria-label={t.aria} style={{ position: "relative", zIndex: "5", background: "#ffffff", padding: "clamp(calc(90px * var(--s, 1)), 16vh, calc(180px * var(--s, 1))) 0" }}>
      <div style={{ textAlign: "center", padding: "0 24px" }}>
        <h2 style={{ margin: "0", fontSize: "clamp(36px, 5.4vw, calc(96px * var(--s, 1)))", lineHeight: "0.98", letterSpacing: "-0.045em", fontWeight: "800", color: "#0e1512", textWrap: "balance" }}>{t.titleA}<br />{t.titleB}</h2>
        <p style={{ margin: "clamp(14px, 2vh, 24px) auto 0", maxWidth: "calc(460px * var(--s, 1))", fontSize: "clamp(16px, 1.25vw, calc(20px * var(--s, 1)))", lineHeight: "1.5", color: "#4a5558" }}>{t.lead}</p>
        <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: "calc(12px * var(--s, 1))", marginTop: "clamp(24px, 4vh, 44px)" }}>
          <a className="dc-42e533" data-getapp="apple" href="https://apps.apple.com/us/app/spay/id6762744741" style={{ display: "inline-flex", alignItems: "center", gap: "calc(12px * var(--s, 1))", background: "#118EA3", color: "#ffffff", padding: "calc(14px * var(--s, 1)) calc(26px * var(--s, 1)) calc(14px * var(--s, 1)) calc(20px * var(--s, 1))", borderRadius: "calc(18px * var(--s, 1))", textDecoration: "none", minWidth: "calc(210px * var(--s, 1))", boxSizing: "border-box", transition: "background .25s ease, transform .25s ease" }}>
            <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.3.9-1.3 1.3-2.6 1.3-2.6s-2.5-1-2.5-3.8zM14.1 5.8c.6-.8 1.1-1.8 1-2.8-.9 0-2 .6-2.7 1.4-.6.7-1.1 1.7-1 2.7 1 .1 2-.5 2.7-1.3z"></path>
            </svg>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: "1.1" }}>
              <span style={{ fontSize: "calc(12px * var(--s, 1))", opacity: ".8" }}>{stores.appStoreSmall}</span>
              <span style={{ fontSize: "calc(21px * var(--s, 1))", fontWeight: "700", letterSpacing: "-0.01em" }}>{stores.appStore}</span>
            </span>
          </a>
          <a className="dc-42e533" data-getapp="play" href="https://play.google.com/store/apps/details?id=com.spay.wallet&hl=en" style={{ display: "inline-flex", alignItems: "center", gap: "calc(12px * var(--s, 1))", background: "#118EA3", color: "#ffffff", padding: "calc(14px * var(--s, 1)) calc(26px * var(--s, 1)) calc(14px * var(--s, 1)) calc(20px * var(--s, 1))", borderRadius: "calc(18px * var(--s, 1))", textDecoration: "none", minWidth: "calc(210px * var(--s, 1))", boxSizing: "border-box", transition: "background .25s ease, transform .25s ease" }}>
            <svg width="28" height="28" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 3.5v17l9.2-8.5z" fill="#34a853"></path>
              <path d="M4 3.5l12.6 7.1-3.4 1.9z" fill="#4285f4"></path>
              <path d="M4 20.5l9.2-8.5 3.4 1.9z" fill="#ea4335"></path>
              <path d="M16.6 10.6l3.2 1.8c.5.3.5.9 0 1.2l-3.2 1.8-3.4-3.4z" fill="#fbbc04"></path>
            </svg>
            <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", lineHeight: "1.1" }}>
              <span style={{ fontSize: "calc(12px * var(--s, 1))", opacity: ".8" }}>{stores.googlePlaySmall}</span>
              <span style={{ fontSize: "calc(21px * var(--s, 1))", fontWeight: "700", letterSpacing: "-0.01em" }}>{stores.googlePlay}</span>
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
