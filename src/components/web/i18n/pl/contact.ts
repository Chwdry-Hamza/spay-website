import type { WebDict } from "..";

const contact: WebDict["contact"] = {
  hero: {
    ariaLabel: "Kontakt z SPay",
    line1: "Odpowiadamy,",
    line2: "szybko.",
    overTitleA: "Prawdziwa pomoc,",
    overTitleB: "kiedy jej potrzebujesz.",
    overBody: "Napisz do naszego asystenta AI, poproś o konsultanta w dowolnej chwili albo skontaktuj się z zespołem mailowo lub telefonicznie. Sprawy kart i oszustw zawsze mają pierwszeństwo.",
  },
  direct: {
    title: "Skontaktuj się bezpośrednio",
    email: {
      label: "Pomoc przez e-mail",
      body: "W sprawach konta, karty i transakcji. Odpowiadamy w ciągu 24 godzin w dni robocze.",
    },
    phone: {
      label: "Pomoc telefoniczna",
      body: "Porozmawiaj z konsultantem w pilnych sprawach dotyczących karty lub oszustwa. Dostępna w godzinach pracy wsparcia.",
    },
    hours: {
      label: "Godziny wsparcia",
      days: "Pon. – pt.",
      timeA: "9:00–18:00 czasu GST.",
      timeB: "Nieczynne w dni ustawowo wolne w ZEA.",
    },
  },
  app: {
    title: "Pomoc w aplikacji",
    body: "Czat na żywo znajdziesz w dolnym rogu każdego ekranu aplikacji SPay. Zacznij od asystenta, a gdy tylko zechcesz, przełącz się na konsultanta.",
    assistant: {
      title: "Asystent AI",
      when: "Od ręki, 24/7",
      body: "Zapytaj o saldo, limity, opłaty lub odrzuconą płatność. Asystent odpowiada w aplikacji i krok po kroku pomoże Ci rozwiązać problem.",
    },
    human: {
      title: "Porozmawiaj z człowiekiem",
      when: "Pon. – pt., w godzinach wsparcia",
      body: "Asystent nie pomógł? Poproś o konsultanta w tym samym oknie czatu. Historia rozmowy zostaje, więc nie musisz niczego powtarzać.",
    },
    urgent: {
      title: "Pilne sprawy z kartą",
      when: "Najpierw zablokuj, potem zadzwoń",
      bodyA: "Natychmiast zablokuj kartę w aplikacji, a potem zadzwoń pod numer",
      bodyB: "– razem przejrzymy transakcje.",
    },
  },
};

export default contact;
