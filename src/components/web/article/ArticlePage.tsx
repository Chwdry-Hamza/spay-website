import Link from "next/link";
import { notFound } from "next/navigation";
import { preload } from "react-dom";
import WebShell from "../WebShell";
import { ArticleMotion } from "../motion/PageMotion";
import generated from "./styles";
import extra from "../blog/extra";
import Article, { type ArticleHero } from "./Article";
import TiptapRenderer from "@/components/cms/TiptapRenderer";
import FaqAccordion from "@/components/cms/FaqAccordion";
import CodeInjection from "@/components/cms/CodeInjection";
import PerformanceScripts from "@/components/cms/PerformanceScripts";
import { FlowRail } from "@/components/cms/PostBlocks";
import { getRelatedPosts } from "@/components/cms/RelatedPosts";
import {
  categoryDisplayName,
  categorySlugOf,
  getPostBySlug,
  getPosts,
  getSeoSetting,
  structuredDataOf,
  type CmsPost,
} from "@/lib/cms";
import {
  buildArticle,
  buildBreadcrumbList,
  buildFaqFromItems,
  buildFromSchemaField,
  type Crumb,
} from "@/lib/structured-data";
import { serializeJsonLd } from "@/lib/sanitize";
import { collectHeadings, estimateReadTime } from "@/lib/toc";
import { collectBodyFaq, mergeFaq, normalizeFaqItems } from "@/lib/post-faq";
import { findHeaderFlow } from "@/lib/post-flow";
import { findHeroImage } from "@/lib/post-hero";
import type { Locale } from "@/i18n/locales";
import { getDict, lhref } from "../i18n";

const css = generated + extra;
const MORE = 3;

function JsonLd({ data }: { data: unknown }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data as Record<string, unknown>) }} />;
}

/**
 * "More articles": same-category posts first (as the old "Keep reading" did),
 * topped up with the newest posts so the design's row of three stays full.
 */
async function morePosts(post: CmsPost, locale: Locale): Promise<CmsPost[]> {
  const related = await getRelatedPosts(categorySlugOf(post), post.slug, locale, MORE);
  if (related.length >= MORE) return related;
  const latest = await getPosts({ limit: MORE * 2, locale: locale === "en" ? undefined : locale });
  const seen = new Set([post.slug, ...related.map((p) => p.slug)]);
  return [...related, ...latest.items.filter((p) => !seen.has(p.slug))].slice(0, MORE);
}

/**
 * A blog post in the new design (SPay Article.dc.html).
 *
 * Everything the old page published for search engines is kept: Article,
 * BreadcrumbList, the post's own schema nodes, one merged FAQPage and any
 * custom JSON-LD; plus the post's code injection and performance settings.
 * The design has no table of contents, reading-progress bar, byline or
 * in-article call to action, so those are not rendered.
 */
export default async function ArticlePage({ slug, locale = "en" }: { slug: string; locale?: Locale }) {
  const t = getDict(locale).blog;
  const post = await getPostBySlug(slug, locale === "en" ? undefined : locale);
  if (!post) notFound();

  const [site, more] = await Promise.all([getSeoSetting(), morePosts(post, locale)]);
  const url = lhref(locale, `/blog/${post.slug}/`).slice(0, -1);
  const catName = categoryDisplayName(post);
  const catSlug = categorySlugOf(post);

  // The design's meta line needs a read time; estimate one when the CMS has none.
  const shown: CmsPost = { ...post, readTime: post.readTime || estimateReadTime(post.content) };

  // Featured image first; otherwise a body image marked "full width at the
  // top" is lifted into the hero (and the renderer skips it in place).
  const bodyHero = post.cover ? null : findHeroImage(post.content);
  const hero: ArticleHero | null = post.cover
    ? { src: post.cover, alt: post.coverMedia?.alt || post.title }
    : bodyHero
      ? { src: bodyHero.src, alt: bodyHero.alt || post.title }
      : null;
  // The hero is a CSS background, which the browser finds late; it is the
  // page's largest paint, so ask for it up front.
  if (hero) preload(hero.src, { as: "image", fetchPriority: "high" });

  const headings = collectHeadings(post.content);
  // The reading guide lists the top-level sections (h2) and, when the post has
  // one, the FAQ that FaqAccordion renders below the body under id "faq".
  const toc = headings.filter((h) => h.level === 2 && h.text);
  const headerFlow = findHeaderFlow(post.content);

  const crumbs: Crumb[] = [
    { name: t.crumbs.home, url: lhref(locale, "/") },
    { name: t.crumbs.blog, url: lhref(locale, "/blog/").slice(0, -1) },
  ];
  if (catName && catSlug) crumbs.push({ name: catName, url: lhref(locale, `/blog/category/${catSlug}/`).slice(0, -1) });
  crumbs.push({ name: post.title, url });

  const article = buildArticle(post, { url, orgName: site?.organizationName || site?.siteName });
  const { nodes: schemaNodes, customRaw } = buildFromSchemaField(structuredDataOf(post));
  // FAQs from the `schema.faq` field (rendered below the body) and inline
  // `faq` blocks become a single FAQPage; any FAQPage from the schema field is
  // dropped so the page never emits two.
  const sectionFaq = normalizeFaqItems(structuredDataOf(post)?.faq);
  const faqNode = buildFaqFromItems(mergeFaq(sectionFaq, collectBodyFaq(post.content)));
  const otherNodes = schemaNodes.filter((n) => n["@type"] !== "FAQPage");
  const breadcrumbs = buildBreadcrumbList(crumbs);

  const body = (
    <>
      {headerFlow && (
        <div className="spay-post">
          <FlowRail items={headerFlow} />
        </div>
      )}
      <TiptapRenderer content={post.content} headingIds={headings.map((h) => h.id)} liftHeroImage={!!bodyHero} />
      <FaqAccordion items={sectionFaq} headingId="faq" />
      {post.tags && post.tags.length > 0 && (
        <nav className="ar-tags" aria-label={t.article.tagsAria}>
          {post.tags.map((tag) => (
            <Link key={tag} className="bl-chip" href={lhref(locale, `/blog/tag/${encodeURIComponent(tag)}/`)}>
              #{tag}
            </Link>
          ))}
        </nav>
      )}
    </>
  );

  return (
    <>
      <CodeInjection code={post.codeInjection} slots={["body"]} />
      <JsonLd data={article} />
      {breadcrumbs && <JsonLd data={breadcrumbs} />}
      {otherNodes.map((node, i) => (
        <JsonLd key={i} data={node} />
      ))}
      {faqNode && <JsonLd data={faqNode} />}
      {customRaw && <JsonLd data={customRaw} />}
      <WebShell active="blog" background="sand" css={css} motion={<ArticleMotion key={post.slug} />} locale={locale}>
        <Article key={post.slug} post={shown} hero={hero} body={body} more={more} toc={sectionFaq.length ? [...toc, { id: "faq", text: t.article.faq, level: 2 }] : toc} t={t} locale={locale} />
      </WebShell>
      <PerformanceScripts perf={post.performance} />
      <CodeInjection code={post.codeInjection} slots={["footer"]} />
    </>
  );
}
