/** Ported from `SPay About.dc.html` — section #values. */
import type { WebDict } from "../i18n";

export default function Values({ t }: { t: WebDict["about"]["values"] }) {
  return (
    <section id="values" data-vl="section" aria-label={t.title} style={{ position: "relative", background: "#f3f2ed", padding: "calc(40px * var(--s, 1)) 0 0" }}>
      <div className="vl-wrap">
        <h2 className="vl-title" data-vl="title">{t.title}</h2>
        <div className="vl-card" data-vl="card" style={{ top: "calc(110px * var(--s, 1) + 0 * 26px * var(--s, 1))", background: "#b9dfdb", color: "#0e1512" }}>
          <div className="vl-inner" data-vl="inner">
            <div className="vl-copy">
              <h3>{t.items[0].title}</h3>
              <p style={{ color: "#0e1512", opacity: ".82" }}>{t.items[0].body}</p>
            </div>
            <div className="vl-img">
              <div data-vl="img" style={{ backgroundImage: "url('/assets/ab-shopper.webp')", backgroundPosition: "center 62%" }}></div>
            </div>
          </div>
        </div>
        <div className="vl-card" data-vl="card" style={{ top: "calc(110px * var(--s, 1) + 1 * 26px * var(--s, 1))", background: "#0e1512", color: "#ffffff" }}>
          <div className="vl-inner" data-vl="inner">
            <div className="vl-copy">
              <h3>{t.items[1].title}</h3>
              <p style={{ color: "#ffffff", opacity: ".82" }}>{t.items[1].body}</p>
            </div>
            <div className="vl-img">
              <div data-vl="img" style={{ backgroundImage: "url('/assets/px-hold.webp')" }}></div>
            </div>
          </div>
        </div>
        <div className="vl-card" data-vl="card" style={{ top: "calc(110px * var(--s, 1) + 2 * 26px * var(--s, 1))", background: "#118EA3", color: "#ffffff" }}>
          <div className="vl-inner" data-vl="inner">
            <div className="vl-copy">
              <h3>{t.items[2].title}</h3>
              <p style={{ color: "#ffffff", opacity: ".82" }}>{t.items[2].body}</p>
            </div>
            <div className="vl-img">
              <div data-vl="img" style={{ backgroundImage: "url('/assets/ab-street.webp')" }}></div>
            </div>
          </div>
        </div>
        <div className="vl-card" data-vl="card" style={{ top: "calc(110px * var(--s, 1) + 3 * 26px * var(--s, 1))", background: "#ffffff", color: "#0e1512" }}>
          <div className="vl-inner" data-vl="inner">
            <div className="vl-copy">
              <h3>{t.items[3].title}</h3>
              <p style={{ color: "#0e1512", opacity: ".82" }}>{t.items[3].body}</p>
            </div>
            <div className="vl-img">
              <div data-vl="img" style={{ backgroundImage: "url('/assets/ab-cart.webp')" }}></div>
            </div>
          </div>
        </div>
        <div aria-hidden="true" style={{ height: "100vh" }}></div>
      </div>
    </section>
  );
}
