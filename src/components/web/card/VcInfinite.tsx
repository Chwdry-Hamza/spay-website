import type { CSSProperties } from "react";
import type { WebDict } from "../i18n";

/** Ported from `SPay Card.dc.html` — section #vc-infinite. */
export default function VcInfinite({ t, fee }: { t: WebDict["card"]["infinite"]; fee: string }) {
  return (
    <section className="vc-sec" id="vc-infinite" data-vc="sec" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "7", marginTop: "-100vh", height: "200vh", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,40,0.22)", background: "#e1f2e9", "--vc-accent": "#0f7a52" } as CSSProperties}>
      <div className="vc-stage" style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div className="vc-wrap">
          <div className="vc-left">
            <h3 data-vc="rv">{t.title}</h3>
            <p className="vc-d" data-vc="rv">{t.body}</p>
            <ul>
              <li data-vc="rv">{t.perks[0].replace("{amount}", () => "$1,500,000")}</li>
              <li data-vc="rv">{t.perks[1]}</li>
              <li data-vc="rv">{t.perks[2]}</li>
            </ul>
            <div className="vc-price" data-vc="rv">
              <b>$49.99</b>
              <span>{fee}</span>
            </div>
          </div>
          <div className="vc-right">
            <div className="vc-persp">
              <div className="vc-tilt" data-vc="tilt">
                <img className="vc-img" src="/assets/vcard-infinite.webp" alt={t.imgAlt} />
              </div>
            </div>
            <div className="vc-shadow" data-vc="shadow" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
