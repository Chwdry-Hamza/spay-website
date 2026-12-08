import type { Metadata } from "next";
import CodeInjection from "@/components/cms/CodeInjection";
import AboutPage from "@/components/web/about/AboutPage";
import { localeMetadata } from "@/components/web/i18n/meta";
import { getRouteSeoPage } from "@/lib/cms";

const LOCALE = "pt" as const;

/** The about page in Portuguese: the new design, its words from components/web/i18n/pt. */
export function generateMetadata(): Promise<Metadata> {
  return localeMetadata(LOCALE, "about");
}

export default async function Page() {
  // The English CMS page: only its code injection is used here.
  const page = await getRouteSeoPage("/about", "About", "Content");
  return (
    <>
      <CodeInjection code={page?.codeInjection} slots={["body"]} />
      <AboutPage locale={LOCALE} />
      <CodeInjection code={page?.codeInjection} slots={["footer"]} />
    </>
  );
}
