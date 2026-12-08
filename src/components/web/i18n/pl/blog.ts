import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "Najnowsze artykuły",
    latestHeading: "Najnowsze artykuły",
    all: "Wszystkie",
    categoriesAria: "Kategorie bloga",
    empty: "Nie ma tu jeszcze artykułów.",
    featured: "Polecane",
    readArticle: "Czytaj artykuł",
    readTime: "{n} min czytania",
    paginationAria: "Paginacja",
    newer: "← Nowsze",
    older: "Starsze →",
    taggedHeading: "Tag #{tag}",
    articleCountOne: "{n} artykuł",
    articleCountMany: "Artykuły: {n}",
  },
  crumbs: {
    home: "Start",
    blog: "Blog",
  },
  search: {
    label: "Szukaj artykułów",
    closeAria: "Zamknij wyszukiwanie",
    close: "Esc",
    tooShort: "Wpisz co najmniej dwie litery, aby wyszukać artykuły.",
    unavailable: "Wyszukiwanie jest teraz niedostępne. Spróbuj ponownie.",
    noResults: "Brak artykułów dla „{term}”. Spróbuj krótszego słowa.",
    seeAll: "Zobacz wszystkie wyniki dla „{term}”",
  },
  article: {
    sectionAria: "Artykuł",
    allArticles: "Wszystkie artykuły",
    moreArticles: "Więcej artykułów",
    tagsAria: "Tagi",
    faq: "FAQ",
  },
  toc: {
    aria: "W tym artykule",
    label: "W tym artykule",
    readTime: "{n} min czytania",
    minLeft: "Zostało {n} min",
    finished: "Przeczytane",
  },
};

export default blog;
