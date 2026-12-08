import type { Metadata } from "next";
import CodeInjection from "@/components/cms/CodeInjection";
import HomePage from "@/components/web/home/HomePage";
import { localeMetadata } from "@/components/web/i18n/meta";
import { getRouteSeoPage } from "@/lib/cms";

const LOCALE = "pt" as const;

/** The home page in Portuguese: the new design, its words from components/web/i18n/pt. */
export function generateMetadata(): Promise<Metadata> {
  return localeMetadata(LOCALE, "home");
}

export default async function Page() {
  // The English CMS page: only its code injection is used here.
  const page = await getRouteSeoPage("/", "SPay - Your financial companion", "Landing");
  return (
    <>
      <CodeInjection code={page?.codeInjection} slots={["body"]} />
      <HomePage locale={LOCALE} />
      <CodeInjection code={page?.codeInjection} slots={["footer"]} />
    </>
  );
}
