import type { WebDict } from "..";

const about: WebDict["about"] = {
  hero: {
    ariaLabel: "Über SPay",
    line1: "Krypto, das Sie",
    line2Em: "wirklich",
    line2: "ausgeben.",
    overTitleA: "Gemacht für die Art,",
    overTitleB: "wie Sie heute leben.",
    overBody: "Eine App, all Ihre Karten. Ihr Krypto, in Sekunden bereit zum Ausgeben.",
  },
  story: {
    ariaLabel: "Ein wenig über uns",
    headA: "WIR BEWEGEN",
    headB: "GELD",
    para: "Wir finden, Geld sollte sich so frei bewegen wie Sie. Deshalb haben wir SPay entwickelt: eine einfache App, mit der Sie in Minuten Krypto aufladen und überall bezahlen, wo Visa akzeptiert wird. Keine Warteschlangen bei der Bank, kein Warten – nur Ihr Geld, das für Sie arbeitet.",
    tag: "Krypto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "Wofür wir stehen",
    items: [
      { title: "Einfach", body: "Geld sollte unkompliziert sein. Eine App für all Ihre Karten, ohne Fachchinesisch – so kann jeder in Minuten loslegen." },
      { title: "Sicher", body: "Anmeldung in zwei Schritten, sofortige Kartensperre und eine Benachrichtigung bei jeder Zahlung: Sie behalten die Kontrolle." },
      { title: "Grenzenlos", body: "Ihr Krypto funktioniert überall, wo Visa akzeptiert wird – zu Hause oder am anderen Ende der Welt." },
      { title: "Transparent", body: "Klare Tarife, klare Preise und jede Zahlung nachvollziehbar in Ihrem Kontoauszug." },
    ],
  },
  life: {
    ariaLabel: "Gemacht für den Alltag",
    titleA: "Gemacht für",
    titleB: "den Alltag",
    items: [
      { title: "Kontaktlos im Geschäft", body: "Bezahlen Sie mit Apple Pay oder Google Pay an jedem kontaktlosen Terminal." },
      { title: "Shopping-Touren", body: "Von Ihren Lieblingsmarken bis zu den neuesten Drops." },
      { title: "Alles für jeden Tag", body: "Aus dem Regal nehmen und mit Krypto bezahlen." },
      { title: "Kaffee und Restaurants", body: "Kleine Zahlungen im Alltag, in Sekunden erledigt." },
      { title: "Frische Lebensmittel", body: "Der Wocheneinkauf, mit einem Tippen bezahlt." },
      { title: "Online und im Ausland", body: "Abos, Reisen und Shopping überall dort, wo Visa akzeptiert wird." },
    ],
  },
  world: {
    ariaLabel: "SPay funktioniert weltweit",
    titleA: "Wo immer Sie sind,",
    titleB: "SPay funktioniert.",
    body: "Bezahlen Sie im Geschäft und online überall dort, wo Visa akzeptiert wird – zu Hause oder am anderen Ende der Welt.",
    chipBefore: "Funktioniert in",
    chipAfter: "",
    places: {
      ae: "den VAE", pk: "Pakistan", sa: "Saudi-Arabien", gb: "Großbritannien", us: "den USA", fr: "Frankreich", de: "Deutschland",
      it: "Italien", es: "Spanien", jp: "Japan", sg: "Singapur", qa: "Katar", eg: "Ägypten", ca: "Kanada",
      au: "Australien", br: "Brasilien", th: "Thailand", my: "Malaysia", ch: "der Schweiz", nl: "den Niederlanden",
      za: "Südafrika", mx: "Mexiko", kr: "Südkorea", ma: "Marokko", om: "Oman", kw: "Kuwait",
      bh: "Bahrain", jo: "Jordanien",
    },
  },
};

export default about;
