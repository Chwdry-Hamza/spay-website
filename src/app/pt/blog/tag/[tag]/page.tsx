import type { Metadata } from "next";
import { BlogTagPage } from "@/components/web/blog/BlogPages";
import { buildTagMetadata, parsePage } from "@/lib/blog-meta";

const LOCALE = "pt" as const;

type Props = {
  params: Promise<{ tag: string }>;
  searchParams: Promise<{ page?: string | string[] }>;
};

/** A tag listing in Portuguese. The tag itself stays English (it is a URL key). */
export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const [{ tag }, { page }] = await Promise.all([params, searchParams]);
  return buildTagMetadata(tag, LOCALE, parsePage(page));
}

export default async function Page({ params, searchParams }: Props) {
  const [{ tag }, { page }] = await Promise.all([params, searchParams]);
  return <BlogTagPage tag={tag} page={parsePage(page)} locale={LOCALE} />;
}
