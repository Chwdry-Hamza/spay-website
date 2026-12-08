/** Ported from `SPay Card.dc.html` — section #about-hero. */
import type { WebDict } from "../i18n";

export default function CardHero({ t }: { t: WebDict["card"]["hero"] }) {
  return (
    <section id="about-hero" data-ah="section" aria-label={t.ariaLabel} style={{ position: "relative", height: "330vh", background: "#f3f2ed" }}>
      <div data-ah="stage" style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div className="ah-top" data-ah="top">
          <h1 className="ah-h1">
            <span className="ah-ln">
              <span>{t.line1}</span>
            </span>{" "}
            <span className="ah-ln">
              <span>{t.line2}{" "}<em>{t.line2Em}</em></span>
            </span>
          </h1>
        </div>
        <div className="ah-media" data-ah="media">
          <div className="ah-img" data-ah="img" style={{ backgroundImage: "url('/assets/card-hero-hd.webp')", backgroundPosition: "52% 58%" }}></div>
          <div className="ah-shade" data-ah="shade"></div>
          <div className="ah-over" data-ah="over">
            <h2>{t.overTitleA}<br />{t.overTitleB}</h2>
            <p>{t.overBody}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
