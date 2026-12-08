import type { WebDict } from "..";

const home: WebDict["home"] = {
  hero: {
    sectionLabel: "SPay: gaste cripto como dinheiro",
    bgLabel: "Jovem sorrindo ao telefone sob um céu azul intenso",
    title: "Gaste cripto como dinheiro.",
    outroTitle: "Recarregue. Aproxime. Pronto.",
    outroLead: "Adicione cripto, pague em dólares e veja todos os seus pagamentos em um só lugar.",
    coffee: "Café",
    groceries: "Mercado",
    balanceLabel: "Saldo em USD",
    wallet: "Carteira",
    secure: "Seguro",
  },
  oneApp: {
    sectionLabel: "Todo o seu dinheiro em um só app",
    photoAlts: [
      "Celular encostado em uma maquininha de cartão",
      "Cliente escolhendo uma camisa na arara",
      "Mulher carregando sacolas de compras",
      "Mulher dançando com sacolas de compras ao lado de um mural colorido",
      "Criança olhando uma vitrine",
    ],
    titleA: "Todo o seu dinheiro",
    titleB: "em um só app.",
    lead: "Gaste, envie e guarde. Em qualquer lugar.",
  },
  appCard: {
    sectionLabel: "Seu cartão no app SPay",
    titleA: "Pague suas",
    titleB: "assinaturas.",
    phoneLabel: "App SPay mostrando Meu cartão com bloqueio, configurações e atividade recente",
    lead: "Bloqueie com um toque, acompanhe cada pagamento na hora e pague com Google Wallet.",
    appCta: "Baixe o app",
    cardLabel: "O cartão SPay",
    cardTitle: "O cartão que faz tudo",
    cardAlt: "Cartão físico Visa SPay na cor verde-azulada",
    cardBody: "Pague em lojas e online onde a Visa for aceita. Recarregue com USDT ou USDC, adicione à Google Wallet e pague por aproximação.",
    cardCta: "Peça seu cartão",
  },
  virtualCards: {
    sectionLabel: "Cartões virtuais",
    title: "Cartões virtuais para cada compra",
  },
  pillars: {
    sectionLabel: "Recarregue, guarde e gaste com SPay",
    panels: [
      {
        name: "Recarregue",
        imageLabel: "Fita verde-azulada carregando moedas cripto",
        label: "RECARREGUE",
        title: "Coloque saldo no cartão com cripto em minutos.",
        points: [
          "Deposite USDT na Tron ou na Ethereum",
          "Conversão automática para USDC",
          "Seu próprio endereço de depósito",
          "Pronto para gastar em cerca de 2 minutos",
        ],
      },
      {
        name: "Guarde",
        imageLabel: "Escudo de vidro sobre fundo escuro",
        label: "GUARDE",
        title: "Seu dinheiro seguro e sob seu controle.",
        points: [
          "Verificação em duas etapas",
          "Bloqueie o cartão quando quiser",
          "Extratos com um toque",
          "Saque para sua própria carteira",
        ],
      },
      {
        name: "Gaste",
        imageLabel: "Cartão Visa SPay flutuando sobre um palco verde-azulado",
        label: "GASTE",
        title: "Transforme cripto em dinheiro do dia a dia.",
        points: [
          "Cartões Visa virtuais e físicos",
          "Apple Pay e Google Pay",
          "Compre online e em lojas",
          "Recarregue com USDT ou USDC",
        ],
      },
    ],
  },
  insideApp: {
    sectionLabel: "Telas do app SPay",
    title: "Por dentro do app",
    screenAltPrefix: "App SPay:",
    screens: [
      { title: "Seu dinheiro em um relance", body: "Veja seu saldo, deposite e acesse suas recompensas em uma tela inicial simples." },
      { title: "Envie para qualquer usuário SPay", body: "Pague amigos na hora com o UID SPay ou o e-mail deles. Sem precisar de dados bancários." },
      { title: "Fique por dentro", body: "Receba um alerta a cada login, pagamento ou alteração na conta, no momento em que acontece." },
      { title: "Segurança em duas etapas", body: "Proteja sua conta com um app autenticador, SMS ou ligação." },
      { title: "Saque em segundos", body: "Envie USDC do seu cartão SPay para uma carteira externa na rede Base." },
      { title: "Indique amigos e ganhe pontos", body: "Compartilhe seu código e ganhe SPay Points quando seus amigos se verificarem e fizerem um depósito." },
      { title: "Ajuda sempre que precisar", body: "Pergunte ao SPay Assistant sobre seu cartão, KYC ou depósitos, ou fale com uma pessoa a qualquer hora." },
      { title: "Na sua moeda", body: "Veja seu saldo em AED, USD ou na moeda que você conhece melhor." },
      { title: "Extratos com um toque", body: "Acompanhe entradas e saídas e baixe seu extrato em PDF ou receba por e-mail." },
      { title: "Fala a sua língua", body: "Use o SPay em inglês, árabe, urdu, turco, alemão e mais." },
    ],
  },
  plans: {
    sectionLabel: "Planos do cartão SPay",
    titleA: "Escolha o cartão",
    titleB: "que combina com você",
    feeLabel: "taxa única",
    popular: "Mais popular",
    cards: [
      {
        name: "Platinum",
        features: [
          "Cartão Visa virtual • Apple Pay e Google Pay",
          "Proteção de compra de até $10,000",
          "Garantia estendida de até $10,000",
          "Proteção de preço de até $2,000",
          "Seguro para aluguel de carros (no mundo todo)",
          "Suporte exclusivo 24/7 e Portal de Benefícios Visa",
        ],
      },
      {
        name: "Signature",
        features: [
          "Tudo do Platinum",
          "Serviço Visa Concierge",
          "Visa Luxury Hotel Collection",
          "Acesso a salas VIP (Visa Airport Companion)",
          "Limites de gasto maiores",
        ],
      },
      {
        name: "Infinite",
        features: [
          "Tudo do Signature",
          "Seguro contra acidentes em viagem de até $1,500,000",
          "Cobertura para atraso e extravio de bagagem",
          "Concierge prioritário 24/7",
          "Os maiores limites de proteção (compra $20k • garantia $25k)",
          "Privilégios exclusivos Infinite",
        ],
      },
    ],
  },
};

export default home;
