import type { ReactNode } from "react";
import WebShell from "../WebShell";
import { ArticleMotion } from "../motion/PageMotion";
import type { WebPage } from "../chrome/nav";
import css from "./styles";
import type { Locale } from "@/i18n/locales";

/**
 * A plain text page in the new design — search, the legal pages, CMS content
 * pages and the 404. The design has no artboard for these, so they use the
 * article template (SPay Article.dc.html) without its cover photo: same
 * column, type scale and reveal animation.
 *
 * Pass `title` (and optionally `eyebrow`, `lead`) for the standard heading
 * and the body as children; or pass `custom` to render the whole `.ar-body`
 * yourself (the legal pages do, so the CMS preview can edit the heading).
 */
export default function TextPage({
  active,
  label,
  eyebrow,
  title,
  lead,
  children,
  custom,
  motionKey,
  locale = "en",
}: {
  active?: WebPage;
  /** aria-label of the section */
  label: string;
  eyebrow?: ReactNode;
  title?: ReactNode;
  lead?: ReactNode;
  children?: ReactNode;
  custom?: ReactNode;
  /** Remount the animations when the same route renders another page. */
  motionKey?: string;
  locale?: Locale;
}) {
  return (
    <WebShell active={active} background="sand" css={css} motion={<ArticleMotion key={motionKey} />} locale={locale}>
      <section key={motionKey} id="article" className="tx-page" data-ar="section" aria-label={label} style={{ position: "relative", background: "#f3f2ed", paddingBottom: "calc(120px * var(--s, 1))" }}>
        <div className="ar-wrap">
          {custom ?? (
            <div className="ar-body">
              {eyebrow && <p className="ar-meta" data-ar="rv">{eyebrow}</p>}
              {title && <h1 data-ar="rv">{title}</h1>}
              {lead && <div className="ar-lead" data-ar="rv">{lead}</div>}
              {children && <div className="ar-text" data-ar="rv">{children}</div>}
            </div>
          )}
        </div>
      </section>
    </WebShell>
  );
}
