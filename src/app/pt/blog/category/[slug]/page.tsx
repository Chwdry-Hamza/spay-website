import type { Metadata } from "next";
import { BlogCategoryPage } from "@/components/web/blog/BlogPages";
import { buildCategoryMetadata, parsePage } from "@/lib/blog-meta";

const LOCALE = "pt" as const;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

/** A category listing in Portuguese. */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  return buildCategoryMetadata(slug, LOCALE, parsePage(page));
}

export default async function Page({ params, searchParams }: Props) {
  const [{ slug }, { page }] = await Promise.all([params, searchParams]);
  return <BlogCategoryPage slug={slug} page={parsePage(page)} locale={LOCALE} />;
}
