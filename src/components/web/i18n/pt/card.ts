import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "Cartões SPay",
    line1: "Cartões que gastam",
    line2: "suas",
    line2Em: "cripto.",
    overTitleA: "Aproxime, pague,",
    overTitleB: "pronto.",
    overBody: "Use seu cartão SPay em lojas, online ou com Apple Pay e Google Pay.",
  },
  wallet: {
    ariaLabel: "Pague com Apple Pay e Google Wallet",
    titleA: "Pague por aproximação",
    titleB: "com seu",
    titleEm: "celular.",
    body: "Adicione qualquer cartão virtual SPay ao Apple Pay ou à Google Wallet e pague nas lojas com um toque. Sem precisar de plástico.",
    captions: [
      "Aproxime o celular de qualquer maquininha por aproximação.",
      "Pagamento feito em segundos, direto do app de carteira.",
    ],
  },
  oneTimeFee: "taxa única",
  platinum: {
    ariaLabel: "Cartão virtual SPay Visa Platinum",
    title: "Platinum",
    body: "O cartão virtual do dia a dia, emitido em minutos e pronto para gastar em dólares americanos.",
    perks: [
      "Pronto para Apple Pay e Google Pay",
      "Proteção de compra de até {amount}",
      "Garantia estendida de até {amount}",
    ],
    imgAlt: "Cartão virtual SPay Visa Platinum",
  },
  signature: {
    ariaLabel: "Cartão virtual SPay Visa Signature",
    title: "Signature",
    body: "Benefícios de viagem e estilo de vida, além de tudo o que o Platinum oferece.",
    perks: [
      "Serviço Visa Concierge",
      "Acesso a salas VIP com o Visa Airport Companion",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "Cartão virtual SPay Visa Signature",
  },
  infinite: {
    ariaLabel: "Cartão virtual SPay Visa Infinite",
    title: "Infinite",
    body: "Os maiores limites de proteção e o atendimento prioritário do SPay.",
    perks: [
      "Seguro contra acidentes em viagem de até {amount}",
      "Cobertura para atraso e extravio de bagagem",
      "Concierge prioritário 24/7",
    ],
    imgAlt: "Cartão virtual SPay Visa Infinite",
  },
  physical: {
    ariaLabel: "Cartão físico SPay",
    imgAlt: "Cartão físico Visa SPay",
    title: "Cartão físico",
    body: "O mesmo saldo do SPay, no plástico. Pague por aproximação nas lojas, saque em caixas eletrônicos e tenha um cartão à mão quando a bateria do celular acabar.",
    perks: [
      "Pagamento por aproximação e saques em caixas eletrônicos",
      "Aceito no mundo todo, onde a Visa for aceita",
      "Entregue no seu endereço, ative ao receber",
    ],
  },
};

export default card;
