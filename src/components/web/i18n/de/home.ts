import type { WebDict } from "..";

const home: WebDict["home"] = {
  hero: {
    sectionLabel: "SPay – Krypto ausgeben wie Bargeld",
    bgLabel: "Lächelnder junger Mann beim Telefonieren unter strahlend blauem Himmel",
    title: "Krypto ausgeben wie Bargeld.",
    outroTitle: "Aufladen. Tippen. Fertig.",
    outroLead: "Krypto aufladen, in Dollar bezahlen und alle Zahlungen an einem Ort sehen.",
    coffee: "Kaffee",
    groceries: "Lebensmittel",
    balanceLabel: "USD-Guthaben",
    wallet: "Wallet",
    secure: "Sicher",
  },
  oneApp: {
    sectionLabel: "Ihr ganzes Geld in einer App",
    photoAlts: [
      "Smartphone wird an ein Kartenterminal gehalten",
      "Kunde wählt ein Hemd von der Kleiderstange",
      "Frau mit Einkaufstüten",
      "Frau tanzt mit Einkaufstüten vor einem bunten Wandbild",
      "Kind schaut in ein Schaufenster",
    ],
    titleA: "Ihr ganzes Geld",
    titleB: "in einer App.",
    lead: "Ausgeben, senden, sparen. Überall.",
  },
  appCard: {
    sectionLabel: "Ihre Karte in der SPay App",
    titleA: "Zahlen Sie Ihre",
    titleB: "Abos.",
    phoneLabel: "SPay App mit „Meine Karte“, Sperren, Einstellungen und letzten Umsätzen",
    lead: "Mit einem Tippen sperren, jede Zahlung sofort sehen und mit Google Wallet bezahlen.",
    appCta: "App holen",
    cardLabel: "Die SPay Karte",
    cardTitle: "Die Karte, die alles kann",
    cardAlt: "Physische SPay Visa-Karte in Petrol",
    cardBody: "Bezahlen Sie im Geschäft und online überall dort, wo Visa akzeptiert wird. Mit USDT oder USDC aufladen, zu Google Wallet hinzufügen und kontaktlos bezahlen.",
    cardCta: "Karte holen",
  },
  virtualCards: {
    sectionLabel: "Virtuelle Karten",
    title: "Virtuelle Karten für jeden Einkauf",
  },
  pillars: {
    sectionLabel: "Aufladen, verwahren und ausgeben mit SPay",
    panels: [
      {
        name: "Aufladen",
        imageLabel: "Petrolfarbenes Band mit Krypto-Münzen",
        label: "AUFLADEN",
        title: "Laden Sie Ihre Karte in Minuten mit Krypto auf.",
        points: [
          "USDT über Tron oder Ethereum einzahlen",
          "Automatische Umwandlung in USDC",
          "Ihre eigene Einzahlungsadresse",
          "Nach etwa 2 Minuten einsatzbereit",
        ],
      },
      {
        name: "Verwahren",
        imageLabel: "Gläserner Schild vor dunklem Hintergrund",
        label: "VERWAHREN",
        title: "Ihr Geld bleibt sicher und unter Ihrer Kontrolle.",
        points: [
          "Zwei-Faktor-Sicherheit",
          "Karte jederzeit sperren",
          "Kontoauszüge mit einem Tippen",
          "Auszahlung auf Ihr eigenes Wallet",
        ],
      },
      {
        name: "Ausgeben",
        imageLabel: "SPay Visa-Karte schwebt über einer petrolfarbenen Bühne",
        label: "AUSGEBEN",
        title: "Machen Sie Krypto zu Geld für jeden Tag.",
        points: [
          "Virtuelle & physische Visa-Karten",
          "Apple Pay & Google Pay",
          "Online und im Geschäft einkaufen",
          "Mit USDT oder USDC aufladen",
        ],
      },
    ],
  },
  insideApp: {
    sectionLabel: "Screens der SPay App",
    title: "Ein Blick in die App",
    screenAltPrefix: "SPay App:",
    screens: [
      { title: "Ihr Geld auf einen Blick", body: "Guthaben sehen, einzahlen und zu den Prämien wechseln – alles auf einem übersichtlichen Startbildschirm." },
      { title: "An jeden SPay Nutzer senden", body: "Bezahlen Sie Freunde sofort per SPay UID oder E-Mail. Keine Bankdaten nötig." },
      { title: "Immer auf dem Laufenden", body: "Erhalten Sie sofort eine Benachrichtigung bei jeder Anmeldung, Zahlung und Kontoänderung." },
      { title: "Zwei-Faktor-Sicherheit", body: "Schützen Sie Ihr Konto mit einer Authenticator-App, per SMS oder Anruf." },
      { title: "In Sekunden auszahlen", body: "Übertragen Sie USDC von Ihrer SPay Karte auf ein externes Wallet im Base-Netzwerk." },
      { title: "Freunde einladen, Punkte sammeln", body: "Teilen Sie Ihren Code und erhalten Sie SPay Points, wenn Freunde sich verifizieren und einzahlen." },
      { title: "Hilfe, wann immer Sie sie brauchen", body: "Fragen Sie den SPay Assistant zu Karte, KYC oder Einzahlungen – oder sprechen Sie jederzeit mit einem Menschen." },
      { title: "In Ihrer Währung", body: "Sehen Sie Ihr Guthaben in AED, USD oder der Währung, die Ihnen am vertrautesten ist." },
      { title: "Kontoauszüge mit einem Tippen", body: "Behalten Sie Ein- und Ausgänge im Blick und laden Sie Ihren Auszug als PDF herunter oder senden Sie ihn per E-Mail." },
      { title: "Spricht Ihre Sprache", body: "Nutzen Sie SPay auf Deutsch, Englisch, Arabisch, Urdu, Türkisch und mehr." },
    ],
  },
  plans: {
    sectionLabel: "SPay Kartentarife",
    titleA: "Wählen Sie die Karte,",
    titleB: "die zu Ihnen passt",
    feeLabel: "einmalige Gebühr",
    popular: "Am beliebtesten",
    cards: [
      {
        name: "Platinum",
        features: [
          "Virtuelle Visa-Karte • Apple & Google Pay",
          "Einkaufsschutz bis $10,000",
          "Garantieverlängerung bis $10,000",
          "Preisschutz bis $2,000",
          "Mietwagenversicherung (weltweit)",
          "Exklusiver 24/7-Support & Visa Benefits Portal",
        ],
      },
      {
        name: "Signature",
        features: [
          "Alles aus Platinum",
          "Visa Concierge Service",
          "Visa Luxury Hotel Collection",
          "Zugang zu Flughafen-Lounges (Visa Airport Companion)",
          "Höhere Ausgabelimits",
        ],
      },
      {
        name: "Infinite",
        features: [
          "Alles aus Signature",
          "Reiseunfallversicherung bis $1,500,000",
          "Schutz bei Gepäckverspätung & Gepäckverlust",
          "Bevorzugter 24/7-Concierge",
          "Höchste Schutzlimits (Einkauf $20k • Garantie $25k)",
          "Exklusive Infinite-Vorteile",
        ],
      },
    ],
  },
};

export default home;
