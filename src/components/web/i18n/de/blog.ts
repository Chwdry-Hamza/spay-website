import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "Neueste Artikel",
    latestHeading: "Neueste Artikel",
    all: "Alle",
    categoriesAria: "Blog-Kategorien",
    empty: "Hier gibt es noch keine Artikel.",
    featured: "Empfohlen",
    readArticle: "Artikel lesen",
    readTime: "{n} Min. Lesezeit",
    paginationAria: "Seitennavigation",
    newer: "← Neuer",
    older: "Älter →",
    taggedHeading: "Getaggt mit #{tag}",
    articleCountOne: "{n} Artikel",
    articleCountMany: "{n} Artikel",
  },
  crumbs: {
    home: "Start",
    blog: "Blog",
  },
  search: {
    label: "Artikel durchsuchen",
    closeAria: "Suche schließen",
    close: "Esc",
    tooShort: "Geben Sie mindestens zwei Buchstaben ein, um die Artikel zu durchsuchen.",
    unavailable: "Die Suche ist gerade nicht verfügbar. Bitte versuchen Sie es erneut.",
    noResults: "Keine Artikel zu „{term}“ gefunden. Versuchen Sie ein kürzeres Wort.",
    seeAll: "Alle Ergebnisse für „{term}“ anzeigen",
  },
  article: {
    sectionAria: "Artikel",
    allArticles: "Alle Artikel",
    moreArticles: "Weitere Artikel",
    tagsAria: "Tags",
    faq: "FAQ",
  },
  toc: {
    aria: "In diesem Artikel",
    label: "In diesem Artikel",
    readTime: "{n} Min. Lesezeit",
    minLeft: "Noch {n} Min.",
    finished: "Fertig gelesen",
  },
};

export default blog;
