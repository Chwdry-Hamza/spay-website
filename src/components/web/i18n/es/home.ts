import type { WebDict } from "..";

const home: WebDict["home"] = {
  hero: {
    sectionLabel: "SPay: gasta cripto como si fuera efectivo",
    bgLabel: "Joven sonriente hablando por teléfono bajo un cielo azul intenso",
    title: "Gasta cripto como si fuera efectivo.",
    outroTitle: "Recarga. Toca. Listo.",
    outroLead: "Añade cripto, paga en dólares y consulta todos tus pagos en un solo lugar.",
    coffee: "Café",
    groceries: "Súper",
    balanceLabel: "Saldo en USD",
    wallet: "Wallet",
    secure: "Seguro",
  },
  oneApp: {
    sectionLabel: "Todo tu dinero en una sola app",
    photoAlts: [
      "Teléfono acercado a un terminal de pago",
      "Cliente eligiendo una camisa de un perchero",
      "Mujer cargando bolsas de compras",
      "Mujer bailando con bolsas de compras junto a un mural colorido",
      "Niño mirando un escaparate",
    ],
    titleA: "Todo tu dinero",
    titleB: "en una sola app.",
    lead: "Gasta, envía y ahorra. Donde sea.",
  },
  appCard: {
    sectionLabel: "Tu tarjeta en la app de SPay",
    titleA: "Paga tus",
    titleB: "suscripciones.",
    phoneLabel: "App de SPay mostrando Mi tarjeta con congelar, ajustes y actividad reciente",
    lead: "Congélala con un toque, ve cada pago al instante y paga con Google Wallet.",
    appCta: "Descarga la app",
    cardLabel: "La tarjeta SPay",
    cardTitle: "La tarjeta que lo hace todo",
    cardAlt: "Tarjeta física Visa de SPay en color turquesa",
    cardBody: "Paga en tiendas y online donde acepten Visa. Recarga con USDT o USDC, añádela a Google Wallet y paga con un toque.",
    cardCta: "Pide tu tarjeta",
  },
  virtualCards: {
    sectionLabel: "Tarjetas virtuales",
    title: "Tarjetas virtuales para cada compra",
  },
  pillars: {
    sectionLabel: "Recarga, guarda y gasta con SPay",
    panels: [
      {
        name: "Recarga",
        imageLabel: "Cinta turquesa con monedas cripto",
        label: "RECARGA",
        title: "Recarga tu tarjeta con cripto en minutos.",
        points: [
          "Deposita USDT en Tron o Ethereum",
          "Conversión automática a USDC",
          "Tu propia dirección de depósito",
          "Listo para gastar en unos 2 minutos",
        ],
      },
      {
        name: "Guarda",
        imageLabel: "Escudo de cristal sobre fondo oscuro",
        label: "GUARDA",
        title: "Tu dinero, seguro y bajo tu control.",
        points: [
          "Seguridad en dos pasos",
          "Congela tu tarjeta cuando quieras",
          "Extractos con un toque",
          "Retira a tu propia wallet",
        ],
      },
      {
        name: "Gasta",
        imageLabel: "Tarjeta Visa de SPay flotando sobre un escenario turquesa",
        label: "GASTA",
        title: "Convierte tus cripto en dinero del día a día.",
        points: [
          "Tarjetas Visa virtuales y físicas",
          "Apple Pay y Google Pay",
          "Compra online y en tiendas",
          "Recarga con USDT o USDC",
        ],
      },
    ],
  },
  insideApp: {
    sectionLabel: "Pantallas de la app de SPay",
    title: "Así es la app por dentro",
    screenAltPrefix: "App de SPay:",
    screens: [
      { title: "Tu dinero de un vistazo", body: "Consulta tu saldo, deposita y accede a tus recompensas desde una pantalla de inicio sencilla." },
      { title: "Envía a cualquier usuario de SPay", body: "Paga a tus amigos al instante con su UID de SPay o su email. Sin datos bancarios." },
      { title: "Siempre al tanto", body: "Recibe un aviso en cuanto haya un inicio de sesión, un pago o un cambio en tu cuenta." },
      { title: "Seguridad en dos pasos", body: "Protege tu cuenta con una app de autenticación, un SMS o una llamada." },
      { title: "Retira en segundos", body: "Mueve USDC de tu tarjeta SPay a una wallet externa en la red Base." },
      { title: "Invita y gana puntos", body: "Comparte tu código y gana SPay Points cuando tus amigos se verifiquen y hagan un depósito." },
      { title: "Ayuda cuando la necesites", body: "Pregunta al SPay Assistant por tu tarjeta, el KYC o tus depósitos, o habla con una persona cuando quieras." },
      { title: "En tu moneda", body: "Ve tu saldo en AED, USD o la moneda que mejor conozcas." },
      { title: "Extractos con un toque", body: "Controla lo que entra y sale, y descarga tu extracto en PDF o recíbelo por email." },
      { title: "Habla tu idioma", body: "Usa SPay en inglés, árabe, urdu, turco, alemán y más." },
    ],
  },
  plans: {
    sectionLabel: "Planes de la tarjeta SPay",
    titleA: "Elige la tarjeta",
    titleB: "que va contigo",
    feeLabel: "pago único",
    popular: "La más popular",
    cards: [
      {
        name: "Platinum",
        features: [
          "Tarjeta Visa virtual • Apple Pay y Google Pay",
          "Protección de compras de hasta $10,000",
          "Garantía extendida de hasta $10,000",
          "Protección de precio de hasta $2,000",
          "Seguro de alquiler de vehículos (en todo el mundo)",
          "Soporte exclusivo 24/7 y Portal de Beneficios Visa",
        ],
      },
      {
        name: "Signature",
        features: [
          "Todo lo de Platinum",
          "Servicio Visa Concierge",
          "Visa Luxury Hotel Collection",
          "Acceso a salas VIP (Visa Airport Companion)",
          "Límites de gasto más altos",
        ],
      },
      {
        name: "Infinite",
        features: [
          "Todo lo de Signature",
          "Seguro de accidentes de viaje de hasta $1,500,000",
          "Cobertura por retraso y pérdida de equipaje",
          "Concierge prioritario 24/7",
          "Máximos límites de protección (compras $20k • garantía $25k)",
          "Privilegios exclusivos Infinite",
        ],
      },
    ],
  },
};

export default home;
