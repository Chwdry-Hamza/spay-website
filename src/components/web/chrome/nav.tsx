import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import type { Locale } from "@/i18n/locales";
import { lhref, type WebDict } from "../i18n";

/** The five pages in the site nav. Anything else (blog posts, legal, search…)
 *  renders the shell with no item active. */
export type WebPage = "home" | "about" | "card" | "blog" | "contact";

export const APP_STORE_URL = "https://apps.apple.com/us/app/spay/id6762744741";
export const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.spay.wallet&hl=en";

/** Icons the pill nav shows only in its desktop sidebar form (`.nav-ic`). */
const ICONS: Record<Exclude<WebPage, "home">, ReactNode> = {
  about: (
    <>
      <circle cx="9" cy="7.8" r="3.6"></circle>
      <path d="M2.4 19.1c0-3.5 2.9-5.9 6.6-5.9s6.6 2.4 6.6 5.9c0 .8-.6 1.4-1.3 1.4H3.7c-.7 0-1.3-.6-1.3-1.4z"></path>
      <circle cx="17.2" cy="8.8" r="2.9"></circle>
      <path d="M16.9 13.5c3 .1 4.9 2.1 4.9 4.8 0 .7-.5 1.2-1.1 1.2h-3.5c0-2.3-.1-4.2-.3-6z"></path>
    </>
  ),
  card: (
    <>
      <path d="M2 7.6A2.6 2.6 0 0 1 4.6 5h14.8A2.6 2.6 0 0 1 22 7.6V9H2z"></path>
      <path fillRule="evenodd" d="M2 11h20v5.4a2.6 2.6 0 0 1-2.6 2.6H4.6A2.6 2.6 0 0 1 2 16.4zm3.6 3.3a.85.85 0 0 0 0 1.7h4.2a.85.85 0 0 0 0-1.7z"></path>
    </>
  ),
  blog: (
    <>
      <path d="M12 2.4a6.9 6.9 0 0 0-4.1 12.4c.6.5 1 1.1 1 1.9v.5h6.2v-.5c0-.8.4-1.4 1-1.9A6.9 6.9 0 0 0 12 2.4z"></path>
      <path d="M9.1 18.7h5.8v.8a2.9 2.9 0 0 1-5.8 0z"></path>
    </>
  ),
  contact: (
    <path d="M12 3C6.8 3 2.6 6.6 2.6 11.1c0 2.4 1.2 4.6 3.2 6.1-.2 1.3-.8 2.5-1.7 3.4-.3.3-.1.9.4.9 2 0 3.8-.7 5.2-1.7.7.2 1.5.3 2.3.3 5.2 0 9.4-3.6 9.4-8.1S17.2 3 12 3z"></path>
  ),
};

export type NavItem = { page: WebPage; label: string; href: string; icon?: ReactNode };

/** The nav items in `locale`: labels from the dictionary, localised hrefs. */
export function navItems(t: WebDict["chrome"]["nav"], locale: Locale): NavItem[] {
  return [
    { page: "home", label: t.home, href: lhref(locale, "/") },
    { page: "about", label: t.about, href: lhref(locale, "/about/"), icon: ICONS.about },
    { page: "card", label: t.card, href: lhref(locale, "/card/"), icon: ICONS.card },
    { page: "blog", label: t.blog, href: lhref(locale, "/blog/"), icon: ICONS.blog },
    { page: "contact", label: t.contact, href: lhref(locale, "/contact/"), icon: ICONS.contact },
  ];
}

/**
 * A nav link that, on its own page, becomes the design's `href="#top"` anchor
 * (jump back to the top) instead of a navigation.
 */
export function HereLink({ here, href, ...rest }: { here: boolean; href: string } & Omit<ComponentProps<"a">, "href">) {
  return here ? <a href="#top" {...rest} /> : <Link href={href} {...rest} />;
}
