import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "Son yazılar",
    latestHeading: "Son yazılar",
    all: "Tümü",
    categoriesAria: "Blog kategorileri",
    empty: "Burada henüz yazı yok.",
    featured: "Öne çıkan",
    readArticle: "Yazıyı oku",
    readTime: "{n} dk okuma",
    paginationAria: "Sayfalama",
    newer: "← Daha yeni",
    older: "Daha eski →",
    taggedHeading: "#{tag} etiketli",
    articleCountOne: "{n} yazı",
    articleCountMany: "{n} yazı",
  },
  crumbs: {
    home: "Ana Sayfa",
    blog: "Blog",
  },
  search: {
    label: "Yazılarda ara",
    closeAria: "Aramayı kapat",
    close: "Esc",
    tooShort: "Yazılarda aramak için en az iki harf yaz.",
    unavailable: "Arama şu anda kullanılamıyor. Lütfen tekrar dene.",
    noResults: "“{term}” için yazı bulunamadı. Daha kısa bir kelime dene.",
    seeAll: "“{term}” için tüm sonuçları gör",
  },
  article: {
    sectionAria: "Yazı",
    allArticles: "Tüm yazılar",
    moreArticles: "Diğer yazılar",
    tagsAria: "Etiketler",
    faq: "SSS",
  },
  toc: {
    aria: "Bu yazıda",
    label: "Bu yazıda",
    readTime: "{n} dk okuma",
    minLeft: "{n} dk kaldı",
    finished: "Bitti",
  },
};

export default blog;
