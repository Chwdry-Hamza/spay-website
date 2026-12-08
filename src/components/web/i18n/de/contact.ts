import type { WebDict } from "..";

const contact: WebDict["contact"] = {
  hero: {
    ariaLabel: "SPay kontaktieren",
    line1: "Wir antworten,",
    line2: "schnell.",
    overTitleA: "Echte Hilfe,",
    overTitleB: "wann immer Sie sie brauchen.",
    overBody: "Chatten Sie mit unserem KI-Assistenten, fordern Sie jederzeit einen Mitarbeiter an oder erreichen Sie das Team per E-Mail und Telefon. Karten- und Betrugsfälle haben immer Vorrang.",
  },
  direct: {
    title: "Das Team direkt erreichen",
    email: {
      label: "E-Mail-Support",
      body: "Bei Fragen zu Konto, Karte und Transaktionen. Antwort innerhalb von 24 Stunden an Werktagen.",
    },
    phone: {
      label: "Telefon-Support",
      body: "Sprechen Sie bei dringenden Karten- oder Betrugsfällen mit einem Mitarbeiter. Erreichbar während der Supportzeiten.",
    },
    hours: {
      label: "Supportzeiten",
      days: "Mo – Fr",
      timeA: "9:00 – 18:00 Uhr GST.",
      timeB: "An Feiertagen in den VAE geschlossen.",
    },
  },
  app: {
    title: "Support in der App",
    body: "Den Live-Chat finden Sie unten in der Ecke jedes Bildschirms der SPay App. Starten Sie mit dem Assistenten und wechseln Sie jederzeit zu einem Menschen.",
    assistant: {
      title: "KI-Assistent",
      when: "Sofort, rund um die Uhr",
      body: "Fragen Sie nach Guthaben, Limits, Gebühren oder einer abgelehnten Zahlung. Der Assistent antwortet direkt in der App und führt Sie Schritt für Schritt zur Lösung.",
    },
    human: {
      title: "Mit einem Menschen sprechen",
      when: "Mo – Fr, während der Supportzeiten",
      body: "Der Assistent konnte nicht helfen? Fordern Sie im selben Chatfenster einen Mitarbeiter an. Ihr Verlauf wird übernommen, Sie müssen nichts wiederholen.",
    },
    urgent: {
      title: "Dringende Kartenprobleme",
      when: "Erst sperren, dann anrufen",
      bodyA: "Sperren Sie die Karte sofort in der App und rufen Sie dann",
      bodyB: "an, damit wir die Transaktionen gemeinsam prüfen können.",
    },
  },
};

export default contact;
