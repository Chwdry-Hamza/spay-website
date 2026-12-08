import type { Metadata } from "next";
import CodeInjection from "@/components/cms/CodeInjection";
import CardPage from "@/components/web/card/CardPage";
import { localeMetadata } from "@/components/web/i18n/meta";
import { getRouteSeoPage } from "@/lib/cms";

const LOCALE = "es" as const;

/** The card page in Spanish: the new design, its words from components/web/i18n/es. */
export function generateMetadata(): Promise<Metadata> {
  return localeMetadata(LOCALE, "card");
}

export default async function Page() {
  // The English CMS page: only its code injection is used here.
  const page = await getRouteSeoPage("/card", "Card", "Content");
  return (
    <>
      <CodeInjection code={page?.codeInjection} slots={["body"]} />
      <CardPage locale={LOCALE} />
      <CodeInjection code={page?.codeInjection} slots={["footer"]} />
    </>
  );
}
