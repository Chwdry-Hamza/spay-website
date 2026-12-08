import type { Metadata } from "next";
import CodeInjection from "@/components/cms/CodeInjection";
import ContactPage from "@/components/web/contact/ContactPage";
import { localeMetadata } from "@/components/web/i18n/meta";
import { getRouteSeoPage } from "@/lib/cms";

const LOCALE = "pt" as const;

/** The contact page in Portuguese: the new design, its words from components/web/i18n/pt. */
export function generateMetadata(): Promise<Metadata> {
  return localeMetadata(LOCALE, "contact");
}

export default async function Page() {
  // The English CMS page: only its code injection is used here.
  const page = await getRouteSeoPage("/contact", "Contact", "Content");
  return (
    <>
      <CodeInjection code={page?.codeInjection} slots={["body"]} />
      <ContactPage locale={LOCALE} />
      <CodeInjection code={page?.codeInjection} slots={["footer"]} />
    </>
  );
}
