import type { CSSProperties } from "react";
import type { WebDict } from "../i18n";

/** Ported from `SPay Homepage.dc.html` — section #inside-app. */
export default function InsideApp({ t }: { t: WebDict["home"]["insideApp"] }) {
  return (
    <section id="inside-app" aria-label={t.sectionLabel} style={{ position: "relative", zIndex: "5", height: "980vh", background: "#f3f2ed" }}>
      <div style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div data-ia="dim" aria-hidden="true" style={{ position: "absolute", inset: "0", zIndex: "50", background: "#0e1512", opacity: "0", pointerEvents: "none" }}></div>
        <div className="fc-panel" style={{ position: "absolute", inset: "0", perspective: "calc(1400px * var(--s, 1))", perspectiveOrigin: "50% 45%", overflow: "hidden", "--fc-w": "min(33vh, calc(310px * var(--s, 1)))" } as CSSProperties}>
          <div data-ia="texts" aria-live="polite" style={{ position: "absolute", left: "0", top: "50%", width: "100%", height: "0", zIndex: "40", pointerEvents: "none" }}>
            {t.screens.map((sc, i) => (
              <div key={i} data-ia="txt" style={{ position: "absolute", left: "0", top: "0", opacity: "0", visibility: "hidden", willChange: "transform, opacity" }}>
                <h3 className="ia-h">{sc.title}</h3>
                <p className="ia-p">{sc.body}</p>
              </div>
            ))}
          </div>
          <div data-ia="head" style={{ position: "absolute", inset: "0", display: "flex", alignItems: "center", justifyContent: "center", pointerEvents: "none", opacity: "0", willChange: "transform, opacity" }}>
            <h2 style={{ margin: "0", padding: "0 calc(24px * var(--s, 1))", textAlign: "center", fontFamily: "var(--font-sans)", fontSize: "clamp(calc(48px * var(--s, 1)), 8.4vw, calc(150px * var(--s, 1)))", lineHeight: "0.95", letterSpacing: "-0.05em", fontWeight: "800", color: "#0e1512" }}>{t.title}</h2>
          </div>
          <div data-fc="card" data-y="-4" data-r="-2.5" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "10" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-01-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[0].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="5" data-r="2" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "11" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-02-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[1].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="-7" data-r="-1.5" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "12" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-03-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[2].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="3" data-r="3" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "13" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-04-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[3].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="-2" data-r="-2" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "14" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-05-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[4].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="6" data-r="1.5" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "15" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-06-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[5].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="-6" data-r="-3" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "16" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-07-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[6].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="2" data-r="2.5" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "17" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-08-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[7].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="-3" data-r="-1" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "18" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-09-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[8].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
          <div data-fc="card" data-y="5" data-r="2" style={{ position: "absolute", left: "50%", top: "50%", width: "var(--fc-w)", marginLeft: "calc(var(--fc-w) / -2)", marginTop: "calc(var(--fc-w) * -1.03)", opacity: "0", transformStyle: "preserve-3d", willChange: "transform", zIndex: "19" }}>
            <div style={{ position: "relative", width: "100%", aspectRatio: "79/163", transformStyle: "preserve-3d" }}>
              <span aria-hidden="true" style={{ position: "absolute", right: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "100% 50%", transform: "rotateY(-90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "21%", height: "12%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
                <i style={{ position: "absolute", left: "26%", right: "26%", top: "36%", height: "6%", borderRadius: "calc(4px * var(--s, 1))", background: "linear-gradient(90deg, #6b7075, #dfe2e5 45%, #9a9fa4)", boxShadow: "0 0 0 1px rgba(40,44,48,0.35)" }}></i>
              </span>
              <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "3.2%", bottom: "3.2%", width: "calc(var(--fc-w) * 0.12)", transformOrigin: "0 50%", transform: "rotateY(90deg)", background: "linear-gradient(90deg, #5d6268 0%, #c4c8cc 22%, #eef0f2 42%, #a3a8ad 62%, #6b7075 85%, #3a3e43 100%)", borderRadius: "2px" }}></span>
              <span aria-hidden="true" style={{ position: "absolute", inset: "0", borderRadius: "7.5%/3.6%", transform: "translateZ(calc(var(--fc-w) * -0.12))", background: "linear-gradient(135deg, #4a4f55, #23262a 50%, #55595e)" }}></span>
              <div style={{ position: "absolute", inset: "0", transform: "translateZ(1px)", borderRadius: "7.5%/3.6%", background: "linear-gradient(135deg, #5d6268 0%, #2a2d31 22%, #8d9297 48%, #3a3e43 70%, #6b7075 100%)", boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.22), 0 4vh 8vh rgba(20,28,32,0.28)" }}>
                <div style={{ position: "absolute", inset: "1%", borderRadius: "6.8%/3.3%", background: "linear-gradient(160deg, #15181b 0%, #050607 50%, #111416 100%)" }}></div>
                <div style={{ position: "relative", margin: "2.4%", width: "95.2%", height: "calc(100% - 4.8% * 79 / 163)", borderRadius: "5.6%/2.7%", overflow: "hidden", background: "#ffffff" }}>
                  <img src="/assets/app-screen-10-hd.webp" alt={`${t.screenAltPrefix} ${t.screens[9].title}`} style={{ position: "absolute", left: "0", right: "0", top: "3.4%", width: "100%", height: "96.6%", objectFit: "cover", objectPosition: "top center", display: "block" }} />
                  <span style={{ position: "absolute", left: "50%", top: "1.3%", width: "3.6%", aspectRatio: "1", marginLeft: "-1.8%", borderRadius: "calc(999px * var(--s, 1))", background: "#060708" }}></span>
                  {" "}
                  <span aria-hidden="true" style={{ position: "absolute", inset: "0", background: "linear-gradient(118deg, rgba(255,255,255,0.28) 0%, rgba(255,255,255,0.08) 22%, rgba(255,255,255,0) 38%, rgba(255,255,255,0) 70%, rgba(255,255,255,0.10) 100%)", pointerEvents: "none" }}></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
