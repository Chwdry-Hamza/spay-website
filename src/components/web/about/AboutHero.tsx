/** Ported from `SPay About.dc.html` — section #about-hero. */
import type { WebDict } from "../i18n";

export default function AboutHero({ t }: { t: WebDict["about"]["hero"] }) {
  return (
    <section id="about-hero" data-ah="section" aria-label={t.ariaLabel} style={{ position: "relative", height: "330vh", background: "#f3f2ed" }}>
      <div data-ah="stage" style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div className="ah-top" data-ah="top">
          <h1 className="ah-h1">
            <span className="ah-ln">
              <span>{t.line1}</span>
            </span>{" "}
            <span className="ah-ln">
              <span><em>{t.line2Em}</em>{" "}{t.line2}</span>
            </span>
          </h1>
        </div>
        <div className="ah-media" data-ah="media">
          <div className="ah-img" data-ah="img" style={{ backgroundImage: "url('/assets/about-hero.webp')" }}></div>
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
