/** Ported from `SPay Card.dc.html` — section #physical. */
import type { WebDict } from "../i18n";

export default function Physical({ t, fee }: { t: WebDict["card"]["physical"]; fee: string }) {
  return (
    <section id="physical" data-ph="section" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "9", marginTop: "-200vh", height: "300vh", pointerEvents: "none" }}>
      <div style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div className="ph-panel" data-ph="panel">
          <div className="ph-wrap">
            <div className="ph-media">
              <img className="ph-img" data-ph="card" src="/assets/card-physical-cut.webp" alt={t.imgAlt} />
              <div className="ph-shadow" aria-hidden="true"></div>
            </div>
            <div className="ph-copy">
              <h3 data-ph="rv">{t.title}</h3>
              <p className="ph-d" data-ph="rv">{t.body}</p>
              <ul>
                <li data-ph="rv">{t.perks[0]}</li>
                <li data-ph="rv">{t.perks[1]}</li>
                <li data-ph="rv">{t.perks[2]}</li>
              </ul>
              <div className="ph-price" data-ph="rv">
                <b>$99</b>
                <span>{fee}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
