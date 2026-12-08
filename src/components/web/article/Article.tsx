import Link from "next/link";
import type { ReactNode } from "react";
import type { CmsPost } from "@/lib/cms";
import { categoryOf, photoStyle, postHref, readLabel } from "../blog/post";
import ArticleToc from "./ArticleToc";
import type { TocHeading } from "@/lib/toc";
import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";

export type ArticleHero = { src: string; alt: string };

/**
 * The article template from `SPay Article.dc.html` (#article), filled from the
 * CMS. `body` is the rendered post content (TiptapRenderer + FAQ + tags); it
 * sits in the design's `.ar-text` column, whose h2/p rules restyle it.
 */
export default function Article({
  post,
  hero,
  body,
  more,
  toc = [],
  t,
  locale = "en",
}: {
  post: CmsPost;
  hero: ArticleHero | null;
  body: ReactNode;
  more: CmsPost[];
  /** The sections for the reading guide beside the text (ArticleToc). */
  toc?: TocHeading[];
  t: WebDict["blog"];
  locale?: Locale;
}) {
  const meta = [categoryOf(post), readLabel(post, t.list.readTime)].filter(Boolean).join(" \u00a0·\u00a0 ");
  return (
    <section id="article" data-ar="section" aria-label={t.article.sectionAria} style={{ position: "relative", background: "#f3f2ed", paddingBottom: "calc(120px * var(--s, 1))" }}>
      <article className="ar-wrap">
        <Link className="ar-back" href={lhref(locale, "/blog/")}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>{t.article.allArticles}</Link>
        {hero && (
          <div className="ar-hero" data-ar="hero">
            <div data-ar="img" role="img" aria-label={hero.alt} style={photoStyle(hero.src)}></div>
          </div>
        )}
        <div className="ar-body">
          {meta && <p className="ar-meta" data-ar="rv">{meta}</p>}
          <h1 data-ar="rv">{post.title}</h1>
          {post.excerpt && <p className="ar-lead" data-ar="rv">{post.excerpt}</p>}
          <div className="ar-main">
            <ArticleToc headings={toc} readTime={post.readTime} t={t.toc} />
            <div className="ar-text" data-ar="rv">{body}</div>
          </div>
        </div>
        {more.length > 0 && (
          <div className="ar-more">
            <h2>{t.article.moreArticles}</h2>
            <div className="ar-grid">
              {more.map((p) => (
                <Link key={p._id ?? p.slug} className="ar-card" href={postHref(p, locale)}>
                  <div className="ar-ph">
                    <div style={photoStyle(p.cover)}></div>
                  </div>
                  <h3>{p.title}</h3>
                </Link>
              ))}
            </div>
          </div>
        )}
      </article>
    </section>
  );
}
