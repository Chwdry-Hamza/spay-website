import Link from "next/link";
import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";

/** Ported from `SPay Homepage.dc.html` — section #app-card. */
export default function AppCard({ t, locale }: { t: WebDict["home"]["appCard"]; locale: Locale }) {
  return (
    <section id="app-card" aria-label={t.sectionLabel} style={{ position: "relative", zIndex: "5", height: "280vh", background: "#ffffff" }}>
      <div data-pc="stage" style={{ position: "sticky", top: "0", height: "100vh", minHeight: "calc(640px * var(--s, 1))", overflow: "hidden", background: "#ffffff", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div data-pc="row" style={{ position: "relative", width: "100%", padding: "0 calc(48px * var(--s, 1))", boxSizing: "border-box", display: "grid", gridTemplateColumns: "minmax(0, 1fr) auto minmax(0, 1fr)", alignItems: "center", columnGap: "clamp(calc(28px * var(--s, 1)), 4vw, calc(64px * var(--s, 1)))" }}>
          <div data-pc="left" style={{ justifySelf: "end", minWidth: "0", maxWidth: "calc(340px * var(--s, 1))", opacity: "0", willChange: "transform, opacity, filter" }}>
            <h2 style={{ margin: "0", fontSize: "clamp(calc(30px * var(--s, 1)), 3.1vw, calc(50px * var(--s, 1)))", lineHeight: "1.02", fontWeight: "800", letterSpacing: "-0.045em", color: "#0e1512", textWrap: "balance" }}>{t.titleA}<br />{t.titleB}</h2>
          </div>
          <div data-pc="phone" style={{ position: "relative", flex: "none", transformOrigin: "50% 100%", height: "min(95vh, calc(1000px * var(--s, 1)))", width: "auto", aspectRatio: "9/19.4", willChange: "transform" }}>
            <div aria-hidden="true" style={{ position: "absolute", right: "-3px", top: "21%", width: "calc(3px * var(--s, 1))", height: "9%", borderRadius: "0 calc(3px * var(--s, 1)) calc(3px * var(--s, 1)) 0", background: "linear-gradient(90deg, #8d9196, #c9ccd0)" }}></div>
            <div aria-hidden="true" style={{ position: "absolute", right: "-3px", top: "33%", width: "calc(3px * var(--s, 1))", height: "5%", borderRadius: "0 calc(3px * var(--s, 1)) calc(3px * var(--s, 1)) 0", background: "linear-gradient(90deg, #8d9196, #c9ccd0)" }}></div>
            <div role="img" aria-label={t.phoneLabel} style={{ position: "absolute", inset: "0", borderRadius: "clamp(calc(22px * var(--s, 1)), 2vw, calc(30px * var(--s, 1)))", padding: "clamp(calc(3px * var(--s, 1)), 0.28vw, calc(4px * var(--s, 1)))", background: "linear-gradient(145deg, #e4e6e9 0%, #9a9ea4 18%, #d9dbde 45%, #8b8f95 75%, #c6c9cd 100%)", boxShadow: "0 40px 80px rgba(14,21,18,0.18), 0 12px 24px rgba(14,21,18,0.1)", boxSizing: "border-box" }}>
              <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "clamp(calc(19px * var(--s, 1)), 1.75vw, calc(26px * var(--s, 1)))", background: "#050607", padding: "clamp(calc(5px * var(--s, 1)), 0.45vw, calc(7px * var(--s, 1)))", boxSizing: "border-box" }}>
                <div style={{ position: "relative", width: "100%", height: "100%", borderRadius: "clamp(calc(15px * var(--s, 1)), 1.4vw, calc(21px * var(--s, 1)))", overflow: "hidden", background: "#ffffff", display: "flex", flexDirection: "column" }}>
                  <div style={{ flex: "none", height: "8.2%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 9%", fontSize: "clamp(calc(10px * var(--s, 1)), 0.8vw, calc(13px * var(--s, 1)))", fontWeight: "600", color: "#0e1512" }}>
                    <span>9:41</span>
                    <span aria-hidden="true" style={{ position: "absolute", left: "50%", top: "2.4%", width: "clamp(calc(9px * var(--s, 1)), 0.75vw, calc(12px * var(--s, 1)))", aspectRatio: "1", marginLeft: "clamp(-6px, -0.375vw, -4.5px)", borderRadius: "calc(999px * var(--s, 1))", background: "#050607" }}></span>
                    <span aria-hidden="true" style={{ display: "flex", alignItems: "center", gap: "calc(4px * var(--s, 1))" }}>
                      <svg width="14" height="10" viewBox="0 0 14 10" fill="#0e1512">
                        <rect x="0" y="7" width="2.4" height="3" rx="0.6"></rect>
                        <rect x="3.8" y="5" width="2.4" height="5" rx="0.6"></rect>
                        <rect x="7.6" y="2.5" width="2.4" height="7.5" rx="0.6"></rect>
                        <rect x="11.4" y="0" width="2.4" height="10" rx="0.6"></rect>
                      </svg>
                      <svg width="20" height="10" viewBox="0 0 20 10" fill="none">
                        <rect x="0.5" y="0.5" width="16" height="9" rx="2.4" stroke="#0e1512" opacity="0.45"></rect>
                        <rect x="2" y="2" width="11.5" height="6" rx="1.3" fill="#0e1512"></rect>
                        <rect x="17.6" y="3.2" width="1.6" height="3.6" rx="0.8" fill="#0e1512" opacity="0.45"></rect>
                      </svg>
                    </span>
                  </div>
                  <img src="/assets/app-mycard.webp" alt="" style={{ display: "block", width: "100%", height: "auto", flex: "none" }} />
                  <div style={{ flex: "1", position: "relative" }}>
                    <span aria-hidden="true" style={{ position: "absolute", left: "50%", bottom: "22%", width: "34%", height: "calc(4px * var(--s, 1))", marginLeft: "-17%", borderRadius: "calc(4px * var(--s, 1))", background: "#0e1512", opacity: "0.85" }}></span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div data-pc="right" style={{ justifySelf: "start", minWidth: "0", maxWidth: "calc(300px * var(--s, 1))", opacity: "0", willChange: "transform, opacity, filter" }}>
            <p style={{ margin: "0", fontSize: "clamp(calc(15px * var(--s, 1)), 1.05vw, calc(17px * var(--s, 1)))", lineHeight: "1.55", color: "#5b6870", textWrap: "pretty" }}>{t.lead}</p>
            <a className="dc-200d69" href="https://apps.apple.com/us/app/spay/id6762744741" style={{ display: "inline-flex", alignItems: "center", marginTop: "calc(20px * var(--s, 1))", background: "#118EA3", color: "#ffffff", fontSize: "calc(15px * var(--s, 1))", fontWeight: "600", padding: "calc(13px * var(--s, 1)) calc(26px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", textDecoration: "none", transition: "background .2s ease" }}>{t.appCta}</a>
          </div>
        </div>
        <div data-pc="blur" aria-hidden="true" style={{ display: "none", position: "absolute", zIndex: "3", left: "0", right: "0", bottom: "0", height: "42vh", backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", WebkitMaskImage: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.55) 45%, #000 80%)", maskImage: "linear-gradient(180deg, transparent 0%, rgba(0,0,0,0.55) 45%, #000 80%)", pointerEvents: "none" }}></div>
        <div data-pc="fade" aria-hidden="true" style={{ position: "absolute", zIndex: "4", left: "0", right: "0", bottom: "0", height: "18vh", background: "linear-gradient(180deg, rgba(255,255,255,0) 0%, rgba(255,255,255,0.7) 60%, #ffffff 100%)", pointerEvents: "none" }}></div>
        <div data-pc="dim" aria-hidden="true" style={{ position: "absolute", zIndex: "9", inset: "0", background: "#0e1512", opacity: "0", pointerEvents: "none" }}></div>
        <div id="physical-card" role="region" aria-label={t.cardLabel} style={{ position: "absolute", inset: "0", zIndex: "10", overflow: "hidden", background: "#f4efe6", padding: "0 calc(24px * var(--s, 1))", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", borderRadius: "calc(36px * var(--s, 1)) 0 0 calc(36px * var(--s, 1))", boxShadow: "-30px 0 70px rgba(14,21,18,0.18)", transform: "translate3d(100%,0,0)", willChange: "transform" }}>
          <div aria-hidden="true" style={{ position: "absolute", left: "50%", top: "46%", width: "min(calc(900px * var(--s, 1)), 90vw)", height: "min(calc(520px * var(--s, 1)), 60vw)", transform: "translate(-50%, -50%)", background: "radial-gradient(closest-side, rgba(255,255,255,0.85), rgba(255,255,255,0))", pointerEvents: "none" }}></div>
          <div style={{ position: "relative", width: "100%", maxWidth: "calc(880px * var(--s, 1))", margin: "0 auto", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center" }}>
            <h2 data-cs="title" style={{ margin: "0", fontSize: "clamp(calc(38px * var(--s, 1)), 4.6vw, calc(72px * var(--s, 1)))", lineHeight: "1", fontWeight: "800", letterSpacing: "-0.045em", color: "#0e1512", opacity: "0", willChange: "transform, opacity, filter" }}>{t.cardTitle}</h2>
            <div data-cs="stage" style={{ position: "relative", marginTop: "clamp(calc(28px * var(--s, 1)), 5vh, calc(64px * var(--s, 1)))", width: "min(calc(540px * var(--s, 1)), 84vw, 62vh)", aspectRatio: "1280/816", perspective: "calc(1100px * var(--s, 1))" }}>
              <div data-cs="shadow" aria-hidden="true" style={{ position: "absolute", left: "8%", right: "8%", bottom: "-10%", height: "22%", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(60,45,20,0.32), rgba(60,45,20,0))", filter: "blur(8px)", opacity: "0" }}></div>
              <div data-cs="card" style={{ position: "absolute", inset: "0", borderRadius: "4.8%/7.6%", overflow: "hidden", isolation: "isolate", WebkitMaskImage: "-webkit-radial-gradient(white, black)", background: "#2d9793", boxShadow: "0 30px 60px rgba(60,45,20,0.18)", opacity: "0", willChange: "transform, opacity" }}>
                <img src="/assets/card-physical-full.webp" alt={t.cardAlt} style={{ display: "block", width: "100%", height: "100%", objectFit: "cover" }} />
                <div data-cs="shine" aria-hidden="true" style={{ position: "absolute", inset: "-40%", background: "linear-gradient(115deg, rgba(255,255,255,0) 40%, rgba(255,255,255,0.38) 50%, rgba(255,255,255,0) 60%)", transform: "translateX(-60%)", pointerEvents: "none", mixBlendMode: "screen" }}></div>
              </div>
            </div>
            <p data-cs="body" style={{ margin: "clamp(calc(30px * var(--s, 1)), 5.5vh, calc(68px * var(--s, 1))) 0 0", maxWidth: "calc(640px * var(--s, 1))", fontSize: "clamp(calc(17px * var(--s, 1)), 1.3vw, calc(21px * var(--s, 1)))", lineHeight: "1.55", color: "#3d4542", textWrap: "pretty", opacity: "0", willChange: "transform, opacity, filter" }}>{t.cardBody}</p>
            <Link className="dc-200d69" data-cs="cta" href={lhref(locale, "/card/")} style={{ display: "inline-flex", alignItems: "center", marginTop: "calc(30px * var(--s, 1))", background: "#118EA3", color: "#ffffff", fontSize: "calc(16px * var(--s, 1))", fontWeight: "700", padding: "calc(16px * var(--s, 1)) calc(32px * var(--s, 1))", borderRadius: "calc(999px * var(--s, 1))", textDecoration: "none", opacity: "0", boxShadow: "0 10px 24px rgba(17,142,163,0.28)", transition: "background .2s ease" }}>{t.cardCta}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
