import type { Locale } from "@/i18n/locales";
import WebShell from "../WebShell";
import { getDict } from "../i18n";
import { HomeMotion } from "../motion/PageMotion";
import generated from "./styles";
import extra from "./extra";
import Hero from "./Hero";
import OneApp from "./OneApp";
import AppCard from "./AppCard";
import VirtualCards from "./VirtualCards";
import Pillars from "./Pillars";
import InsideApp from "./InsideApp";
import Plans from "./Plans";
import { buildWebHomeJsonLd } from "./homeJsonLd";
import { serializeJsonLd } from "@/lib/sanitize";

const css = generated + extra;

/** Home page — ported from `spay-website/source/SPay Homepage.dc.html`. */
export default function HomePage({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).home;
  return (
    <WebShell active="home" background="white" css={css} motion={<HomeMotion />} locale={locale}>
      {locale === "en" && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(buildWebHomeJsonLd()) }} />
      )}
      <Hero t={t.hero} />
      <OneApp t={t.oneApp} />
      <AppCard t={t.appCard} locale={locale} />
      <VirtualCards t={t.virtualCards} />
      <Pillars t={t.pillars} locale={locale} />
      <InsideApp t={t.insideApp} />
      <Plans t={t.plans} />
    </WebShell>
  );
}
