import type { Locale } from "@/i18n/locales";
import { getDict } from "../i18n";
import WebShell from "../WebShell";
import { AboutMotion } from "../motion/PageMotion";
import css from "./styles";
import AboutHero from "./AboutHero";
import Story from "./Story";
import Values from "./Values";
import Life from "./Life";
import World from "./World";

/** About page — ported from `spay-website/source/SPay About.dc.html`. */
export default function AboutPage({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).about;
  return (
    <WebShell active="about" background="sand" css={css} motion={<AboutMotion />} locale={locale}>
      <AboutHero t={t.hero} />
      <Story t={t.story} locale={locale} />
      <Values t={t.values} />
      <Life t={t.life} />
      <World t={t.world} />
    </WebShell>
  );
}
