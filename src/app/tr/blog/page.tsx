import type { Metadata } from "next";
import { BlogIndexPage } from "@/components/web/blog/BlogPages";
import { buildBlogIndexMetadata, parsePage } from "@/lib/blog-meta";

const LOCALE = "tr" as const;

type Props = { searchParams: Promise<{ page?: string | string[] }> };

/** The blog index in Turkish. Posts come from the CMS in Turkish where translated. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { page } = await searchParams;
  return buildBlogIndexMetadata(LOCALE, parsePage(page));
}

export default async function Page({ searchParams }: Props) {
  const { page } = await searchParams;
  return <BlogIndexPage page={parsePage(page)} locale={LOCALE} />;
}
