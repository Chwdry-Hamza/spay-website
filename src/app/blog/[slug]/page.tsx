import type { Metadata } from 'next';
import { buildPostMetadata } from '@/lib/blog-meta';
import ArticlePage from '@/components/web/article/ArticlePage';

/**
 * The English post. Every translated locale renders the same component from a
 * wrapper under its own folder (src/app/ur/blog/[slug]/page.tsx and siblings),
 * because app/[slug]/ already owns the root dynamic segment, so `app/[lang]/`
 * is not available without moving every route on the site.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  return buildPostMetadata(slug, 'en');
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ArticlePage slug={slug} />;
}
