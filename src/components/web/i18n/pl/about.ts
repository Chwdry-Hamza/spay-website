import type { WebDict } from "..";

const about: WebDict["about"] = {
  hero: {
    ariaLabel: "O SPay",
    line1: "Krypto, które",
    line2Em: "naprawdę",
    line2: "wydasz.",
    overTitleA: "Stworzone dla tego,",
    overTitleB: "jak żyjesz dziś.",
    overBody: "Jedna aplikacja, wszystkie karty. Twoje krypto gotowe do wydania w kilka sekund.",
  },
  story: {
    ariaLabel: "Kilka słów o nas",
    headA: "PORUSZAMY",
    headB: "PIENIĄDZE",
    para: "Wierzymy, że pieniądze powinny być tak swobodne jak Ty. Dlatego stworzyliśmy SPay: jedną prostą aplikację, w której w kilka minut doładujesz konto kryptowalutą i wydasz ją wszędzie, gdzie akceptowana jest Visa. Bez kolejek w banku i bez czekania. Po prostu Twoje pieniądze pracują dla Ciebie.",
    tag: "Krypto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "Nasze wartości",
    items: [
      { title: "Prostota", body: "Pieniądze powinny być proste. Jedna aplikacja na wszystkie karty i zero żargonu, więc każdy zacznie w kilka minut." },
      { title: "Bezpieczeństwo", body: "Dwuetapowe logowanie, natychmiastowa blokada karty i powiadomienie o każdej płatności. Wszystko pod Twoją kontrolą." },
      { title: "Bez granic", body: "Twoje krypto działa wszędzie, gdzie akceptowana jest Visa, w domu i na drugim końcu świata." },
      { title: "Przejrzystość", body: "Jasne plany i jasne ceny, a każda płatność widoczna na wyciągu." },
    ],
  },
  life: {
    ariaLabel: "Stworzone na co dzień",
    titleA: "Stworzone",
    titleB: "na co dzień",
    items: [
      { title: "Płatności zbliżeniowe w sklepach", body: "Płać Apple Pay lub Google Pay w każdym terminalu zbliżeniowym." },
      { title: "Szał zakupów", body: "Od ulubionych marek po najnowsze premiery." },
      { title: "Codzienne zakupy", body: "Zdejmij z półki i zapłać kryptowalutą." },
      { title: "Kawa i restauracje", body: "Drobne codzienne płatności rozliczone w kilka sekund." },
      { title: "Świeże zakupy spożywcze", body: "Cotygodniowe zakupy załatwione jednym dotknięciem." },
      { title: "Online i za granicą", body: "Subskrypcje, podróże i zakupy wszędzie, gdzie akceptowana jest Visa." },
    ],
  },
  world: {
    ariaLabel: "SPay działa na całym świecie",
    titleA: "Gdziekolwiek jesteś,",
    titleB: "SPay działa.",
    body: "Płać w sklepach i online wszędzie, gdzie akceptowana jest Visa, w domu i na drugim końcu świata.",
    chipBefore: "Działa",
    chipAfter: "",
    places: {
      ae: "w ZEA", pk: "w Pakistanie", sa: "w Arabii Saudyjskiej", gb: "w Wielkiej Brytanii", us: "w USA", fr: "we Francji", de: "w Niemczech",
      it: "we Włoszech", es: "w Hiszpanii", jp: "w Japonii", sg: "w Singapurze", qa: "w Katarze", eg: "w Egipcie", ca: "w Kanadzie",
      au: "w Australii", br: "w Brazylii", th: "w Tajlandii", my: "w Malezji", ch: "w Szwajcarii", nl: "w Holandii",
      za: "w RPA", mx: "w Meksyku", kr: "w Korei Południowej", ma: "w Maroku", om: "w Omanie", kw: "w Kuwejcie",
      bh: "w Bahrajnie", jo: "w Jordanii",
    },
  },
};

export default about;
