/** Ported from `SPay Contact.dc.html` — section #contact-direct. */
import type { WebDict } from "../i18n";

export default function ContactDirect({ t }: { t: WebDict["contact"]["direct"] }) {
  return (
    <section id="contact-direct" data-cs="sec" aria-label={t.title} style={{ position: "relative", zIndex: "5", marginTop: "-100vh", height: "200vh", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,40,0.22)", background: "#ffffff" }}>
      <div style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden", display: "flex", alignItems: "center" }}>
        <div className="ct-wrap ct-direct">
          <h2 className="ct-h2" data-cs="rv">{t.title}</h2>
          <div className="ct-cards">
            <a className="ct-card" data-cs="card" href="mailto:support@spay.finance">
              <div className="ct-ph">
                <div data-cs="img" style={{ backgroundImage: "url('/assets/ct-mail.webp')" }}></div>
              </div>
              <div className="ct-cbody">
                <span className="ct-lbl">{t.email.label}</span>
                <b>support@spay.finance</b>
                <p>{t.email.body}</p>
              </div>
            </a>
            {" "}
            <a className="ct-card" data-cs="card" href="tel:+971559476972">
              <div className="ct-ph">
                <div data-cs="img" style={{ backgroundImage: "url('/assets/ct-call.webp')" }}></div>
              </div>
              <div className="ct-cbody">
                <span className="ct-lbl">{t.phone.label}</span>
                <b>+971 55 947 6972</b>
                <p>{t.phone.body}</p>
              </div>
            </a>
            <div className="ct-card ct-hours" data-cs="card">
              <div className="ct-ph">
                <div data-cs="img" style={{ backgroundImage: "url('/assets/ct-hours-wide.webp')", backgroundPosition: "center 40%" }}></div>
              </div>
              <div className="ct-cbody">
                <span className="ct-lbl">{t.hours.label}</span>
                <b>{t.hours.days}</b>
                <p>{t.hours.timeA}<br />{t.hours.timeB}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
