import type { Metadata } from 'next';
import Link from 'next/link';
import PerformanceScripts from '@/components/cms/PerformanceScripts';
import TextPage from '@/components/web/text/TextPage';
import { search, getCrawlSetting, type SearchHit } from '@/lib/cms';

// Search results are user-specific — always render fresh.
export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  const crawl = await getCrawlSetting();
  // Respect the "Noindex search pages" crawl toggle (defaults to noindex),
  // mirroring how the tag page reads `noindexTags`. `follow` stays on so links
  // are still crawled; the title bypasses the site template to read "Search".
  const noindex = crawl?.noindexSearch !== false;
  return {
    title: { absolute: 'Search' },
    robots: { index: !noindex, follow: true },
  };
}

function hitHref(hit: SearchHit): string {
  // Page slugs are stored with a leading slash; post slugs are bare.
  return hit.kind === 'post' ? `/blog/${hit.slug}/` : hit.slug;
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string | string[] }>;
}) {
  const { q: rawQ } = await searchParams;
  const q = (Array.isArray(rawQ) ? rawQ[0] : rawQ || '').trim();

  let results: SearchHit[] = [];
  let total = 0;
  if (q) {
    try {
      const data = await search(q, 30);
      results = data.items;
      total = data.total;
    } catch {
      results = [];
      total = 0;
    }
  }

  const summary = q
    ? total > 0
      ? `${total} result${total === 1 ? '' : 's'} for “${q}”`
      : `No results for “${q}”. Try a shorter word, or browse the blog.`
    : 'Find articles and pages across SPay.';

  return (
    <>
      <TextPage
        label="Search"
        title="Search"
        motionKey={q}
        lead={
          <>
            <p style={{ margin: 0 }}>{summary}</p>
            <form className="bl-search" action="/search/" method="get" role="search">
              <input type="search" name="q" defaultValue={q} placeholder="Search articles and pages" aria-label="Search articles and pages" autoComplete="off" />
              <button type="submit" aria-label="Search">
                <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" strokeWidth="2.2"></circle><path d="m20 20-3.5-3.5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"></path></svg>
              </button>
            </form>
          </>
        }
      >
        {results.length > 0 ? (
          <ul className="tx-hits">
            {results.map((hit) => (
              <li key={`${hit.kind}-${hit._id}`}>
                <Link href={hitHref(hit)}>
                  <p className="ar-meta">{hit.kind === 'post' ? hit.categoryName || 'Blog' : 'Page'}</p>
                  <h2>{hit.title}</h2>
                  {hit.excerpt && <p>{hit.excerpt}</p>}
                </Link>
              </li>
            ))}
          </ul>
        ) : q ? (
          <div className="tx-actions">
            <Link className="tx-btn" href="/blog/">Browse the blog</Link>
          </div>
        ) : null}
      </TextPage>
      <PerformanceScripts perf={undefined} />
    </>
  );
}
