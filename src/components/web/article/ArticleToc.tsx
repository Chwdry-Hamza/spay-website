import type { TocHeading } from "@/lib/toc";
import type { WebDict } from "../i18n";
import { fmt } from "../i18n/fmt";

/**
 * The article's reading guide, beside the text on wide screens: the post's
 * sections with a line down their left that fills as you read, the section
 * you are in highlighted, and the minutes left. Below that width only a thin
 * bar along the top of the screen shows how far you are. Both are driven by
 * initToc (motion/pages.ts); without JavaScript the list is a plain table of
 * contents whose links jump to the headings.
 */
export default function ArticleToc({ headings, readTime, t }: { headings: TocHeading[]; readTime?: number; t: WebDict["blog"]["toc"] }) {
  if (headings.length < 2) return null;
  return (
    <>
      <div className="ar-progress" data-toc="bar" aria-hidden="true"><span></span></div>
      <aside className="ar-toc" aria-label={t.aria}>
        <nav className="ar-toc-in" data-toc="nav">
          <p className="ar-toc-label">
            <span>{t.label}</span>
            {readTime ? <span className="ar-toc-left" data-toc="left" data-min={readTime} data-t-read={t.readTime} data-t-left={t.minLeft} data-t-done={t.finished}>{fmt(t.readTime, { n: readTime })}</span> : null}
          </p>
          <div className="ar-toc-track">
            <span className="ar-toc-fill" data-toc="fill" aria-hidden="true"></span>
            <ol>
              {headings.map((h) => (
                <li key={h.id}>
                  <a href={`#${h.id}`} data-toc="link" data-id={h.id}>{h.text}</a>
                </li>
              ))}
            </ol>
          </div>
        </nav>
      </aside>
    </>
  );
}
