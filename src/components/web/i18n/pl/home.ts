import type { WebDict } from "..";

const home: WebDict["home"] = {
  hero: {
    sectionLabel: "SPay — wydawaj krypto jak gotówkę",
    bgLabel: "Uśmiechnięty młody mężczyzna rozmawia przez telefon pod błękitnym niebem",
    title: "Wydawaj krypto jak gotówkę.",
    outroTitle: "Doładuj. Zbliż. Gotowe.",
    outroLead: "Dodaj krypto, płać w dolarach i miej wszystkie płatności w jednym miejscu.",
    coffee: "Kawa",
    groceries: "Zakupy",
    balanceLabel: "Saldo w USD",
    wallet: "Portfel",
    secure: "Bezpiecznie",
  },
  oneApp: {
    sectionLabel: "Wszystkie pieniądze w jednej aplikacji",
    photoAlts: [
      "Telefon przyłożony do terminala płatniczego",
      "Klientka wybiera koszulę z wieszaka",
      "Kobieta niesie torby z zakupami",
      "Kobieta tańczy z torbami z zakupami przy kolorowym muralu",
      "Dziecko zagląda przez witrynę sklepu",
    ],
    titleA: "Wszystkie pieniądze",
    titleB: "w jednej aplikacji.",
    lead: "Wydawaj, wysyłaj i oszczędzaj. Wszędzie.",
  },
  appCard: {
    sectionLabel: "Twoja karta w aplikacji SPay",
    titleA: "Opłacaj swoje",
    titleB: "subskrypcje.",
    phoneLabel: "Aplikacja SPay z ekranem Moja karta: blokada, ustawienia i ostatnia aktywność",
    lead: "Zablokuj ją jednym dotknięciem, śledź płatności na bieżąco i płać przez Google Wallet.",
    appCta: "Pobierz aplikację",
    cardLabel: "Karta SPay",
    cardTitle: "Karta, która potrafi wszystko",
    cardAlt: "Fizyczna karta Visa SPay w kolorze morskim",
    cardBody: "Płać w sklepach i online wszędzie, gdzie akceptowana jest Visa. Doładuj ją w USDT lub USDC, dodaj do Google Wallet i płać zbliżeniowo.",
    cardCta: "Zamów kartę",
  },
  virtualCards: {
    sectionLabel: "Karty wirtualne",
    title: "Karty wirtualne na każde zakupy",
  },
  pillars: {
    sectionLabel: "Doładowuj, przechowuj i wydawaj z SPay",
    panels: [
      {
        name: "Doładuj",
        imageLabel: "Morska wstęga niosąca kryptomonety",
        label: "DOŁADUJ",
        title: "Zasil kartę kryptowalutą w kilka minut.",
        points: [
          "Wpłacaj USDT w sieci Tron lub Ethereum",
          "Automatyczna wymiana na USDC",
          "Własny adres do wpłat",
          "Gotowe do wydania w ok. 2 minuty",
        ],
      },
      {
        name: "Przechowuj",
        imageLabel: "Szklana tarcza na ciemnym tle",
        label: "PRZECHOWUJ",
        title: "Twoje pieniądze bezpieczne i pod pełną kontrolą.",
        points: [
          "Uwierzytelnianie dwuskładnikowe",
          "Blokada karty w każdej chwili",
          "Wyciągi jednym dotknięciem",
          "Wypłata do własnego portfela",
        ],
      },
      {
        name: "Wydawaj",
        imageLabel: "Karta Visa SPay unosząca się nad morską sceną",
        label: "WYDAWAJ",
        title: "Zamień krypto w pieniądze na co dzień.",
        points: [
          "Wirtualne i fizyczne karty Visa",
          "Apple Pay i Google Pay",
          "Zakupy online i w sklepach",
          "Doładowanie w USDT lub USDC",
        ],
      },
    ],
  },
  insideApp: {
    sectionLabel: "Ekrany aplikacji SPay",
    title: "Zajrzyj do aplikacji",
    screenAltPrefix: "Aplikacja SPay:",
    screens: [
      { title: "Pieniądze w zasięgu wzroku", body: "Sprawdzaj saldo, wpłacaj środki i przechodź do nagród z jednego prostego ekranu głównego." },
      { title: "Przelewy do każdego w SPay", body: "Płać znajomym od ręki, podając ich SPay UID lub e-mail. Bez numerów kont." },
      { title: "Bądź na bieżąco", body: "Dostawaj powiadomienie o każdym logowaniu, płatności i zmianie na koncie w chwili, gdy do nich dochodzi." },
      { title: "Dwuetapowe zabezpieczenia", body: "Chroń konto aplikacją uwierzytelniającą, SMS-em lub połączeniem telefonicznym." },
      { title: "Wypłata w kilka sekund", body: "Przenieś USDC z karty SPay do zewnętrznego portfela w sieci Base." },
      { title: "Zapraszaj znajomych, zbieraj punkty", body: "Udostępnij swój kod i zdobywaj SPay Points, gdy znajomi przejdą weryfikację i dokonają wpłaty." },
      { title: "Pomoc, kiedy jej potrzebujesz", body: "Zapytaj Asystenta SPay o kartę, KYC lub wpłaty albo porozmawiaj z konsultantem o każdej porze." },
      { title: "Saldo w Twojej walucie", body: "Wyświetlaj saldo w AED, USD lub walucie, która jest Ci najbliższa." },
      { title: "Wyciągi jednym dotknięciem", body: "Śledź wpływy i wydatki, a potem pobierz wyciąg w PDF lub wyślij go e-mailem." },
      { title: "Mówi Twoim językiem", body: "Korzystaj z SPay po angielsku, arabsku, w urdu, po turecku, niemiecku i w wielu innych językach." },
    ],
  },
  plans: {
    sectionLabel: "Plany kart SPay",
    titleA: "Wybierz kartę",
    titleB: "dla siebie",
    feeLabel: "opłata jednorazowa",
    popular: "Najpopularniejsza",
    cards: [
      {
        name: "Platinum",
        features: [
          "Wirtualna karta Visa • Apple Pay i Google Pay",
          "Ochrona zakupów do $10,000",
          "Przedłużona gwarancja do $10,000",
          "Ochrona ceny do $2,000",
          "Ubezpieczenie wynajmu auta (na całym świecie)",
          "Ekskluzywne wsparcie 24/7 i portal Visa Benefits",
        ],
      },
      {
        name: "Signature",
        features: [
          "Wszystko, co w Platinum",
          "Usługa Visa Concierge",
          "Visa Luxury Hotel Collection",
          "Dostęp do saloników lotniskowych (Visa Airport Companion)",
          "Wyższe limity wydatków",
        ],
      },
      {
        name: "Infinite",
        features: [
          "Wszystko, co w Signature",
          "Ubezpieczenie NNW w podróży do $1,500,000",
          "Ochrona przy opóźnieniu i utracie bagażu",
          "Priorytetowy concierge 24/7",
          "Najwyższe limity ochrony (zakupy $20k • gwarancja $25k)",
          "Ekskluzywne przywileje Infinite",
        ],
      },
    ],
  },
};

export default home;
