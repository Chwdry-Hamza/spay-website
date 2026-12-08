/** Ported from `SPay About.dc.html` — section #world. */
import type { WebDict } from "../i18n";

export default function World({ t }: { t: WebDict["about"]["world"] }) {
  return (
    <section id="world" data-wd="section" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "5", height: "100svh", minHeight: "calc(640px * var(--s, 1))", background: "#ffffff", overflow: "hidden" }}>
      <div className="wd-copy" data-wd="copy">
        <h2>{t.titleA}<br />{t.titleB}</h2>
        <p>{t.body}</p>
        <div className="wd-chip" aria-hidden="true">
          <span className="wd-stack" data-wd="stack">
            <i></i>
            <i></i>
            <i></i>
          </span>
          <span>{t.chipBefore}{t.chipBefore && " "}<b data-wd="name" data-names={JSON.stringify(t.places)}>{t.places.ae}</b>{t.chipAfter && " " + t.chipAfter}</span>
        </div>
      </div>
      <canvas className="wd-cv" data-wd="cv" aria-hidden="true"></canvas>
    </section>
  );
}
