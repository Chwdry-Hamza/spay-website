import { hasLocalisedRoute, localeDef, localeHref, type Locale } from "@/i18n/locales";
import en from "./en";
import tr from "./tr";
import de from "./de";
import es from "./es";
import pt from "./pt";
import pl from "./pl";
import fr from "./fr";
import ar from "./ar";
import ur from "./ur";

/**
 * The words of the new design, in every language the site publishes.
 *
 * English (`./en`) is the source: every string a page of the new design shows
 * lives there, grouped by page and section, and the components read it from
 * the dictionary instead of having it written into their markup. Each other
 * language is a hand-written copy of the same shape (`./tr`, `./ar`, …), so a
 * missing or extra key is a type error, not a blank on the page.
 *
 * These page translations are maintained here, in the code. The CMS does not
 * translate the design pages; it still machine-translates blog posts and
 * categories, which live in the CMS.
 */

/** The dictionary's shape with every literal widened to `string`. */
type Widen<T> = T extends string
  ? string
  : T extends readonly (infer U)[]
    ? Widen<U>[]
    : { [K in keyof T]: Widen<T[K]> };

export type WebDict = Widen<typeof en>;

/** Each language's file is `const xx: WebDict = { … }`, so its shape is checked against English. */
const DICTS: Record<Locale, WebDict> = { en, tr, de, es, pl, pt, fr, ar, ur };

/** The dictionary for a language, English when it has none. */
export function getDict(locale: Locale): WebDict {
  return DICTS[locale] ?? en;
}

/** Right-to-left (Arabic, Urdu). */
export const isRtl = (locale: Locale) => localeDef(locale).dir === "rtl";

/**
 * A site link in `locale`: `/card/` becomes `/ur/card/` when the page exists in
 * Urdu. Pages that are English-only (the legal pages), external links and
 * anchors are returned as they are.
 */
export function lhref(locale: Locale, href: string): string {
  if (locale === "en" || !href.startsWith("/") || href.startsWith("//")) return href;
  const m = href.match(/^([^?#]*)([?#].*)?$/);
  let path = m?.[1] || "/";
  const tail = m?.[2] ?? "";
  if (!path.endsWith("/")) path = `${path}/`;
  return hasLocalisedRoute(locale, path) ? localeHref(locale, path) + tail : href;
}
