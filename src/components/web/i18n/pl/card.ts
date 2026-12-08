import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "Karty SPay",
    line1: "Karty, którymi wydasz",
    line2: "swoje",
    line2Em: "krypto.",
    overTitleA: "Zbliż, zapłać,",
    overTitleB: "gotowe.",
    overBody: "Płać kartą SPay w sklepach, online albo przez Apple Pay i Google Pay.",
  },
  wallet: {
    ariaLabel: "Płać przez Apple Pay i Google Wallet",
    titleA: "Płać zbliżeniowo",
    titleB: "swoim",
    titleEm: "telefonem.",
    body: "Dodaj dowolną wirtualną kartę SPay do Apple Pay lub Google Wallet i płać w sklepach jednym dotknięciem. Bez plastiku.",
    captions: [
      "Przyłóż telefon do dowolnego terminala zbliżeniowego.",
      "Płatność gotowa w kilka sekund, prosto z aplikacji portfela.",
    ],
  },
  oneTimeFee: "opłata jednorazowa",
  platinum: {
    ariaLabel: "Wirtualna karta SPay Visa Platinum",
    title: "Platinum",
    body: "Wirtualna karta na co dzień, wydawana w kilka minut i gotowa do płacenia w dolarach amerykańskich.",
    perks: [
      "Gotowa do Apple Pay i Google Pay",
      "Ochrona zakupów do {amount}",
      "Przedłużona gwarancja do {amount}",
    ],
    imgAlt: "Wirtualna karta SPay Visa Platinum",
  },
  signature: {
    ariaLabel: "Wirtualna karta SPay Visa Signature",
    title: "Signature",
    body: "Korzyści w podróży i na co dzień, a do tego wszystko, co daje Platinum.",
    perks: [
      "Usługa Visa Concierge",
      "Dostęp do saloników lotniskowych z Visa Airport Companion",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "Wirtualna karta SPay Visa Signature",
  },
  infinite: {
    ariaLabel: "Wirtualna karta SPay Visa Infinite",
    title: "Infinite",
    body: "Najwyższe limity ochrony i priorytetowa obsługa w SPay.",
    perks: [
      "Ubezpieczenie NNW w podróży do {amount}",
      "Ochrona przy opóźnieniu i utracie bagażu",
      "Priorytetowy concierge 24/7",
    ],
    imgAlt: "Wirtualna karta SPay Visa Infinite",
  },
  physical: {
    ariaLabel: "Fizyczna karta SPay",
    imgAlt: "Fizyczna karta Visa SPay",
    title: "Karta fizyczna",
    body: "To samo saldo SPay w plastiku. Płać zbliżeniowo w sklepach, wypłacaj z bankomatów i miej kartę przy sobie, gdy telefon się rozładuje.",
    perks: [
      "Płatności zbliżeniowe w sklepach i wypłaty z bankomatów",
      "Akceptowana na całym świecie, wszędzie tam, gdzie Visa",
      "Dostawa pod Twój adres, aktywacja po odbiorze",
    ],
  },
};

export default card;
