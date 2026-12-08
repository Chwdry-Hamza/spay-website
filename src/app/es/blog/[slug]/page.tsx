import type { Metadata } from "next";
import ArticlePage from "@/components/web/article/ArticlePage";
import { buildPostMetadata } from "@/lib/blog-meta";

const LOCALE = "es" as const;

type Props = { params: Promise<{ slug: string }> };

/**
 * A post in Spanish. The slug stays English in every language; the CMS serves the
 * Spanish translation, or the English text while none is ready.
 */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return buildPostMetadata(slug, LOCALE);
}

export default async function Page({ params }: Props) {
  const { slug } = await params;
  return <ArticlePage slug={slug} locale={LOCALE} />;
}
