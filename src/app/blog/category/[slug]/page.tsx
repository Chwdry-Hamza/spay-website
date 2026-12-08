import type { Metadata } from 'next';
import { buildCategoryMetadata, parsePage } from '@/lib/blog-meta';
import { BlogCategoryPage } from '@/components/web/blog/BlogPages';

/** The English category listing. Each locale has the same wrapper. */
export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  return buildCategoryMetadata(slug, 'en', parsePage(page));
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  return <BlogCategoryPage slug={slug} page={parsePage(page)} />;
}
