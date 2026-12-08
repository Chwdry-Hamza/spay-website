import { NextResponse } from "next/server";
import { categoryDisplayName, getPosts, search } from "@/lib/cms";
import { isTargetLocaleCode } from "@/i18n/locales";

/**
 * Article search for the blog's search popup (components/web/blog/BlogSearch).
 *
 * The browser cannot call the CMS API itself (no CORS for the site's origin,
 * and the API is plain http), so the popup asks this route, which asks the CMS
 * from the server. Articles only, the fields the popup shows, never cached.
 *
 * `?locale=` (not English): the CMS searches the English text, and the hits
 * are then shown with the title, excerpt and category of their translation.
 */
export const dynamic = "force-dynamic";

const MAX = 8;

export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const q = (params.get("q") || "").trim().slice(0, 100);
  const locale = params.get("locale") || "";
  const headers = { "Cache-Control": "no-store" };
  if (q.length < 2) return NextResponse.json({ items: [] }, { headers });
  try {
    const data = await search(q, 30);
    let items = data.items
      .filter((h) => h.kind === "post")
      .slice(0, MAX)
      .map(({ title, slug, excerpt, categoryName }) => ({ title, slug, excerpt, categoryName: categoryName || "" }));

    if (items.length && isTargetLocaleCode(locale)) {
      const translated = await getPosts({ locale, limit: 50 }).catch(() => null);
      const bySlug = new Map((translated?.items ?? []).map((p) => [p.slug, p]));
      items = items.map((h) => {
        const p = bySlug.get(h.slug);
        if (!p) return h;
        return { ...h, title: p.title || h.title, excerpt: p.excerpt || h.excerpt, categoryName: categoryDisplayName(p) || h.categoryName };
      });
    }
    return NextResponse.json({ items }, { headers });
  } catch {
    return NextResponse.json({ items: [], error: true }, { status: 502, headers });
  }
}
