import type { Metadata } from "next";
import PerformanceScripts from "@/components/cms/PerformanceScripts";
import CodeInjection from "@/components/cms/CodeInjection";
import ContactPage from "@/components/web/contact/ContactPage";
import { getRouteSeoPage, getSeoSetting } from "@/lib/cms";
import { buildMetadataFromCMS } from "@/lib/cms-meta";
import { localeAlternates, localeOpenGraph } from "@/lib/site/localeMeta";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSeoSetting();
  const page = await getRouteSeoPage("/contact", "Contact", "Content");
  const meta = buildMetadataFromCMS({
    seo: page?.seo,
    title: page?.title || "Contact",
    description: page?.excerpt,
    path: "/contact",
    site,
  });
  // hreflang has to be reciprocal: the Turkish page points here, so this page
  // must point back, or Google discards the pair entirely.
  meta.alternates = { ...meta.alternates, languages: localeAlternates("/contact/") };
  // …and say, in Open Graph's own spelling, which language this page is
  // and which others exist. See localeOpenGraph.
  meta.openGraph = { ...meta.openGraph, ...localeOpenGraph("en", "/contact/") };
  return meta;
}

export default async function Page() {
  const page = await getRouteSeoPage("/contact", "Contact", "Content");
  return (
    <>
      <CodeInjection code={page?.codeInjection} slots={["body"]} />
      <ContactPage />
      <PerformanceScripts perf={undefined} />
      <CodeInjection code={page?.codeInjection} slots={["footer"]} />
    </>
  );
}
