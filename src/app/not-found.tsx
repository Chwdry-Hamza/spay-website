import { headers } from 'next/headers';
import PerformanceScripts from '@/components/cms/PerformanceScripts';
import NotFoundPage from '@/components/web/notfound/NotFoundPage';
import { getDict } from '@/components/web/i18n';
import { splitLocale } from '@/i18n/locales';

/** The tab title in the visitor's language (the URL's /ur/, /de/… prefix). */
export async function generateMetadata() {
  const path = (await headers()).get('x-spay-original-path') || '/';
  return {
    title: getDict(splitLocale(path.split('?')[0]).locale).notFound.title,
    robots: { index: false, follow: true },
  };
}

export default async function NotFound() {
  // Middleware forwards the requested path, so the page can be in its
  // language. Next renders this component on every request (as the fallback
  // a page would switch to), so it must not log anything itself: the 404 log
  // is written from the browser once the page is really shown (Log404).
  const originalPath = (await headers()).get('x-spay-original-path') || '';

  return (
    <>
      <NotFoundPage locale={splitLocale(originalPath.split('?')[0] || '/').locale} />
      <PerformanceScripts perf={undefined} />
    </>
  );
}
