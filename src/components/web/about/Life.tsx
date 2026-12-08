/** Ported from `SPay About.dc.html` — section #life. */
import type { WebDict } from "../i18n";

export default function Life({ t }: { t: WebDict["about"]["life"] }) {
  return (
    <section id="life" data-lf="section" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "5", marginTop: "-100vh", height: "380vh", background: "#ffffff", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(14,40,46,0.16)" }}>
      <div style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden", display: "flex", flexDirection: "column", justifyContent: "center" }}>
        <div className="lf-head" data-lf="head">
          <h2>{t.titleA}<br />{t.titleB}</h2>
        </div>
        <div className="lf-track" data-lf="track">
          <div className="lf-card" data-lf="card">
            <div className="lf-img">
              <div data-lf="img" style={{ backgroundImage: "url('/assets/one-tap.webp')" }}></div>
            </div>
            <div className="lf-cap" data-lf="cap">
              <h3>{t.items[0].title}</h3>
              <p>{t.items[0].body}</p>
            </div>
          </div>
          <div className="lf-card" data-lf="card">
            <div className="lf-img">
              <div data-lf="img" style={{ backgroundImage: "url('/assets/lf-style.webp')", backgroundPosition: "58% center" }}></div>
            </div>
            <div className="lf-cap" data-lf="cap">
              <h3>{t.items[1].title}</h3>
              <p>{t.items[1].body}</p>
            </div>
          </div>
          <div className="lf-card" data-lf="card">
            <div className="lf-img">
              <div data-lf="img" style={{ backgroundImage: "url('/assets/lf-essentials.webp')", backgroundPosition: "50% center" }}></div>
            </div>
            <div className="lf-cap" data-lf="cap">
              <h3>{t.items[2].title}</h3>
              <p>{t.items[2].body}</p>
            </div>
          </div>
          <div className="lf-card" data-lf="card">
            <div className="lf-img">
              <div data-lf="img" style={{ backgroundImage: "url('/assets/tap-spay.webp')" }}></div>
            </div>
            <div className="lf-cap" data-lf="cap">
              <h3>{t.items[3].title}</h3>
              <p>{t.items[3].body}</p>
            </div>
          </div>
          <div className="lf-card" data-lf="card">
            <div className="lf-img">
              <div data-lf="img" style={{ backgroundImage: "url('/assets/lf-groceries.webp')", backgroundPosition: "60% center" }}></div>
            </div>
            <div className="lf-cap" data-lf="cap">
              <h3>{t.items[4].title}</h3>
              <p>{t.items[4].body}</p>
            </div>
          </div>
          <div className="lf-card" data-lf="card">
            <div className="lf-img">
              <div data-lf="img" style={{ backgroundImage: "url('/assets/one-mural.jpg')" }}></div>
            </div>
            <div className="lf-cap" data-lf="cap">
              <h3>{t.items[5].title}</h3>
              <p>{t.items[5].body}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
