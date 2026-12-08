import type { Locale } from "@/i18n/locales";
import { getDict } from "../i18n";
import WebShell from "../WebShell";
import { CardMotion } from "../motion/PageMotion";
import css from "./styles";
import CardHero from "./CardHero";
import Wallet from "./Wallet";
import VcPlatinum from "./VcPlatinum";
import VcSignature from "./VcSignature";
import VcInfinite from "./VcInfinite";
import Physical from "./Physical";

/** Card page — ported from `spay-website/source/SPay Card.dc.html`. */
export default function CardPage({ locale = "en" }: { locale?: Locale }) {
  const t = getDict(locale).card;
  return (
    <WebShell active="card" background="sand" css={css} motion={<CardMotion />} locale={locale}>
      <CardHero t={t.hero} />
      <Wallet t={t.wallet} />
      <VcPlatinum t={t.platinum} fee={t.oneTimeFee} />
      <VcSignature t={t.signature} fee={t.oneTimeFee} />
      <VcInfinite t={t.infinite} fee={t.oneTimeFee} />
      <Physical t={t.physical} fee={t.oneTimeFee} />
    </WebShell>
  );
}
