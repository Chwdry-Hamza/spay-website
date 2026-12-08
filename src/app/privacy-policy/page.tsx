import type { Metadata } from "next";
import PerformanceScripts from "@/components/cms/PerformanceScripts";
import CodeInjection from "@/components/cms/CodeInjection";
import TextPage from "@/components/web/text/TextPage";
import LegalBody from "@/components/web/text/LegalBody";
import { getRouteSeoPage, getSeoSetting } from "@/lib/cms";
import { buildMetadataFromCMS } from "@/lib/cms-meta";
import { PRIVACY_DEFAULTS, resolveLegalContent } from "@/lib/legalContent";

export async function generateMetadata(): Promise<Metadata> {
  const site = await getSeoSetting();
  const page = await getRouteSeoPage("/privacy-policy", "Privacy Policy", "Legal");
  return buildMetadataFromCMS({
    seo: page?.seo,
    title: page?.title || "Privacy Policy",
    description: page?.excerpt,
    path: "/privacy-policy",
    site,
  });
}

export default async function PrivacyPolicyPage() {
  const page = await getRouteSeoPage("/privacy-policy", "Privacy Policy", "Legal");
  const content = resolveLegalContent(PRIVACY_DEFAULTS, page?.sections);

  return (
    <>
      <CodeInjection code={page?.codeInjection} slots={["body"]} />
      <TextPage label="Privacy Policy" custom={<LegalBody initialContent={content} defaults={PRIVACY_DEFAULTS} />} />
      <PerformanceScripts perf={undefined} />
      <CodeInjection code={page?.codeInjection} slots={["footer"]} />
    </>
  );
}
