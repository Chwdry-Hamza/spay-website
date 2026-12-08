import type { WebDict } from "..";

const contact: WebDict["contact"] = {
  hero: {
    ariaLabel: "Fale com o SPay",
    line1: "A gente responde,",
    line2: "rápido.",
    overTitleA: "Ajuda de verdade,",
    overTitleB: "quando você precisar.",
    overBody: "Converse com nosso assistente de IA, peça um atendente humano a qualquer hora ou fale com a equipe por e-mail e telefone. Problemas com cartão e fraude sempre passam na frente.",
  },
  direct: {
    title: "Fale direto com a equipe",
    email: {
      label: "Suporte por e-mail",
      body: "Para questões de conta, cartão e transações. Respondemos em até 24 horas em dias úteis.",
    },
    phone: {
      label: "Suporte por telefone",
      body: "Fale com um atendente sobre problemas urgentes de cartão ou fraude. Disponível no horário de atendimento.",
    },
    hours: {
      label: "Horário de atendimento",
      days: "Seg – Sex",
      timeA: "9h às 18h (GST).",
      timeB: "Fechado nos feriados dos Emirados Árabes Unidos.",
    },
  },
  app: {
    title: "Suporte no app",
    body: "O chat ao vivo fica no canto inferior de todas as telas do app SPay. Comece com o assistente e passe para uma pessoa sempre que precisar.",
    assistant: {
      title: "Assistente de IA",
      when: "Na hora, 24/7",
      body: "Pergunte sobre saldo, limites, tarifas ou um pagamento recusado. O assistente responde dentro do app e mostra a solução passo a passo.",
    },
    human: {
      title: "Fale com uma pessoa",
      when: "Seg – Sex, no horário de atendimento",
      body: "O assistente não resolveu? Peça um atendente na mesma janela de chat. Seu histórico vai junto, então você não precisa repetir nada.",
    },
    urgent: {
      title: "Problemas urgentes com o cartão",
      when: "Bloqueie primeiro, depois ligue",
      bodyA: "Bloqueie o cartão no app imediatamente e depois ligue para",
      bodyB: "para revisarmos as transações com você.",
    },
  },
};

export default contact;
