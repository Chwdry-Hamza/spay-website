import type { Locale } from "@/i18n/locales";
import { getDict } from "../i18n";
import WebShell from "../WebShell";
import { ContactMotion } from "../motion/PageMotion";
import css from "./styles";
import ContactHero from "./ContactHero";
import ContactDirect from "./ContactDirect";
import ContactApp from "./ContactApp";

/** Contact page — ported from `spay-website/source/SPay Contact.dc.html`. */
export default function ContactPage({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).contact;
  return (
    <WebShell active="contact" background="sand" css={css} motion={<ContactMotion />} locale={locale}>
      <ContactHero t={t.hero} />
      <ContactDirect t={t.direct} />
      <ContactApp t={t.app} />
    </WebShell>
  );
}
