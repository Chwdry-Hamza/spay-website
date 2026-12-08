import { createHash } from "node:crypto";
import type { Metadata } from "next";
import { getHomePage, getPageBySlug, getSeoSetting, type CmsPage } from "@/lib/cms";
import { buildLocaleMetadata } from "@/lib/site/localeMeta";
import type { Locale } from "@/i18n/locales";
import { getDict } from ".";

type DesignPage = "home" | "about" | "card" | "contact";

const PATHS: Record<DesignPage, string> = { home: "/", about: "/about/", card: "/card/", contact: "/contact/" };
const CMS_SLUGS: Record<DesignPage, string> = { home: "/", about: "/about", card: "/card", contact: "/contact" };

/**
 * Metadata for a design page in another language.
 *
 * The SEO the editor writes in English in the CMS (title, description, share
 * text) is translated there into every language (`pageMeta` in the backend's
 * translation service), and used here. Any field the editor left empty, or
 * whose translation is not ready yet — a new English sentence is translated a
 * few seconds after the save — falls back to this page's hand-written
 * dictionary title/description, never to English.
 */
export async function localeMetadata(locale: Locale, page: DesignPage): Promise<Metadata> {
  const slug = CMS_SLUGS[page];
  const [site, cms] = await Promise.all([
    getSeoSetting(),
    slug === "/" ? getHomePage(locale) : getPageBySlug(slug, locale),
  ]);
  const { title, description } = getDict(locale).meta[page];
  return buildLocaleMetadata({ locale, path: PATHS[page], title, description, page: translatedSeo(cms), site });
}

/** The backend's segment key for an English string (services/translation/segments.ts). */
const segmentHash = (text: string) => createHash("sha256").update(text, "utf8").digest("hex").slice(0, 16);

/**
 * The CMS page with its English SEO text swapped for this language's
 * translation. A field with no translation becomes empty (so the dictionary
 * fills it) instead of staying English. Non-text SEO — share images, noindex —
 * is kept as the English page has it.
 */
function translatedSeo(page: CmsPage | null): CmsPage | null {
  if (!page) return null;
  const map = page.translation ?? {};
  const tr = (english?: string) => (english?.trim() ? map[segmentHash(english)] || undefined : undefined);
  const seo = page.seo ?? {};
  return {
    ...page,
    // The excerpt is English-only (the CMS does not translate it for pages).
    excerpt: undefined,
    seo: {
      ...seo,
      title: tr(seo.title),
      description: tr(seo.description),
      og: { ...seo.og, title: tr(seo.og?.title), description: tr(seo.og?.description) },
      twitter: { ...seo.twitter, title: tr(seo.twitter?.title), description: tr(seo.twitter?.description) },
    },
  };
}
