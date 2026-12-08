/** Ported from `SPay Card.dc.html` — section #wallet. */
import type { WebDict } from "../i18n";

export default function Wallet({ t }: { t: WebDict["card"]["wallet"] }) {
  return (
    <section id="wallet" data-wl="section" aria-label={t.ariaLabel} style={{ position: "relative", zIndex: "5", marginTop: "-100vh", height: "200vh", borderRadius: "calc(36px * var(--s, 1)) calc(36px * var(--s, 1)) 0 0", boxShadow: "0 -24px 60px rgba(8,30,40,0.22)", background: "#ffffff" }}>
      <div style={{ position: "sticky", top: "0", height: "100svh", overflow: "hidden" }}>
        <div className="wl-wrap">
          <div className="wl-copy">
            <h2 data-wl="rv">{t.titleA}<br />{t.titleB}{" "}<em>{t.titleEm}</em></h2>
            <p data-wl="rv">{t.body}</p>
            <div className="wl-pills" data-wl="rv">
              <span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.4 12.6c0-2.4 2-3.5 2-3.6-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.2.8 1.1 1.7 2.3 2.9 2.3 1.1 0 1.6-.7 3-.7s1.8.7 3 .7c1.2 0 2-1.1 2.8-2.2.9-1.3 1.2-2.5 1.3-2.6-.1 0-2.5-.9-2.5-3.7zM14.1 5.6c.6-.8 1.1-1.8 1-2.9-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.8 1 .1 2.1-.5 2.7-1.3z"></path></svg>Apple Pay</span>
              <span><svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M3 7.5A2.5 2.5 0 0 1 5.5 5h13A2.5 2.5 0 0 1 21 7.5V9H3zM3 11h18v5.5a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 16.5zm12.5 3a1.5 1.5 0 1 0 0 3h2a1.5 1.5 0 0 0 0-3z"></path></svg>Google Wallet</span>
            </div>
          </div>
          <div className="wl-pics">
            <figure className="wl-fig" data-wl="fig">
              <div className="wl-ph">
                <div data-wl="img" style={{ backgroundImage: "url('/assets/one-tap.webp')" }}></div>
              </div>
              <figcaption>{t.captions[0]}</figcaption>
            </figure>
            <figure className="wl-fig" data-wl="fig">
              <div className="wl-ph">
                <div data-wl="img" style={{ backgroundImage: "url('/assets/tap-spay.webp')" }}></div>
              </div>
              <figcaption>{t.captions[1]}</figcaption>
            </figure>
          </div>
        </div>
      </div>
    </section>
  );
}
