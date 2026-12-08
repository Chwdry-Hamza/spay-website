import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "Últimos artículos",
    latestHeading: "Últimos artículos",
    all: "Todos",
    categoriesAria: "Categorías del blog",
    empty: "Todavía no hay artículos aquí.",
    featured: "Destacado",
    readArticle: "Leer artículo",
    readTime: "{n} min de lectura",
    paginationAria: "Paginación",
    newer: "← Más recientes",
    older: "Anteriores →",
    taggedHeading: "Etiqueta #{tag}",
    articleCountOne: "{n} artículo",
    articleCountMany: "{n} artículos",
  },
  crumbs: {
    home: "Inicio",
    blog: "Blog",
  },
  search: {
    label: "Buscar artículos",
    closeAria: "Cerrar búsqueda",
    close: "Esc",
    tooShort: "Escribe al menos dos letras para buscar artículos.",
    unavailable: "La búsqueda no está disponible ahora mismo. Inténtalo de nuevo.",
    noResults: "No hay artículos para «{term}». Prueba con una palabra más corta.",
    seeAll: "Ver todos los resultados de «{term}»",
  },
  article: {
    sectionAria: "Artículo",
    allArticles: "Todos los artículos",
    moreArticles: "Más artículos",
    tagsAria: "Etiquetas",
    faq: "Preguntas frecuentes",
  },
  toc: {
    aria: "En este artículo",
    label: "En este artículo",
    readTime: "{n} min de lectura",
    minLeft: "Quedan {n} min",
    finished: "Terminado",
  },
};

export default blog;
