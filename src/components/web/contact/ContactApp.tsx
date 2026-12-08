/** Ported from `SPay Contact.dc.html` — section #contact-app. */
import type { WebDict } from "../i18n";

export default function ContactApp({ t }: { t: WebDict["contact"]["app"] }) {
  return (
    <section id="contact-app" data-cs="sec" aria-label={t.title} style={{ position: "relative", zIndex: "6", marginTop: "-100vh", height: "200vh", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,40,0.22)", background: "#f3f2ed" }}>
      <div style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div className="ct-wrap ct-app">
          <div className="ct-app-ph" data-cs="card">
            <div data-cs="img" style={{ backgroundImage: "url('/assets/ct-chat.webp')" }}></div>
          </div>
          <div>
            <h2 className="ct-h2" data-cs="rv">{t.title}</h2>
            <p className="ct-app-p" data-cs="rv">{t.body}</p>
            <div className="ct-rows">
              <div className="ct-row" data-cs="rv">
                <h3>{t.assistant.title}</h3>
                <span>{t.assistant.when}</span>
                <p>{t.assistant.body}</p>
              </div>
              <div className="ct-row" data-cs="rv">
                <h3>{t.human.title}</h3>
                <span>{t.human.when}</span>
                <p>{t.human.body}</p>
              </div>
              <div className="ct-row" data-cs="rv">
                <h3>{t.urgent.title}</h3>
                <span>{t.urgent.when}</span>
                <p>{t.urgent.bodyA}{" "}<a href="tel:+971559476972">+971 55 947 6972</a>{" "}{t.urgent.bodyB}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
