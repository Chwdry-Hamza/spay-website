import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/web/blog/BlogPages";
import { buildBlogIndexMetadata, parsePage } from "@/lib/blog-meta";

const LOCALE = "de" as const;

type Props = { searchParams: Promise<{ page?: string | string[] }> };

/** The blog index in German. Posts come from the CMS in German where translated. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page } = await searchParams;
  return buildBlogIndexMetadata(LOCALE, parsePage(page));
}

export default async function Page({ searchParams }: Props) {
  const { page } = await searchParams;
  return <BlogIndexPage page={parsePage(page)} locale={LOCALE} />;
}
