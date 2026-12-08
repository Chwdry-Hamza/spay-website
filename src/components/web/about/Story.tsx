import { Fragment } from "react";
import type { Locale } from "@/i18n/locales";
import { isRtl, type WebDict } from "../i18n";

/**
 * Ported from `SPay About.dc.html` — section #about-story.
 * The paragraph colours in as you scroll, one `data-sc="ch"` span at a time:
 * a span per letter, or per word in right-to-left scripts so letters still join.
 *
 * The stage is exactly one screen tall and clips, so the type is sized by the
 * window's height as well as its width: on a wide, short laptop window the
 * paragraph otherwise ran off the bottom of the screen.
 */
export default function Story({ t, locale }: { t: WebDict["about"]["story"]; locale: Locale }) {
  const rtl = isRtl(locale);
  const words = t.para.split(" ").filter(Boolean);
  const tagAt = words.findIndex((w) => w.includes(t.tagWord));
  return (
    <section id="about-story" data-sc="section" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "5", marginTop: "-100vh", height: "300vh", background: "#f3f2ed", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,40,0.25)" }}>
      <div data-sc="stage" style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" }}>
        <div className="sc-wrap" style={{ width: "100%", maxWidth: "1500px", padding: "0 clamp(20px, 5vw, 96px)", boxSizing: "border-box", textAlign: "center" }}>
          <h2 data-sc="head" style={{ margin: "0 0 clamp(18px, 4vh, 48px)", fontSize: "clamp(34px, min(8.6vw, 14vh), 168px)", lineHeight: "0.9", letterSpacing: "-0.045em", color: "#0e1512", opacity: "0", textWrap: "balance" }}>
            <span style={{ fontFamily: "var(--font-sans, Inter, sans-serif)", fontWeight: "900" }}>{t.headA}</span>
            {" "}
            <span style={{ fontFamily: "'Iowan Old Style', 'Palatino Linotype', Palatino, Georgia, 'Times New Roman', serif", fontWeight: "400", letterSpacing: "-0.03em" }}>{t.headB}</span>
          </h2>
          <p data-sc="para" aria-label={t.para} style={{ margin: "0 auto", maxWidth: "27ch", fontFamily: "var(--font-sans, Inter, sans-serif)", fontSize: "clamp(24px, min(4.3vw, 6.2vh), 84px)", lineHeight: "1.08", letterSpacing: "-0.035em", fontWeight: "800", color: "rgb(180,214,217)", textWrap: "balance" }}>
            {words.map((word, i) => (
              <Fragment key={i}>
                {i > 0 && " "}
                <span style={{ position: "relative", display: "inline-block", whiteSpace: "nowrap" }}>
                  {(rtl ? [word] : Array.from(word)).map((ch, j) => (
                    <span key={j} data-sc="ch">{ch}</span>
                  ))}
                  {i === tagAt && (
                    <span data-sc="tag" data-r="-4" aria-hidden="true" style={{ position: "absolute", left: "50%", top: "-0.42em", zIndex: "2", fontSize: "clamp(11px, 0.3em, 18px)", fontWeight: "700", letterSpacing: "-0.01em", lineHeight: "1", whiteSpace: "nowrap", color: "#ffffff", background: "#118EA3", padding: "0.62em 1.15em", borderRadius: "999px", boxShadow: "0 10px 24px rgba(17,142,164,0.28)", transform: "translate(-50%,-50%) rotate(-4deg) scale(0)", opacity: "0", pointerEvents: "none", willChange: "transform, opacity" }}>{t.tag}</span>
                  )}
                </span>
              </Fragment>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
