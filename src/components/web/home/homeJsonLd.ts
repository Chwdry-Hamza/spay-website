import { SITE_URL } from "@/lib/cms";

/**
 * Structured data for the English homepage (the v4 design).
 *
 * The same app and card nodes the previous homepage emitted
 * (lib/site/homeJsonLd.ts, still used by the translated homepages), built
 * from what this page shows: the three plans in Plans.tsx. Organization and
 * WebSite come site-wide from layout.tsx.
 *
 * No FAQPage: this design has no FAQ on the page, and Google only accepts FAQ
 * markup for questions the visitor can see.
 *
 * Keep the tiers in step with Plans.tsx when its prices change.
 */
const TIERS = [
  { name: "Platinum", price: "9.99" },
  { name: "Signature", price: "19.99" },
  { name: "Infinite", price: "49.99" },
];

export function buildWebHomeJsonLd() {
  const org = `${SITE_URL}/#organization`;
  const url = `${SITE_URL}/`;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MobileApplication",
        "@id": `${SITE_URL}/#app`,
        name: "SPay",
        operatingSystem: "iOS, Android",
        applicationCategory: "FinanceApplication",
        url,
        inLanguage: "en",
        publisher: { "@id": org },
        featureList:
          "Multi-currency crypto wallet, virtual USD Visa card, Apple Pay and Google Pay, top up, hold and spend crypto",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      },
      {
        "@type": "Product",
        "@id": `${SITE_URL}/#card`,
        inLanguage: "en",
        name: "SPay USD Visa Card",
        description:
          "A virtual USD Visa card funded from your SPay crypto balance, available in three tiers.",
        brand: { "@id": org },
        offers: TIERS.map((t) => ({
          "@type": "Offer",
          name: t.name,
          price: t.price,
          priceCurrency: "USD",
          description: "One-time fee",
          url: `${SITE_URL}/#plans`,
        })),
      },
    ],
  };
}
