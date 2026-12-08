import type { WebDict } from "../i18n";
/** Ported from `SPay Homepage.dc.html` — section #top. */
export default function Hero({ t }: { t: WebDict["home"]["hero"] }) {
  return (
    <section id="top" data-h="section" aria-label={t.sectionLabel} style={{ position: "relative", height: "250vh", marginTop: "-111px", background: "#ffffff" }}>
      <div data-h="stage" style={{ position: "sticky", top: "0", height: "100vh", minHeight: "calc(560px * var(--s, 1))", overflow: "hidden", background: "#4a97de" }}>
        <div data-h="bg" role="img" aria-label={t.bgLabel} style={{ position: "absolute", inset: "0", backgroundImage: "url('/assets/hero-sky.webp')", backgroundSize: "cover", backgroundPosition: "center 30%", backgroundRepeat: "no-repeat", willChange: "transform" }}></div>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(100deg, rgba(8,48,96,0.38) 0%, rgba(8,48,96,0.14) 38%, rgba(8,48,96,0) 60%)", pointerEvents: "none" }}></div>
        <div data-h="dim" aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "6", background: "#06121a", opacity: "0", pointerEvents: "none" }}></div>
        <div data-h="intro" style={{ position: "absolute", zIndex: "1", left: "0", right: "0", top: "0", padding: "calc(calc(111px * var(--s, 1)) + 6vh) calc(72px * var(--s, 1)) 0", maxWidth: "calc(1600px * var(--s, 1))", margin: "0 auto", boxSizing: "border-box", willChange: "transform, opacity" }}>
          <h1 style={{ margin: "0", whiteSpace: "nowrap", fontSize: "clamp(calc(26px * var(--s, 1)), 6.2vw, calc(92px * var(--s, 1)))", lineHeight: "1", fontWeight: "700", letterSpacing: "-0.04em", color: "#ffffff", textWrap: "balance", textShadow: "0 2px 24px rgba(4,30,70,0.25)" }}>{t.title}</h1>
        </div>
        <div data-h="panel" aria-hidden="true" style={{ position: "absolute", zIndex: "2", inset: "0", background: "#ffffff", clipPath: "inset(50% 50% 50% 50% round calc(28px * var(--s, 1)))", willChange: "clip-path", transform: "translateZ(0)" }}></div>
        <div data-h="outro" style={{ position: "absolute", zIndex: "3", left: "0", right: "0", top: "0", padding: "calc(calc(111px * var(--s, 1)) + 3vh) calc(24px * var(--s, 1)) 0", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", opacity: "0", willChange: "transform, opacity" }}>
          <h2 style={{ margin: "0", fontSize: "clamp(calc(34px * var(--s, 1)), 4.2vw, calc(60px * var(--s, 1)))", lineHeight: "1.04", fontWeight: "700", letterSpacing: "-0.035em", color: "#0b1f24", textWrap: "balance" }}>{t.outroTitle}</h2>
          <p style={{ margin: "calc(16px * var(--s, 1)) 0 0", maxWidth: "40ch", fontSize: "clamp(calc(16px * var(--s, 1)), 1.2vw, calc(19px * var(--s, 1)))", lineHeight: "1.55", color: "#3c4a52", textWrap: "pretty" }}>{t.outroLead}</p>
        </div>
        <div data-h="side-l" aria-hidden="true" style={{ position: "absolute", zIndex: "3", left: "0", top: "0", width: "calc(220px * var(--s, 1))", height: "calc(312px * var(--s, 1))", borderRadius: "calc(20px * var(--s, 1))", overflow: "hidden", background: "linear-gradient(165deg, #2fb3c4 0%, #118EA3 45%, #0b4f5c 100%)", boxShadow: "0 18px 40px rgba(11,31,36,0.18)", opacity: "0", willChange: "transform, opacity" }}>
          <img src="/assets/about-hero-woman.webp" alt="" style={{ position: "absolute", left: "-13.6%", bottom: "0", width: "174.5%", maxWidth: "none", height: "auto" }} />
          <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(11,79,92,0) 52%, rgba(11,79,92,0.85) 78%, #0b4f5c 92%)" }}></div>
          <div style={{ position: "absolute", left: "calc(12px * var(--s, 1))", right: "calc(12px * var(--s, 1))", bottom: "calc(12px * var(--s, 1))", background: "#ffffff", borderRadius: "calc(16px * var(--s, 1))", padding: "calc(14px * var(--s, 1)) calc(16px * var(--s, 1))", display: "flex", alignItems: "center", gap: "calc(10px * var(--s, 1))", boxShadow: "0 6px 16px rgba(0,0,0,0.18)" }}>
            <span style={{ minWidth: "0", flex: "1", fontSize: "calc(17px * var(--s, 1))", fontWeight: "600", color: "#0b1f24", lineHeight: "1.2", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.coffee}</span>
            <span style={{ fontSize: "calc(17px * var(--s, 1))", fontWeight: "700", color: "#0b1f24", whiteSpace: "nowrap" }}>−$4.50</span>
          </div>
        </div>
        <div data-h="side-r" aria-hidden="true" style={{ position: "absolute", zIndex: "3", left: "0", top: "0", width: "calc(220px * var(--s, 1))", height: "calc(312px * var(--s, 1))", borderRadius: "calc(20px * var(--s, 1))", overflow: "hidden", background: "linear-gradient(165deg, #3b4a73 0%, #1d2747 55%, #0e1428 100%)", boxShadow: "0 18px 40px rgba(11,31,36,0.18)", opacity: "0", willChange: "transform, opacity" }}>
          <img src="/assets/tap-spay.webp" alt="" style={{ position: "absolute", inset: "0", width: "100%", height: "100%", objectFit: "cover", objectPosition: "52% 40%" }} />
          <div style={{ position: "absolute", inset: "0", background: "linear-gradient(180deg, rgba(14,20,40,0) 0%, rgba(14,20,40,0) 32%, rgba(14,20,40,0) 62%, rgba(14,20,40,0.75) 84%, #0e1428 96%)" }}></div>
          <div style={{ position: "absolute", left: "calc(12px * var(--s, 1))", right: "calc(12px * var(--s, 1))", bottom: "calc(12px * var(--s, 1))", background: "#ffffff", borderRadius: "calc(16px * var(--s, 1))", padding: "calc(14px * var(--s, 1)) calc(16px * var(--s, 1))", display: "flex", alignItems: "center", gap: "calc(10px * var(--s, 1))", boxShadow: "0 6px 16px rgba(0,0,0,0.18)" }}>
            <span style={{ minWidth: "0", flex: "1", fontSize: "calc(17px * var(--s, 1))", fontWeight: "600", color: "#0b1f24", lineHeight: "1.2", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{t.groceries}</span>
            <span style={{ fontSize: "calc(17px * var(--s, 1))", fontWeight: "700", color: "#0b1f24", whiteSpace: "nowrap" }}>−$42.10</span>
          </div>
        </div>
        {/* Phones only: which of the three end cards is in the middle (initHero) */}
        <div data-h="dots" aria-hidden="true" style={{ position: "absolute", zIndex: "5", left: "0", right: "0", top: "0", display: "none", justifyContent: "center", alignItems: "center", gap: "calc(8px * var(--s, 1))", opacity: "0" }}>
          {[0, 1, 2].map((i) => (
            <button key={i} type="button" tabIndex={-1} data-dot={i} style={{ width: "calc(8px * var(--s, 1))", height: "calc(8px * var(--s, 1))", padding: "0", border: "0", borderRadius: "calc(999px * var(--s, 1))", background: "rgba(17,142,163,0.25)", cursor: "pointer", transition: "width .3s ease, background-color .3s ease" }}></button>
          ))}
        </div>
        <div data-h="card-sh" aria-hidden="true" style={{ position: "absolute", zIndex: "3", left: "0", top: "0", width: "0", height: "0", borderRadius: "calc(24px * var(--s, 1))", boxShadow: "0 24px 60px rgba(11,31,36,0.22)", opacity: "0", transformOrigin: "0 0", willChange: "transform, opacity", pointerEvents: "none" }}></div>
        {/*
          * Until initHero has laid it out, the card would sit at the bottom
          * centre with its own small copy of the photo (the "wrong" first
          * frame on every load). It starts invisible and fades in once it is
          * on the hand, its photo lined up with the background; without
          * JavaScript the <noscript> rule shows it as it is.
          */}
        <noscript><style>{'.spay-web [data-h="card"]{opacity:1!important}'}</style></noscript>
        <div data-h="card" style={{ opacity: "0", position: "absolute", zIndex: "4", left: "50%", bottom: "calc(24px * var(--s, 1))", width: "clamp(calc(240px * var(--s, 1)), 22vw, calc(330px * var(--s, 1)))", aspectRatio: "1/1.42", marginLeft: "calc(clamp(calc(240px * var(--s, 1)), 22vw, calc(330px * var(--s, 1))) / -2)", borderRadius: "calc(24px * var(--s, 1))", overflow: "hidden", transformOrigin: "0 0", willChange: "transform" }}>
          <div data-h="card-img" aria-hidden="true" style={{ position: "absolute", left: "0", top: "0", width: "100%", height: "100%", backgroundImage: "url('/assets/hero-sky.webp')", backgroundSize: "cover", backgroundPosition: "center 30%", backgroundRepeat: "no-repeat" }}></div>
          <div data-h="card-ring" aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "calc(24px * var(--s, 1))", boxShadow: "inset 0 0 0 1.5px rgba(255,255,255,0.9)", pointerEvents: "none" }}></div>
          <div style={{ position: "absolute", left: "0", right: "0", top: "44%", display: "flex", flexDirection: "column", alignItems: "center", gap: "calc(8px * var(--s, 1))", color: "#ffffff" }}>
            <span style={{ fontSize: "calc(13px * var(--s, 1))", fontWeight: "600", textShadow: "0 1px 8px rgba(0,0,0,0.3)" }}>{t.balanceLabel}</span>
            <span style={{ fontSize: "calc(44px * var(--s, 1))", fontWeight: "700", letterSpacing: "-0.035em", lineHeight: "1", textShadow: "0 2px 18px rgba(0,0,0,0.3)" }}>$6,012</span>
            <span style={{ marginTop: "calc(4px * var(--s, 1))", background: "#ffffff", color: "#0b1f24", fontSize: "calc(13px * var(--s, 1))", fontWeight: "600", padding: "calc(7px * var(--s, 1)) calc(16px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))" }}>{t.wallet}</span>
          </div>
          <div style={{ position: "absolute", left: "calc(14px * var(--s, 1))", right: "calc(14px * var(--s, 1))", bottom: "calc(14px * var(--s, 1))", background: "#ffffff", borderRadius: "calc(16px * var(--s, 1))", padding: "calc(13px * var(--s, 1)) calc(16px * var(--s, 1))", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "calc(10px * var(--s, 1))" }}>
            <span style={{ display: "flex", alignItems: "center", gap: "calc(7px * var(--s, 1))", fontSize: "calc(13px * var(--s, 1))", fontWeight: "700", color: "#0b1f24" }}><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z"></path><path d="M8.5 12l2.5 2.5 4.5-5"></path></svg>{t.secure}</span>
            <span style={{ fontSize: "calc(19px * var(--s, 1))", fontWeight: "800", fontStyle: "italic", letterSpacing: "-0.02em", color: "#1a1f71" }}>VISA</span>
          </div>
        </div>
      </div>
    </section>
  );
}
