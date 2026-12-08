import { notFound } from "next/navigation";
import WebShell from "../WebShell";
import { BlogMotion } from "../motion/PageMotion";
import generated from "./styles";
import extra from "./extra";
import BlogList, { type BlogChip } from "./BlogList";
import {
  getCategories,
  getCategoryBySlug,
  getPosts,
  getSitemapCategories,
  type CmsPost,
} from "@/lib/cms";
import { buildBreadcrumbList, type Crumb } from "@/lib/structured-data";
import { serializeJsonLd } from "@/lib/sanitize";
import type { Locale } from "@/i18n/locales";
import { getDict, lhref, type WebDict } from "../i18n";
import { fmt } from "../i18n/fmt";

/**
 * The blog listings in the new design: the index, a category and a tag. All
 * three share the design's hero and list (SPay Blogs.dc.html); only the
 * heading, the active chip and the posts differ.
 */

const css = generated + extra;

/** Cards per page in the grid (three columns × two rows). */
const GRID = 6;
/** The first page of /blog shows the newest post as the featured card, then a full grid. */
const FIRST = GRID + 1;

/** `?page=` as a positive integer; anything else is page 1. */
export function parsePage(v: string | string[] | undefined): number {
  const n = Number(Array.isArray(v) ? v[0] : v);
  return Number.isFinite(n) && n > 1 ? Math.floor(n) : 1;
}

/** The CMS's locale parameter: none for English, so English requests are unchanged. */
const cmsLocale = (locale: Locale) => (locale === "en" ? undefined : locale);

/** "All" plus every category that has at least one published post. */
async function categoryChips(activeSlug: string | null, locale: Locale, allLabel: string): Promise<BlogChip[]> {
  const [cats, nonEmpty] = await Promise.all([getCategories(), getSitemapCategories()]);
  const live = new Set(nonEmpty.map((c) => c.slug));
  return [
    { label: allLabel, href: lhref(locale, "/blog/"), on: activeSlug === "" },
    ...cats
      .filter((c) => live.has(c.slug))
      .map((c) => ({ label: c.name, href: lhref(locale, `/blog/category/${c.slug}/`), on: c.slug === activeSlug })),
  ];
}

function Breadcrumbs({ crumbs }: { crumbs: Crumb[] }) {
  // The design shows no visible trail; the structured data is kept.
  const data = buildBreadcrumbList(crumbs);
  return data ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} /> : null;
}

/*
 * The design's pinned hero (formerly BlogHero.tsx: "Stories, guides and know-how." and the
 * "Learn something new today." photo) was removed at the user's request
 * (Dec 2026): a listing opens straight on its posts, and the list's heading
 * is the page's <h1>.
 */
function Listing({
  crumbs,
  motionKey,
  locale,
  ...list
}: Omit<Parameters<typeof BlogList>[0], "t" | "search" | "locale"> & {
  crumbs: Crumb[];
  motionKey: string;
  locale: Locale;
}) {
  const t = getDict(locale).blog;
  return (
    <WebShell active="blog" background="white" css={css} motion={<BlogMotion key={motionKey} />} locale={locale}>
      <Breadcrumbs crumbs={crumbs} />
      {/* Keyed with the motion so the cards of a new page start hidden and
          animate in, rather than inheriting the previous page's state. */}
      <BlogList key={motionKey} {...list} t={t.list} search={t.search} locale={locale} />
    </WebShell>
  );
}

/** Home › Blog, in `locale` (URLs without the trailing slash, as the trail has always used). */
function baseCrumbs(t: WebDict["blog"]["crumbs"], locale: Locale): Crumb[] {
  return [
    { name: t.home, url: lhref(locale, "/") },
    { name: t.blog, url: lhref(locale, "/blog/").slice(0, -1) },
  ];
}

/**
 * /blog. The API pages by a fixed size and has no offset, so the pages after
 * the first (featured + 6) are cut from two API pages of 6: page n starts at
 * post 6n − 5, which is the second post of API page n.
 */
export async function BlogIndexPage({ page, locale = "en" }: { page: number; locale?: Locale }) {
  const t = getDict(locale).blog;
  let featured: CmsPost | undefined;
  let posts: CmsPost[];
  let total: number;

  if (page === 1) {
    const data = await getPosts({ page: 1, limit: FIRST, locale: cmsLocale(locale) });
    [featured, ...posts] = data.items;
    total = data.total;
  } else {
    const [a, b] = await Promise.all([
      getPosts({ page, limit: GRID, locale: cmsLocale(locale) }),
      getPosts({ page: page + 1, limit: GRID, locale: cmsLocale(locale) }),
    ]);
    posts = [...a.items, ...b.items].slice(1, 1 + GRID);
    total = a.total;
  }

  const totalPages = total <= FIRST ? 1 : 1 + Math.ceil((total - FIRST) / GRID);
  if (page > totalPages) notFound();

  return (
    <Listing
      motionKey={`index-${page}`}
      locale={locale}
      crumbs={baseCrumbs(t.crumbs, locale)}
      featured={featured}
      posts={posts}
      heading={t.list.latestHeading}
      chips={await categoryChips("", locale, t.list.all)}
      page={page}
      totalPages={totalPages}
      basePath={lhref(locale, "/blog/")}
    />
  );
}

/** /blog/category/[slug] */
export async function BlogCategoryPage({ slug, page, locale = "en" }: { slug: string; page: number; locale?: Locale }) {
  const t = getDict(locale).blog;
  const [data, chips] = await Promise.all([
    // The CMS default is 6 a page; a category's own pageSize wins.
    getCategoryBySlug(slug, { page, locale: cmsLocale(locale) }),
    categoryChips(slug, locale, t.list.all),
  ]);
  if (!data) notFound();
  if (page > 1 && page > data.totalPages) notFound();
  const { category } = data;
  const basePath = lhref(locale, `/blog/category/${slug}/`);

  return (
    <Listing
      motionKey={`cat-${slug}-${page}`}
      locale={locale}
      crumbs={[...baseCrumbs(t.crumbs, locale), { name: category.name, url: basePath.slice(0, -1) }]}
      posts={data.items}
      heading={category.name}
      intro={category.description || ""}
      chips={chips}
      page={data.page}
      totalPages={data.totalPages}
      basePath={basePath}
    />
  );
}

/** /blog/tag/[tag] */
export async function BlogTagPage({ tag, page, locale = "en" }: { tag: string; page: number; locale?: Locale }) {
  const t = getDict(locale).blog;
  const label = decodeURIComponent(tag);
  const [data, chips] = await Promise.all([
    getPosts({ tag, page, limit: GRID, locale: cmsLocale(locale) }),
    categoryChips(null, locale, t.list.all),
  ]);
  if (page > 1 && page > data.totalPages) notFound();
  const basePath = lhref(locale, `/blog/tag/${tag}/`);

  return (
    <Listing
      motionKey={`tag-${tag}-${page}`}
      locale={locale}
      crumbs={[...baseCrumbs(t.crumbs, locale), { name: `#${label}`, url: basePath.slice(0, -1) }]}
      posts={data.items}
      heading={fmt(t.list.taggedHeading, { tag: label })}
      intro={fmt(data.total === 1 ? t.list.articleCountOne : t.list.articleCountMany, { n: data.total })}
      chips={chips}
      page={data.page}
      totalPages={data.totalPages}
      basePath={basePath}
    />
  );
}
