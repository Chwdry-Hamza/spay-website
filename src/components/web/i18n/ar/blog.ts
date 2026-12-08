import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "أحدث المقالات",
    latestHeading: "أحدث المقالات",
    all: "الكل",
    categoriesAria: "أقسام المدونة",
    empty: "لا توجد مقالات هنا بعد.",
    featured: "مميّز",
    readArticle: "اقرأ المقال",
    readTime: "قراءة في {n} دقيقة",
    paginationAria: "التنقل بين الصفحات",
    newer: "← الأحدث",
    older: "الأقدم →",
    taggedHeading: "الوسم #{tag}",
    articleCountOne: "{n} مقال",
    articleCountMany: "عدد المقالات: {n}",
  },
  crumbs: {
    home: "الرئيسية",
    blog: "المدونة",
  },
  search: {
    label: "ابحث في المقالات",
    closeAria: "إغلاق البحث",
    close: "Esc",
    tooShort: "اكتب حرفين على الأقل للبحث في المقالات.",
    unavailable: "البحث غير متاح حاليًا. يُرجى المحاولة مرة أخرى.",
    noResults: "لم نجد مقالات عن «{term}». جرّب كلمة أقصر.",
    seeAll: "عرض كل النتائج عن «{term}»",
  },
  article: {
    sectionAria: "مقال",
    allArticles: "كل المقالات",
    moreArticles: "مقالات أخرى",
    tagsAria: "الوسوم",
    faq: "الأسئلة الشائعة",
  },
  toc: {
    aria: "في هذا المقال",
    label: "في هذا المقال",
    readTime: "قراءة في {n} دقيقة",
    minLeft: "تبقّى {n} دقيقة",
    finished: "انتهيت",
  },
};

export default blog;
