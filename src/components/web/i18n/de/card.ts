import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "SPay Karten",
    line1: "Karten, die Ihr",
    line2: "Krypto",
    line2Em: "ausgeben.",
    overTitleA: "Tippen, zahlen,",
    overTitleB: "fertig.",
    overBody: "Nutzen Sie Ihre SPay Karte im Geschäft, online oder mit Apple Pay und Google Pay.",
  },
  wallet: {
    ariaLabel: "Mit Apple Pay und Google Wallet bezahlen",
    titleA: "Bezahlen Sie",
    titleB: "mit Ihrem",
    titleEm: "Smartphone.",
    body: "Fügen Sie jede virtuelle SPay Karte zu Apple Pay oder Google Wallet hinzu und bezahlen Sie im Geschäft mit einem Tippen. Ganz ohne Plastik.",
    captions: [
      "Halten Sie Ihr Smartphone an ein beliebiges kontaktloses Terminal.",
      "Zahlung in Sekunden erledigt, direkt aus Ihrer Wallet-App.",
    ],
  },
  oneTimeFee: "einmalige Gebühr",
  platinum: {
    ariaLabel: "Virtuelle SPay Visa Platinum Karte",
    title: "Platinum",
    body: "Die virtuelle Karte für jeden Tag – in Minuten ausgestellt und bereit zum Bezahlen in US-Dollar.",
    perks: [
      "Bereit für Apple Pay und Google Pay",
      "Einkaufsschutz bis {amount}",
      "Garantieverlängerung bis {amount}",
    ],
    imgAlt: "Virtuelle SPay Visa Platinum Karte",
  },
  signature: {
    ariaLabel: "Virtuelle SPay Visa Signature Karte",
    title: "Signature",
    body: "Reise- und Lifestyle-Vorteile zusätzlich zu allem, was Platinum bietet.",
    perks: [
      "Visa Concierge Service",
      "Zugang zu Flughafen-Lounges mit Visa Airport Companion",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "Virtuelle SPay Visa Signature Karte",
  },
  infinite: {
    ariaLabel: "Virtuelle SPay Visa Infinite Karte",
    title: "Infinite",
    body: "Die höchsten Schutzlimits und der bevorzugte Service von SPay.",
    perks: [
      "Reiseunfallversicherung bis {amount}",
      "Schutz bei Gepäckverspätung und Gepäckverlust",
      "Bevorzugter 24/7-Concierge",
    ],
    imgAlt: "Virtuelle SPay Visa Infinite Karte",
  },
  physical: {
    ariaLabel: "Physische SPay Karte",
    imgAlt: "Physische SPay Visa-Karte",
    title: "Physische Karte",
    body: "Dasselbe SPay Guthaben, jetzt aus Plastik. Kontaktlos im Geschäft bezahlen, am Geldautomaten abheben und eine Karte dabeihaben, wenn der Akku leer ist.",
    perks: [
      "Kontaktlos bezahlen und Bargeld am Automaten abheben",
      "Weltweit überall akzeptiert, wo Visa akzeptiert wird",
      "Lieferung an Ihre Adresse, Aktivierung bei Erhalt",
    ],
  },
};

export default card;
