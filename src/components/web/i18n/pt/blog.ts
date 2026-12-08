import type { WebDict } from "..";

const blog: WebDict["blog"] = {
  list: {
    sectionAria: "Artigos recentes",
    latestHeading: "Artigos recentes",
    all: "Todos",
    categoriesAria: "Categorias do blog",
    empty: "Ainda não há artigos aqui.",
    featured: "Destaque",
    readArticle: "Ler artigo",
    readTime: "{n} min de leitura",
    paginationAria: "Paginação",
    newer: "← Mais recentes",
    older: "Mais antigos →",
    taggedHeading: "Tag #{tag}",
    articleCountOne: "{n} artigo",
    articleCountMany: "{n} artigos",
  },
  crumbs: {
    home: "Início",
    blog: "Blog",
  },
  search: {
    label: "Buscar artigos",
    closeAria: "Fechar busca",
    close: "Esc",
    tooShort: "Digite pelo menos duas letras para buscar nos artigos.",
    unavailable: "A busca não está disponível no momento. Tente novamente.",
    noResults: "Nenhum artigo encontrado para “{term}”. Tente uma palavra mais curta.",
    seeAll: "Ver todos os resultados para “{term}”",
  },
  article: {
    sectionAria: "Artigo",
    allArticles: "Todos os artigos",
    moreArticles: "Mais artigos",
    tagsAria: "Tags",
    faq: "Perguntas frequentes",
  },
  toc: {
    aria: "Neste artigo",
    label: "Neste artigo",
    readTime: "{n} min de leitura",
    minLeft: "Faltam {n} min",
    finished: "Concluído",
  },
};

export default blog;
