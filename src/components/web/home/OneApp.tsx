import type { WebDict } from "../i18n";
/** Ported from `SPay Homepage.dc.html` — section #one-app. */
export default function OneApp({ t }: { t: WebDict["home"]["oneApp"] }) {
  return (
    <section id="one-app" aria-label={t.sectionLabel} style={{ position: "relative", zIndex: "5", marginTop: "-100vh", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,50,0.22)", overflow: "hidden", minHeight: "max(100vh, calc(720px * var(--s, 1)))", backgroundColor: "#f4f3ee", backgroundImage: "linear-gradient(115deg, transparent 0 18%, rgba(255,255,255,0.75) 18% 30%, transparent 30% 52%, rgba(255,255,255,0.6) 52% 61%, transparent 61% 80%, rgba(255,255,255,0.7) 80% 88%, transparent 88%)", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <figure data-par="0.12" data-oa="" style={{ position: "absolute", zIndex: "1", margin: "0", left: "10%", top: "9%", width: "clamp(calc(120px * var(--s, 1)), 11vw, calc(220px * var(--s, 1)))", aspectRatio: "3/4", borderRadius: "calc(14px * var(--s, 1))", overflow: "hidden", boxShadow: "0 18px 40px rgba(20,24,20,0.14)", willChange: "transform" }}>
        <img src="/assets/one-tap.webp" alt={t.photoAlts[0]} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "48% 50%", display: "block" }} />
      </figure>
      <figure data-par="-0.1" data-oa="" style={{ position: "absolute", zIndex: "1", margin: "0", right: "3%", top: "38%", width: "clamp(calc(110px * var(--s, 1)), 10.5vw, calc(210px * var(--s, 1)))", aspectRatio: "3/4", borderRadius: "calc(14px * var(--s, 1))", overflow: "hidden", boxShadow: "0 18px 40px rgba(20,24,20,0.14)", willChange: "transform" }}>
        <img src="/assets/one-rack.webp" alt={t.photoAlts[1]} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </figure>
      <figure data-par="0.2" data-oa="" style={{ position: "absolute", zIndex: "1", margin: "0", left: "9%", top: "62%", width: "clamp(calc(140px * var(--s, 1)), 15vw, calc(300px * var(--s, 1)))", aspectRatio: "3/4", borderRadius: "calc(14px * var(--s, 1))", overflow: "hidden", boxShadow: "0 18px 40px rgba(20,24,20,0.14)", willChange: "transform" }}>
        <img src="/assets/one-bags.webp" alt={t.photoAlts[2]} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "58% 50%", display: "block" }} />
      </figure>
      <figure data-par="-0.16" data-oa="" style={{ position: "absolute", zIndex: "1", margin: "0", right: "12%", top: "6%", width: "clamp(calc(140px * var(--s, 1)), 15vw, calc(300px * var(--s, 1)))", aspectRatio: "4/5", borderRadius: "calc(14px * var(--s, 1))", overflow: "hidden", boxShadow: "0 18px 40px rgba(20,24,20,0.14)", willChange: "transform" }}>
        <img src="/assets/one-mural.jpg" alt={t.photoAlts[3]} style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
      </figure>
      <figure data-par="0.24" data-oa="" style={{ position: "absolute", zIndex: "1", margin: "0", right: "9%", top: "70%", width: "clamp(calc(130px * var(--s, 1)), 13vw, calc(270px * var(--s, 1)))", aspectRatio: "3/4", borderRadius: "calc(14px * var(--s, 1))", overflow: "hidden", boxShadow: "0 18px 40px rgba(20,24,20,0.14)", willChange: "transform" }}>
        <img src="/assets/one-kid.webp" alt={t.photoAlts[4]} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "72% 40%", display: "block" }} />
      </figure>
      <div data-oa-text="" style={{ position: "relative", zIndex: "2", textAlign: "center", padding: "0 calc(24px * var(--s, 1))", willChange: "transform, opacity" }}>
        <h2 style={{ margin: "0", fontSize: "clamp(calc(48px * var(--s, 1)), 8.4vw, calc(160px * var(--s, 1)))", lineHeight: "0.9", fontWeight: "800", letterSpacing: "-0.055em", color: "#0e1512", textWrap: "balance" }}>{t.titleA}<br />{t.titleB}</h2>
        <p style={{ margin: "calc(28px * var(--s, 1)) 0 0", fontFamily: "Georgia, 'Times New Roman', serif", fontSize: "clamp(calc(20px * var(--s, 1)), 1.9vw, calc(34px * var(--s, 1)))", lineHeight: "1.2", letterSpacing: "-0.02em", color: "#1c2420" }}>{t.lead}</p>
      </div>
    </section>
  );
}
