import type { CSSProperties, ReactNode } from "react";
import Header from "./chrome/Header";
import PillNav from "./chrome/PillNav";
import CtaBand from "./chrome/CtaBand";
import Footer from "./chrome/Footer";
import GetAppModal from "./chrome/GetAppModal";
import SmoothScroll from "./motion/SmoothScroll";
import type { WebPage } from "./chrome/nav";
import type { Locale } from "@/i18n/locales";
import { getDict, isRtl } from "./i18n";
import { localeDef } from "@/i18n/locales";

/** The artboards' root element: Home is white, every other page is sand. */
const ROOT: Record<"white" | "sand", CSSProperties> = {
  white: { background: "#ffffff", color: "#4a5560", fontFamily: "var(--font-sans, Inter, sans-serif)", fontWeight: "400" },
  sand: { background: "#f3f2ed", color: "#4a5560", fontFamily: "var(--font-sans, Inter, sans-serif)", fontWeight: "400" },
};

/**
 * The layout every page of the new design renders: header, pill nav, page
 * body, "Ready to shop with crypto?" band, footer and the "Get the app"
 * dialog, in the artboards' DOM order.
 *
 * `.spay-web` scopes app/web*.css. `css` is the page's own stylesheet (the
 * artboard's <style> block); it is rendered inline so it is removed with the
 * page on client-side navigation instead of piling up.
 * `motion` is the page's client component that runs its animations.
 * Every page scrolls smoothly with Lenis (motion/lenis.ts, SmoothScroll).
 */
export default function WebShell({
  active,
  background = "sand",
  css,
  motion,
  children,
  locale = "en",
}: {
  active?: WebPage;
  background?: keyof typeof ROOT;
  css?: string;
  motion: ReactNode;
  children: ReactNode;
  locale?: Locale;
}) {
  const t = getDict(locale).chrome;
  // Arabic and Urdu keep the design's left-to-right layout (its animations
  // and positions are built for it); only the text runs right to left
  // ([data-rtl] in app/web.css). `dir` and `lang` sit here, not only on
  // <html>, because a client-side navigation keeps the root layout's.
  return (
    <div className="spay-web" dir="ltr" lang={localeDef(locale).htmlLang} data-rtl={isRtl(locale) ? "" : undefined}>
      {css ? <style dangerouslySetInnerHTML={{ __html: css }} /> : null}
      <div style={ROOT[background]}>
        <Header active={active} t={t.header} nav={t.nav} locale={locale} language={t.footer.language} />
        <PillNav active={active} t={t.nav} locale={locale} />
        {children}
        <CtaBand t={t.ctaBand} stores={t.stores} />
        <Footer t={t.footer} stores={t.stores} locale={locale} />
      </div>
      <GetAppModal t={t.getApp} />
      <SmoothScroll />
      {motion}
    </div>
  );
}
