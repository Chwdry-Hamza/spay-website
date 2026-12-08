import { NextResponse } from 'next/server';
import { logMissingUrl } from '@/lib/log-404';

/**
 * Records a missing URL in the CMS 404 log. Called by the 404 page from the
 * browser (components/web/notfound/Log404) once it is actually on screen.
 *
 * Not logged from app/not-found.tsx on the server: Next renders that
 * component on EVERY page request (it is the fallback a page would switch
 * to), so logging there filled the CMS log with valid pages — every
 * translated page and blog post, on every visit.
 */
export async function POST(req: Request) {
  let path: unknown;
  try {
    ({ path } = await req.json());
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  // A site path only: no full URLs, no protocol-relative "//host", no junk.
  if (typeof path !== 'string' || !path.startsWith('/') || path.startsWith('//') || path.length > 512) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  await logMissingUrl(path);
  return NextResponse.json({ ok: true });
}
