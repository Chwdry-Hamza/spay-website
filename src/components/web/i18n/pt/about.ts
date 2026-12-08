import type { WebDict } from "..";

const about: WebDict["about"] = {
  hero: {
    ariaLabel: "Sobre o SPay",
    line1: "Cripto que você",
    line2Em: "realmente",
    line2: "pode gastar.",
    overTitleA: "Feito para o seu",
    overTitleB: "jeito de viver.",
    overBody: "Um app, todos os seus cartões. Suas cripto prontas para gastar em segundos.",
  },
  story: {
    ariaLabel: "Um pouco sobre nós",
    headA: "MOVEMOS",
    headB: "DINHEIRO",
    para: "Acreditamos que o dinheiro deve circular tão livremente quanto você. Por isso criamos o SPay: um app simples para recarregar com cripto em minutos e gastar onde a Visa for aceita. Sem fila no banco, sem espera: só o seu dinheiro trabalhando para você.",
    tag: "Cripto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "No que acreditamos",
    items: [
      { title: "Simples", body: "Dinheiro tem que ser fácil. Um app para todos os seus cartões e sem jargão, para qualquer pessoa começar em minutos." },
      { title: "Seguro", body: "Login em duas etapas, bloqueio instantâneo do cartão e um alerta para cada pagamento deixam você no controle." },
      { title: "Sem fronteiras", body: "Suas cripto funcionam onde a Visa for aceita, em casa ou do outro lado do mundo." },
      { title: "Transparente", body: "Planos claros e preços claros, com cada pagamento registrado no seu extrato." },
    ],
  },
  life: {
    ariaLabel: "Feito para o dia a dia",
    titleA: "Feito para",
    titleB: "o dia a dia",
    items: [
      { title: "Pague por aproximação nas lojas", body: "Use Apple Pay ou Google Pay em qualquer maquininha por aproximação." },
      { title: "Dia de compras", body: "Das suas marcas favoritas aos últimos lançamentos." },
      { title: "O essencial do dia a dia", body: "Pegue na prateleira e pague com cripto." },
      { title: "Café e restaurantes", body: "Pequenos pagamentos do dia, resolvidos em segundos." },
      { title: "Mercado fresquinho", body: "A compra da semana, resolvida com um toque." },
      { title: "Online e no exterior", body: "Assinaturas, viagens e compras onde a Visa for aceita." },
    ],
  },
  world: {
    ariaLabel: "O SPay funciona no mundo todo",
    titleA: "Onde você estiver,",
    titleB: "o SPay funciona.",
    body: "Pague em lojas e online onde a Visa for aceita, em casa ou do outro lado do mundo.",
    chipBefore: "Funciona em:",
    chipAfter: "",
    places: {
      ae: "Emirados Árabes Unidos", pk: "Paquistão", sa: "Arábia Saudita", gb: "Reino Unido", us: "Estados Unidos", fr: "França", de: "Alemanha",
      it: "Itália", es: "Espanha", jp: "Japão", sg: "Singapura", qa: "Catar", eg: "Egito", ca: "Canadá",
      au: "Austrália", br: "Brasil", th: "Tailândia", my: "Malásia", ch: "Suíça", nl: "Países Baixos",
      za: "África do Sul", mx: "México", kr: "Coreia do Sul", ma: "Marrocos", om: "Omã", kw: "Kuwait",
      bh: "Bahrein", jo: "Jordânia",
    },
  },
};

export default about;
