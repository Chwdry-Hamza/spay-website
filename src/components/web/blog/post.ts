import type { CSSProperties } from "react";
import { categoryDisplayName, type CmsPost } from "@/lib/cms";
import type { Locale } from "@/i18n/locales";
import { lhref } from "../i18n";
import { fmt } from "../i18n/fmt";

/**
 * Small helpers shared by the blog list and the article, so a post card reads
 * the same wherever it appears.
 */

export const postHref = (post: Pick<CmsPost, "slug">, locale: Locale = "en") => lhref(locale, `/blog/${post.slug}/`);

/**
 * The design paints photos as a `background-image` on a div (the parallax and
 * hover-zoom move that div). The CMS URL is quoted with JSON.stringify so a
 * quote or bracket in it cannot end the CSS `url()` early.
 */
export function photoStyle(src: string | undefined | null): CSSProperties | undefined {
  return src ? { backgroundImage: `url(${JSON.stringify(src)})` } : undefined;
}

/** "6 min read" (`template` has `{n}`), from the CMS figure. Omitted when the CMS has none. */
export function readLabel(post: Pick<CmsPost, "readTime">, template = "{n} min read"): string {
  return post.readTime ? fmt(template, { n: post.readTime }) : "";
}

export const categoryOf = (post: CmsPost) => categoryDisplayName(post);
