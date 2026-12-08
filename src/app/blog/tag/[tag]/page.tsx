import type { Metadata } from 'next';
import { buildTagMetadata, parsePage } from '@/lib/blog-meta';
import { BlogTagPage } from '@/components/web/blog/BlogPages';

/** The English tag listing. Each locale has the same wrapper. */
export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}): Promise<Metadata> {
  const [{ tag }, { page }] = await Promise.all([params, searchParams]);
  return buildTagMetadata(tag, 'en', parsePage(page));
}

export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
}) {
  const [{ tag }, { page }] = await Promise.all([params, searchParams]);
  return <BlogTagPage tag={tag} page={parsePage(page)} />;
}
