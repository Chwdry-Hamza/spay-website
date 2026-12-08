import type { WebDict } from "../i18n";
/** Ported from `SPay Homepage.dc.html` — section #virtual-cards. */
export default function VirtualCards({ t }: { t: WebDict["home"]["virtualCards"] }) {
  return (
    <section id="virtual-cards" aria-label={t.sectionLabel} style={{ position: "relative", zIndex: "5", height: "190vh", background: "#050708" }}>
      <div data-vc="stage" style={{ position: "sticky", top: "0", height: "100vh", minHeight: "calc(620px * var(--s, 1))", overflow: "hidden", background: "linear-gradient(160deg, #b4e3de 0%, #a2d9d4 45%, #94cfca 100%)" }}>
        <div aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "0", pointerEvents: "none" }}>
          <span style={{ position: "absolute", left: "-8%", top: "30%", width: "46vw", height: "46vw", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(17,142,163,0.30), rgba(17,142,163,0))", filter: "blur(30px)" }}></span>
          {" "}
          <span style={{ position: "absolute", right: "-10%", top: "-14%", width: "48vw", height: "48vw", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(255,255,255,0.55), rgba(255,255,255,0))", filter: "blur(36px)" }}></span>
          {" "}
          <span style={{ position: "absolute", right: "12%", bottom: "-30%", width: "44vw", height: "44vw", borderRadius: "50%", background: "radial-gradient(closest-side, rgba(52,170,140,0.25), rgba(52,170,140,0))", filter: "blur(36px)" }}></span>
          {" "}
          <span style={{ position: "absolute", left: "4%", right: "4%", top: "5%", bottom: "5%", borderRadius: "calc(44px * var(--s, 1))", background: "linear-gradient(145deg, rgba(255,255,255,0.42) 0%, rgba(255,255,255,0.18) 45%, rgba(255,255,255,0.10) 100%)", border: "1px solid rgba(255,255,255,0.65)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.9), inset 0 -30px 60px rgba(11,60,68,0.06), 0 30px 80px rgba(11,60,68,0.16)" }}></span>
          {" "}
          <span style={{ position: "absolute", left: "4%", right: "4%", top: "5%", height: "38%", borderRadius: "calc(44px * var(--s, 1)) calc(44px * var(--s, 1)) 0 0", background: "linear-gradient(180deg, rgba(255,255,255,0.10), rgba(255,255,255,0))", pointerEvents: "none" }}></span>
        </div>
        <div data-vc="copy" style={{ position: "absolute", zIndex: "5", left: "0", right: "0", top: "clamp(calc(48px * var(--s, 1)), 8vh, calc(92px * var(--s, 1)))", padding: "0 calc(24px * var(--s, 1))", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", willChange: "transform, opacity" }}>
          <h2 style={{ margin: "0", fontSize: "clamp(calc(40px * var(--s, 1)), 5vw, calc(80px * var(--s, 1)))", lineHeight: "1", fontWeight: "800", letterSpacing: "-0.045em", color: "#0b3c44" }}>{t.title}</h2>
        </div>
        {/* The card animation is a pre-rendered video (see the note in
            home/extra.ts): it used to be three 3D cards, a phone and its
            screen animated by script on every frame. initVirtual loads the
            file near the section and plays it once when the design's
            animation used to start. "win" is the inside of the glass panel
            (the design clipped the scene to the same rounded rectangle). */}
        <div data-vc="scene" aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "2", pointerEvents: "none", willChange: "transform, opacity" }}>
          <div data-vc="win" style={{ position: "absolute", left: "4%", right: "4%", top: "5%", bottom: "5%", borderRadius: "calc(44px * var(--s, 1))", overflow: "hidden", containerType: "size" }}>
            <video data-vc="video" muted playsInline preload="none" disablePictureInPicture disableRemotePlayback tabIndex={-1}></video>
          </div>
        </div>
        <div data-vc="dropdim" aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "19", background: "#0b3c44", opacity: "0", pointerEvents: "none" }}></div>
        <div data-vc="drop" aria-hidden="true" style={{ display: "none", position: "absolute", inset: "0", zIndex: "20", overflow: "hidden", background: "#f3f2ed", borderRadius: "calc(40px * var(--s, 1)) calc(40px * var(--s, 1)) 0 0", boxShadow: "0 -30px 80px rgba(11,40,46,0.25)", transform: "translate3d(0,101%,0)", willChange: "transform" }}>
        </div>
      </div>
    </section>
  );
}
