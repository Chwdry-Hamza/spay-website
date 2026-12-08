import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "Derniers articles",
    latestHeading: "Derniers articles",
    all: "Tous",
    categoriesAria: "Catégories du blog",
    empty: "Aucun article pour le moment.",
    featured: "À la une",
    readArticle: "Lire l’article",
    readTime: "{n} min de lecture",
    paginationAria: "Pagination",
    newer: "← Plus récents",
    older: "Plus anciens →",
    taggedHeading: "Tag #{tag}",
    articleCountOne: "{n} article",
    articleCountMany: "{n} articles",
  },
  crumbs: {
    home: "Accueil",
    blog: "Blog",
  },
  search: {
    label: "Rechercher des articles",
    closeAria: "Fermer la recherche",
    close: "Échap",
    tooShort: "Saisissez au moins deux lettres pour lancer la recherche.",
    unavailable: "La recherche est indisponible pour le moment. Veuillez réessayer.",
    noResults: "Aucun article trouvé pour « {term} ». Essayez un mot plus court.",
    seeAll: "Voir tous les résultats pour « {term} »",
  },
  article: {
    sectionAria: "Article",
    allArticles: "Tous les articles",
    moreArticles: "Autres articles",
    tagsAria: "Tags",
    faq: "FAQ",
  },
  toc: {
    aria: "Dans cet article",
    label: "Dans cet article",
    readTime: "{n} min de lecture",
    minLeft: "Encore {n} min",
    finished: "Terminé",
  },
};

export default blog;
