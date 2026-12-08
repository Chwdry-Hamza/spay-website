import type { Metadata } from 'next';
import { getCategoryBySlug, getCrawlSetting, getPostBySlug, getSeoSetting } from '@/lib/cms';
import { buildListingMetadata, buildMetadataFromCMS } from '@/lib/cms-meta';
import { abs } from '@/lib/structured-data';
import { LOCALES, localeDef, type Locale } from '@/i18n/locales';
import { getDict } from '@/components/web/i18n';

/**
 * Metadata for the blog routes, in every language.
 *
 * Post and category text comes from the CMS (machine-translated there); the
 * listing titles come from the site's own dictionary (components/web/i18n).
 */

const prefixOf = (locale: Locale) => localeDef(locale).prefix;

/** `?page=` as a positive integer; anything else is page 1. */
export function parsePage(v: string | string[] | undefined): number {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return Number.isFinite(n) && n > 1 ? Math.floor(n) : 1;
}

/** hreflang for a listing that exists in every language (page 1 only). */
function everyLanguage(path: string): Record<string, string> {
  const languages: Record<string, string> = {};
  for (const l of LOCALES) languages[l.code] = abs(`${l.prefix}${path}`);
  languages['x-default'] = abs(path);
  return languages;
}

/** The blog index. */
export async function buildBlogIndexMetadata(locale: Locale, page: number): Promise<Metadata> {
  const site = await getSeoSetting();
  const t = getDict(locale).meta.blog;
  // `exactTitle`: the CMS title template is a literal, so without it every
  // listing would get the same <title>.
  const base = buildListingMetadata({
    basePath: `${prefixOf(locale)}/blog`,
    page,
    title: t.title,
    description: t.description,
    site,
    exactTitle: true,
  });
  if (page > 1) return base;
  return { ...base, alternates: { ...base.alternates, languages: everyLanguage('/blog/') } };
}

/**
 * A post. hreflang lists only the languages the post is really published in.
 * When this language is a fallback (no translation yet, so the English article
 * renders here), the canonical points at the English URL.
 */
export async function buildPostMetadata(slug: string, locale: Locale): Promise<Metadata> {
  const post = await getPostBySlug(slug, locale === 'en' ? undefined : locale);
  if (!post) return { title: 'Not found', robots: { index: false, follow: true } };

  const site = await getSeoSetting();
  const path = `${prefixOf(locale)}/blog/${post.slug}`;
  const base = buildMetadataFromCMS({
    seo: post.seo,
    title: post.title,
    description: post.excerpt,
    path,
    site,
    fallbackImage: post.cover,
    fallbackImageAlt: post.coverMedia?.alt,
  });

  const published = new Set<Locale>(['en', ...((post.alternates ?? []) as Locale[])]);
  const languages: Record<string, string> = {};
  for (const code of published) languages[code] = abs(`${prefixOf(code)}/blog/${post.slug}/`);
  languages['x-default'] = abs(`/blog/${post.slug}/`);

  const servedAsFallback = locale !== 'en' && post.translated === false;
  return {
    ...base,
    alternates: {
      ...base.alternates,
      canonical: abs(servedAsFallback ? `/blog/${post.slug}/` : `${path}/`),
      languages,
    },
  };
}

/** A category listing. */
export async function buildCategoryMetadata(slug: string, locale: Locale, page: number): Promise<Metadata> {
  const data = await getCategoryBySlug(slug, { page: 1, limit: 1, locale: locale === 'en' ? undefined : locale });
  if (!data) return { title: 'Not found', robots: { index: false, follow: true } };
  const site = await getSeoSetting();
  const cat = data.category;
  const base = buildListingMetadata({
    basePath: `${prefixOf(locale)}/blog/category/${slug}`,
    page,
    title: cat.seo?.title || cat.name,
    exactTitle: Boolean(cat.seo?.title?.trim()),
    description: cat.seo?.description || cat.description,
    site,
  });
  if (page > 1) return base;
  return { ...base, alternates: { ...base.alternates, languages: everyLanguage(`/blog/category/${slug}/`) } };
}

/**
 * A tag listing. Tags stay English in every language (a tag is a URL key);
 * the title around it is translated. No hreflang: tag pages are noindex by
 * default.
 */
export async function buildTagMetadata(tag: string, locale: Locale, page: number): Promise<Metadata> {
  const [site, crawl] = await Promise.all([getSeoSetting(), getCrawlSetting()]);
  const title = getDict(locale).meta.tag.title.replace('{tag}', decodeURIComponent(tag));
  return buildListingMetadata({
    basePath: `${prefixOf(locale)}/blog/tag/${tag}`,
    page,
    title,
    exactTitle: true,
    description: title,
    site,
    noindex: crawl?.noindexTags !== false,
  });
}
