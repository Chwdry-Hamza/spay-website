import type { CSSProperties } from "react";
import type { WebDict } from "../i18n";

/** Ported from `SPay Card.dc.html` — section #vc-signature. */
export default function VcSignature({ t, fee }: { t: WebDict["card"]["signature"]; fee: string }) {
  return (
    <section className="vc-sec" id="vc-signature" data-vc="sec" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "6", marginTop: "-100vh", height: "200vh", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,40,0.22)", background: "#fbece1", "--vc-accent": "#c4561a" } as CSSProperties}>
      <div className="vc-stage" style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div className="vc-wrap">
          <div className="vc-left">
            <h3 data-vc="rv">{t.title}</h3>
            <p className="vc-d" data-vc="rv">{t.body}</p>
            <ul>
              <li data-vc="rv">{t.perks[0]}</li>
              <li data-vc="rv">{t.perks[1]}</li>
              <li data-vc="rv">{t.perks[2]}</li>
            </ul>
            <div className="vc-price" data-vc="rv">
              <b>$19.99</b>
              <span>{fee}</span>
            </div>
          </div>
          <div className="vc-right">
            <div className="vc-persp">
              <div className="vc-tilt" data-vc="tilt">
                <img className="vc-img" src="/assets/vcard-signature.webp" alt={t.imgAlt} />
              </div>
            </div>
            <div className="vc-shadow" data-vc="shadow" aria-hidden="true"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
