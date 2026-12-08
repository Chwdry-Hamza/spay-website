import type { CSSProperties } from "react";
import type { Locale } from "@/i18n/locales";
import { isRtl, type WebDict } from "../i18n";

/** The big animated word: one span per letter, or per word in RTL scripts so letters stay joined. */
function BigWord({ word, locale }: { word: string; locale: Locale }) {
  const units = isRtl(locale) ? word.split(/( )/).filter(Boolean) : Array.from(word);
  return units.map((u, i) =>
    u === " " ? (
      <span key={i} className="px-l px-sp"></span>
    ) : (
      <span key={i} className="px-l" style={{ "--d": `${250 + 60 * i}ms` } as CSSProperties}>{u}</span>
    ),
  );
}

/** Ported from `SPay Homepage.dc.html` — section #pillars. */
export default function Pillars({ t, locale }: { t: WebDict["home"]["pillars"]; locale: Locale }) {
  return (
    <section id="pillars" aria-label={t.sectionLabel} style={{ position: "relative", zIndex: "6", background: "#f3f2ed" }}>
      <div className="px-wrap">
        <div className="px-row" data-px="row">
          <div className="px-panel" data-px="panel" data-open="1" role="button" tabIndex={0} aria-expanded="true" aria-label={t.panels[0].name}>
            <div className="px-img" role="img" aria-label={t.panels[0].imageLabel} style={{ backgroundImage: "url('/assets/px-send.webp')" }}></div>
            <div className="px-shade" aria-hidden="true"></div>
            <div className="px-label">{t.panels[0].label}</div>
            <div className="px-info">
              <h3>{t.panels[0].title}</h3>
              <ul>
                {t.panels[0].points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
            <div className="px-big" aria-hidden="true">
              <BigWord word={t.panels[0].label} locale={locale} />
            </div>
          </div>
          <div className="px-panel" data-px="panel" data-open="0" role="button" tabIndex={0} aria-expanded="false" aria-label={t.panels[1].name}>
            <div className="px-img" role="img" aria-label={t.panels[1].imageLabel} style={{ backgroundImage: "url('/assets/px-hold.webp')" }}></div>
            <div className="px-shade" aria-hidden="true"></div>
            <div className="px-label">{t.panels[1].label}</div>
            <div className="px-info">
              <h3>{t.panels[1].title}</h3>
              <ul>
                {t.panels[1].points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
            <div className="px-big" aria-hidden="true">
              <BigWord word={t.panels[1].label} locale={locale} />
            </div>
          </div>
          <div className="px-panel" data-px="panel" data-open="0" role="button" tabIndex={0} aria-expanded="false" aria-label={t.panels[2].name}>
            <div className="px-img" role="img" aria-label={t.panels[2].imageLabel} style={{ backgroundImage: "url('/assets/px-spend.webp')", backgroundPosition: "62% center" }}></div>
            <div className="px-shade" aria-hidden="true"></div>
            <div className="px-label">{t.panels[2].label}</div>
            <div className="px-info">
              <h3>{t.panels[2].title}</h3>
              <ul>
                {t.panels[2].points.map((pt) => <li key={pt}>{pt}</li>)}
              </ul>
            </div>
            <div className="px-big" aria-hidden="true">
              <BigWord word={t.panels[2].label} locale={locale} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
