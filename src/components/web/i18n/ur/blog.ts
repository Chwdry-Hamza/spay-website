import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "تازہ ترین مضامین",
    latestHeading: "تازہ ترین مضامین",
    all: "تمام",
    categoriesAria: "بلاگ کے زمرے",
    empty: "یہاں ابھی کوئی مضمون نہیں۔",
    featured: "نمایاں",
    readArticle: "مضمون پڑھیں",
    readTime: "{n} منٹ کا مطالعہ",
    paginationAria: "صفحات",
    newer: "← نئے",
    older: "پرانے →",
    taggedHeading: "ٹیگ #{tag}",
    articleCountOne: "{n} مضمون",
    articleCountMany: "{n} مضامین",
  },
  crumbs: {
    home: "ہوم",
    blog: "بلاگ",
  },
  search: {
    label: "مضامین تلاش کریں",
    closeAria: "تلاش بند کریں",
    close: "Esc",
    tooShort: "مضامین تلاش کرنے کے لیے کم از کم دو حروف لکھیں۔",
    unavailable: "تلاش اس وقت دستیاب نہیں۔ براہِ کرم دوبارہ کوشش کریں۔",
    noResults: "“{term}” کے لیے کوئی مضمون نہیں ملا۔ کوئی مختصر لفظ آزمائیں۔",
    seeAll: "“{term}” کے تمام نتائج دیکھیں",
  },
  article: {
    sectionAria: "مضمون",
    allArticles: "تمام مضامین",
    moreArticles: "مزید مضامین",
    tagsAria: "ٹیگز",
    faq: "عمومی سوالات",
  },
  toc: {
    aria: "اس مضمون میں",
    label: "اس مضمون میں",
    readTime: "{n} منٹ کا مطالعہ",
    minLeft: "{n} منٹ باقی",
    finished: "مکمل",
  },
};

export default blog;
