import type { Metadata } from 'next';
import { buildBlogIndexMetadata, parsePage } from '@/lib/blog-meta';
import { BlogIndexPage } from '@/components/web/blog/BlogPages';

/**
 * The English blog index. The translated indexes (ar/blog, …) render the same
 * component with their locale.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const { page } = await searchParams;
  return buildBlogIndexMetadata('en', parsePage(page));
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const { page } = await searchParams;
  return <BlogIndexPage page={parsePage(page)} />;
}
