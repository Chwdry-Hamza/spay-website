import type { WebDict } from "../i18n";
/**
 * Ported from `SPay Homepage.dc.html` — section pl:wrap.
 * The cards have no backdrop-filter (the design had blur(26px) saturate(1.5)):
 * the GPU re-blurred the moving section under them on every scroll frame and
 * made scrolling lag; their gradient fill alone looks nearly the same
 * (see PillNav for the measurement).
 */
export default function Plans({ t }: { t: WebDict["home"]["plans"] }) {
  return (
    <div data-pl="wrap" style={{ position: "relative", zIndex: "7", marginTop: "-200vh", overflowX: "clip" }}>
      <section id="plans" aria-label={t.sectionLabel} style={{ position: "sticky", top: "0", transform: "translate3d(100%,0,0)", willChange: "transform", backgroundColor: "#f4f3ee", backgroundImage: "linear-gradient(115deg, transparent 0 18%, rgba(255,255,255,0.75) 18% 30%, transparent 30% 52%, rgba(255,255,255,0.6) 52% 61%, transparent 61% 80%, rgba(255,255,255,0.7) 80% 88%, transparent 88%)", padding: "clamp(calc(96px * var(--s, 1)), 12vh, calc(150px * var(--s, 1))) 0 clamp(calc(96px * var(--s, 1)), 12vh, calc(150px * var(--s, 1)))" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", overflow: "hidden", pointerEvents: "none" }}>
          <div style={{ position: "absolute", left: "8%", top: "22%", width: "44vw", maxWidth: "calc(720px * var(--s, 1))", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(circle, rgba(17,142,164,0.55) 0%, rgba(17,142,164,0) 68%)", filter: "blur(10px)" }}></div>
          <div style={{ position: "absolute", right: "6%", top: "48%", width: "40vw", maxWidth: "calc(640px * var(--s, 1))", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(circle, rgba(240,138,75,0.42) 0%, rgba(240,138,75,0) 68%)", filter: "blur(10px)" }}></div>
          <div style={{ position: "absolute", left: "30%", bottom: "-6%", width: "38vw", maxWidth: "calc(600px * var(--s, 1))", aspectRatio: "1", borderRadius: "50%", background: "radial-gradient(circle, rgba(60,197,142,0.4) 0%, rgba(60,197,142,0) 68%)", filter: "blur(10px)" }}></div>
        </div>
        <div style={{ position: "relative", zIndex: "1", maxWidth: "calc(1600px * var(--s, 1))", margin: "0 auto", padding: "0 calc(72px * var(--s, 1))", boxSizing: "border-box" }}>
          <h2 data-pl="title" style={{ margin: "0 0 clamp(calc(56px * var(--s, 1)), 6vw, calc(96px * var(--s, 1)))", fontSize: "clamp(calc(40px * var(--s, 1)), 5vw, calc(84px * var(--s, 1)))", lineHeight: "1", fontWeight: "800", letterSpacing: "-0.045em", color: "#0e1512", opacity: "0" }}>{t.titleA}<br />{t.titleB}</h2>
          <div data-pl="grid" style={{ display: "grid", gridTemplateColumns: "repeat(2, minmax(0, 1fr))", columnGap: "clamp(calc(20px * var(--s, 1)), 2vw, calc(32px * var(--s, 1)))", rowGap: "clamp(calc(20px * var(--s, 1)), 2vw, calc(32px * var(--s, 1)))", alignItems: "start" }}>
            <article data-pl="card" style={{ gridColumn: "1", position: "relative", background: "linear-gradient(150deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.42) 55%, rgba(255,255,255,0.58) 100%)", border: "1px solid rgba(255,255,255,0.95)", boxShadow: "0 30px 70px rgba(14,48,56,0.12), inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(17,142,164,0.08)", borderRadius: "calc(44px * var(--s, 1))", padding: "clamp(calc(40px * var(--s, 1)), 4.6vw, calc(76px * var(--s, 1))) clamp(calc(32px * var(--s, 1)), 4.6vw, calc(76px * var(--s, 1))) clamp(calc(40px * var(--s, 1)), 4vw, calc(64px * var(--s, 1)))", boxSizing: "border-box", opacity: "0", willChange: "transform, opacity" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "clamp(calc(22px * var(--s, 1)), 2.4vw, calc(40px * var(--s, 1)))" }}>
                <span aria-hidden="true" style={{ fontSize: "clamp(calc(90px * var(--s, 1)), 8.6vw, calc(150px * var(--s, 1)))", lineHeight: "0.8", fontWeight: "900", letterSpacing: "-0.06em", color: "#0e1512", fontFamily: "'Archivo Black', 'Arial Black', Impact, sans-serif" }}>1</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "calc(10px * var(--s, 1))" }}>
                  <h3 style={{ margin: "0", fontSize: "clamp(calc(38px * var(--s, 1)), 3.7vw, calc(64px * var(--s, 1)))", lineHeight: "1", fontWeight: "400", letterSpacing: "-0.03em", color: "#0e1512" }}>{t.cards[0].name}</h3>
                </div>
              </div>
              <p style={{ margin: "clamp(calc(32px * var(--s, 1)), 3vw, calc(48px * var(--s, 1))) 0 0", display: "flex", alignItems: "baseline", gap: "calc(12px * var(--s, 1))" }}>
                <span style={{ fontSize: "clamp(calc(32px * var(--s, 1)), 2.8vw, calc(46px * var(--s, 1)))", fontWeight: "800", letterSpacing: "-0.03em", color: "#118EA3" }}>$9.99</span>
                <span style={{ fontSize: "calc(15px * var(--s, 1))", color: "#5d686b" }}>{t.feeLabel}</span>
              </p>
              <ul style={{ listStyle: "none", margin: "calc(28px * var(--s, 1)) 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(14px * var(--s, 1))", fontSize: "clamp(calc(16px * var(--s, 1)), 1.15vw, calc(19px * var(--s, 1)))", lineHeight: "1.6", color: "#3f4a4d" }}>
                {t.cards[0].features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: "calc(12px * var(--s, 1))", alignItems: "flex-start" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#2fb3c4" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "calc(4px * var(--s, 1))" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article data-pl="card" style={{ gridColumn: "2", gridRow: "1 / span 2", marginTop: "clamp(calc(120px * var(--s, 1)), 14vw, calc(260px * var(--s, 1)))", position: "relative", background: "linear-gradient(150deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.42) 55%, rgba(255,255,255,0.58) 100%)", border: "1px solid rgba(255,255,255,0.95)", boxShadow: "0 30px 70px rgba(14,48,56,0.12), inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(17,142,164,0.08)", borderRadius: "calc(44px * var(--s, 1))", padding: "clamp(calc(40px * var(--s, 1)), 4.6vw, calc(76px * var(--s, 1))) clamp(calc(32px * var(--s, 1)), 4.6vw, calc(76px * var(--s, 1))) clamp(calc(40px * var(--s, 1)), 4vw, calc(64px * var(--s, 1)))", boxSizing: "border-box", opacity: "0", willChange: "transform, opacity" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "clamp(calc(22px * var(--s, 1)), 2.4vw, calc(40px * var(--s, 1)))" }}>
                <span aria-hidden="true" style={{ fontSize: "clamp(calc(90px * var(--s, 1)), 8.6vw, calc(150px * var(--s, 1)))", lineHeight: "0.8", fontWeight: "900", letterSpacing: "-0.06em", color: "#0e1512", fontFamily: "'Archivo Black', 'Arial Black', Impact, sans-serif" }}>2</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "calc(10px * var(--s, 1))" }}>
                  <span style={{ display: "inline-flex", alignItems: "center", height: "calc(28px * var(--s, 1))", padding: "0 calc(14px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", background: "#f08a4b", color: "#1a0d05", fontSize: "calc(12px * var(--s, 1))", fontWeight: "800", letterSpacing: "1.4px", textTransform: "uppercase" }}>{t.popular}</span>
                  <h3 style={{ margin: "0", fontSize: "clamp(calc(38px * var(--s, 1)), 3.7vw, calc(64px * var(--s, 1)))", lineHeight: "1", fontWeight: "400", letterSpacing: "-0.03em", color: "#0e1512" }}>{t.cards[1].name}</h3>
                </div>
              </div>
              <p style={{ margin: "clamp(calc(32px * var(--s, 1)), 3vw, calc(48px * var(--s, 1))) 0 0", display: "flex", alignItems: "baseline", gap: "calc(12px * var(--s, 1))" }}>
                <span style={{ fontSize: "clamp(calc(32px * var(--s, 1)), 2.8vw, calc(46px * var(--s, 1)))", fontWeight: "800", letterSpacing: "-0.03em", color: "#e0712f" }}>$19.99</span>
                <span style={{ fontSize: "calc(15px * var(--s, 1))", color: "#5d686b" }}>{t.feeLabel}</span>
              </p>
              <ul style={{ listStyle: "none", margin: "calc(28px * var(--s, 1)) 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(14px * var(--s, 1))", fontSize: "clamp(calc(16px * var(--s, 1)), 1.15vw, calc(19px * var(--s, 1)))", lineHeight: "1.6", color: "#3f4a4d" }}>
                {t.cards[1].features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: "calc(12px * var(--s, 1))", alignItems: "flex-start" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#f08a4b" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "calc(4px * var(--s, 1))" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
            <article data-pl="card" style={{ gridColumn: "1", position: "relative", background: "linear-gradient(150deg, rgba(255,255,255,0.78) 0%, rgba(255,255,255,0.42) 55%, rgba(255,255,255,0.58) 100%)", border: "1px solid rgba(255,255,255,0.95)", boxShadow: "0 30px 70px rgba(14,48,56,0.12), inset 0 1px 0 rgba(255,255,255,1), inset 0 -1px 0 rgba(17,142,164,0.08)", borderRadius: "calc(44px * var(--s, 1))", padding: "clamp(calc(40px * var(--s, 1)), 4.6vw, calc(76px * var(--s, 1))) clamp(calc(32px * var(--s, 1)), 4.6vw, calc(76px * var(--s, 1))) clamp(calc(40px * var(--s, 1)), 4vw, calc(64px * var(--s, 1)))", boxSizing: "border-box", opacity: "0", willChange: "transform, opacity" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "clamp(calc(22px * var(--s, 1)), 2.4vw, calc(40px * var(--s, 1)))" }}>
                <span aria-hidden="true" style={{ fontSize: "clamp(calc(90px * var(--s, 1)), 8.6vw, calc(150px * var(--s, 1)))", lineHeight: "0.8", fontWeight: "900", letterSpacing: "-0.06em", color: "#0e1512", fontFamily: "'Archivo Black', 'Arial Black', Impact, sans-serif" }}>3</span>
                <div style={{ display: "flex", flexDirection: "column", gap: "calc(10px * var(--s, 1))" }}>
                  <h3 style={{ margin: "0", fontSize: "clamp(calc(38px * var(--s, 1)), 3.7vw, calc(64px * var(--s, 1)))", lineHeight: "1", fontWeight: "400", letterSpacing: "-0.03em", color: "#0e1512" }}>{t.cards[2].name}</h3>
                </div>
              </div>
              <p style={{ margin: "clamp(calc(32px * var(--s, 1)), 3vw, calc(48px * var(--s, 1))) 0 0", display: "flex", alignItems: "baseline", gap: "calc(12px * var(--s, 1))" }}>
                <span style={{ fontSize: "clamp(calc(32px * var(--s, 1)), 2.8vw, calc(46px * var(--s, 1)))", fontWeight: "800", letterSpacing: "-0.03em", color: "#17945f" }}>$49.99</span>
                <span style={{ fontSize: "calc(15px * var(--s, 1))", color: "#5d686b" }}>{t.feeLabel}</span>
              </p>
              <ul style={{ listStyle: "none", margin: "calc(28px * var(--s, 1)) 0 0", padding: "0", display: "flex", flexDirection: "column", gap: "calc(14px * var(--s, 1))", fontSize: "clamp(calc(16px * var(--s, 1)), 1.15vw, calc(19px * var(--s, 1)))", lineHeight: "1.6", color: "#3f4a4d" }}>
                {t.cards[2].features.map((f) => (
                  <li key={f} style={{ display: "flex", gap: "calc(12px * var(--s, 1))", alignItems: "flex-start" }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#3cc58e" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "none", marginTop: "calc(4px * var(--s, 1))" }}>
                      <path d="M5 12.5l4.5 4.5L19 7.5"></path>
                    </svg>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
          {/* Phones and portrait tablets, where the cards are swiped (extra.ts): which card is in view */}
          <div data-pl="dots" aria-hidden="true" style={{ display: "none", justifyContent: "center", alignItems: "center", gap: "calc(8px * var(--s, 1))" }}>
            {[0, 1, 2].map((i) => (
              <button key={i} type="button" tabIndex={-1} data-dot={i} style={{ width: i === 0 ? "calc(22px * var(--s, 1))" : "calc(8px * var(--s, 1))", height: "calc(8px * var(--s, 1))", padding: "0", border: "0", borderRadius: "calc(999px * var(--s, 1))", background: i === 0 ? "#118EA3" : "rgba(17,142,163,0.25)", cursor: "pointer", transition: "width .3s ease, background-color .3s ease" }}></button>
            ))}
          </div>
        </div>
      </section>
      <div aria-hidden="true" style={{ height: "100vh" }}></div>
    </div>
  );
}
