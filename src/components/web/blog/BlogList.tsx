import Link from "next/link";
import type { CmsPost } from "@/lib/cms";
import type { Locale } from "@/i18n/locales";
import type { WebDict } from "../i18n";
import { categoryOf, photoStyle, postHref, readLabel } from "./post";
import BlogSearch from "./BlogSearch";

export type BlogChip = { label: string; href: string; on: boolean };

/**
 * The article list from `SPay Blogs.dc.html` (#blog-hero), filled from the CMS.
 *
 * Differences from the design, all because the design's list was a fixed set
 * of sample cards:
 *  - the category chips are links to the category pages instead of buttons
 *    that hide cards in place — with pagination, an in-page filter would only
 *    ever filter the six cards on screen;
 *  - a search box sits after the chips; it opens a search popup
 *    (BlogSearch), or goes to /search without JavaScript;
 *  - a pager in the chips' style follows the grid when there is more than one
 *    page.
 */
export default function BlogList({
  featured,
  posts,
  heading,
  intro,
  chips,
  page,
  totalPages,
  basePath,
  t,
  search,
  locale = "en",
}: {
  /** Shown above the grid — the newest post, on the first page of /blog only. */
  featured?: CmsPost;
  posts: CmsPost[];
  heading: string;
  /** A line under the heading (a category's description, a tag's count). */
  intro?: string;
  chips: BlogChip[];
  page: number;
  totalPages: number;
  /** Listing path without ?page, ending in a slash. */
  basePath: string;
  t: WebDict["blog"]["list"];
  search: WebDict["blog"]["search"];
  locale?: Locale;
}) {
  return (
    <section id="blog-hero" data-bl="section" aria-label={t.sectionAria} style={{ position: "relative", zIndex: "5", background: "#ffffff", padding: "calc(40px * var(--s, 1)) 0 calc(120px * var(--s, 1))" }}>
      <div className="bl-wrap">
        {featured && <Featured post={featured} t={t} locale={locale} />}
        <div className="bl-bar">
          <div>
            <h1 className="bl-latest">{heading}</h1>
            {intro && <p className="bl-intro">{intro}</p>}
          </div>
          <div className="bl-chips">
            <nav className="bl-cats" aria-label={t.categoriesAria}>
              {chips.map((c) => (
                <Link key={c.href} className={c.on ? "bl-chip on" : "bl-chip"} href={c.href} aria-current={c.on ? "page" : undefined}>
                  {c.label}
                </Link>
              ))}
            </nav>
            <BlogSearch t={search} locale={locale} />
          </div>
        </div>
        {posts.length > 0 ? (
          <div className="bl-grid" data-bl="grid">
            {posts.map((post) => (
              <PostCard key={post._id ?? post.slug} post={post} t={t} locale={locale} />
            ))}
          </div>
        ) : (
          !featured && <p className="bl-empty">{t.empty}</p>
        )}
        <Pager page={page} totalPages={totalPages} basePath={basePath} t={t} />
      </div>
    </section>
  );
}

function Meta({ post, prefix, t }: { post: CmsPost; prefix?: string; t: WebDict["blog"]["list"] }) {
  const cat = categoryOf(post);
  const tag = [prefix, cat].filter(Boolean).join(" · ");
  const read = readLabel(post, t.readTime);
  if (!tag && !read) return null;
  return (
    <div className="bl-meta">
      {tag && <span className="bl-tag">{tag}</span>}
      {read && <span>{read}</span>}
    </div>
  );
}

function Featured({ post, t, locale }: { post: CmsPost; t: WebDict["blog"]["list"]; locale: Locale }) {
  return (
    <Link className="bl-feat" data-bl="feat" href={postHref(post, locale)}>
      <div className="bl-feat-ph">
        <div data-bl="fimg" style={photoStyle(post.cover)}></div>
      </div>
      <div className="bl-feat-copy">
        <Meta post={post} prefix={t.featured} t={t} />
        <h2>{post.title}</h2>
        {post.excerpt && <p>{post.excerpt}</p>}
        <span className="bl-read">{t.readArticle}{" "}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"></path></svg></span>
      </div>
    </Link>
  );
}

export function PostCard({ post, t, locale = "en" }: { post: CmsPost; t: WebDict["blog"]["list"]; locale?: Locale }) {
  return (
    <Link className="bl-card" data-bl="card" href={postHref(post, locale)}>
      <div className="bl-ph">
        <div style={photoStyle(post.cover)}></div>
      </div>
      <Meta post={post} t={t} />
      <h3>{post.title}</h3>
      {post.excerpt && <p>{post.excerpt}</p>}
    </Link>
  );
}

/** Page links for ?page=N; page 1 is the clean path, matching the canonical. */
function Pager({ page, totalPages, basePath, t }: { page: number; totalPages: number; basePath: string; t: WebDict["blog"]["list"] }) {
  if (totalPages <= 1) return null;
  const href = (n: number) => (n <= 1 ? basePath : `${basePath}?page=${n}`);
  // Every page when there are few; otherwise first, last and two either side.
  const nums: (number | "gap")[] = [];
  for (let n = 1; n <= totalPages; n++) {
    if (totalPages <= 7 || n === 1 || n === totalPages || Math.abs(n - page) <= 2) nums.push(n);
    else if (nums[nums.length - 1] !== "gap") nums.push("gap");
  }
  return (
    <nav className="bl-pager" aria-label={t.paginationAria}>
      {page > 1 && <Link className="bl-chip" href={href(page - 1)} rel="prev">{t.newer}</Link>}
      {nums.map((n, i) =>
        n === "gap" ? (
          <span key={`g${i}`} className="bl-gap" aria-hidden="true">…</span>
        ) : (
          <Link key={n} className={n === page ? "bl-chip on" : "bl-chip"} href={href(n)} aria-current={n === page ? "page" : undefined}>
            {n}
          </Link>
        ),
      )}
      {page < totalPages && <Link className="bl-chip" href={href(page + 1)} rel="next">{t.older}</Link>}
    </nav>
  );
}
