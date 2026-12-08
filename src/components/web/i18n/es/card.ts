import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "Tarjetas SPay",
    line1: "Tarjetas que gastan",
    line2: "tus",
    line2Em: "cripto.",
    overTitleA: "Toca, paga,",
    overTitleB: "listo.",
    overBody: "Usa tu tarjeta SPay en tiendas, online o con Apple Pay y Google Pay.",
  },
  wallet: {
    ariaLabel: "Paga con Apple Pay y Google Wallet",
    titleA: "Paga con un toque",
    titleB: "desde tu",
    titleEm: "teléfono.",
    body: "Añade cualquier tarjeta virtual SPay a Apple Pay o Google Wallet y paga en tiendas con un solo toque. Sin plástico.",
    captions: [
      "Acerca tu teléfono a cualquier terminal sin contacto.",
      "Pago hecho en segundos, directo desde tu app de wallet.",
    ],
  },
  oneTimeFee: "pago único",
  platinum: {
    ariaLabel: "Tarjeta virtual SPay Visa Platinum",
    title: "Platinum",
    body: "La tarjeta virtual para el día a día, emitida en minutos y lista para gastar en dólares estadounidenses.",
    perks: [
      "Lista para Apple Pay y Google Pay",
      "Protección de compras de hasta {amount}",
      "Garantía extendida de hasta {amount}",
    ],
    imgAlt: "Tarjeta virtual SPay Visa Platinum",
  },
  signature: {
    ariaLabel: "Tarjeta virtual SPay Visa Signature",
    title: "Signature",
    body: "Ventajas de viaje y estilo de vida, además de todo lo que incluye Platinum.",
    perks: [
      "Servicio Visa Concierge",
      "Acceso a salas VIP con Visa Airport Companion",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "Tarjeta virtual SPay Visa Signature",
  },
  infinite: {
    ariaLabel: "Tarjeta virtual SPay Visa Infinite",
    title: "Infinite",
    body: "Los límites de protección más altos y el servicio prioritario de SPay.",
    perks: [
      "Seguro de accidentes de viaje de hasta {amount}",
      "Cobertura por retraso y pérdida de equipaje",
      "Concierge prioritario 24/7",
    ],
    imgAlt: "Tarjeta virtual SPay Visa Infinite",
  },
  physical: {
    ariaLabel: "Tarjeta física SPay",
    imgAlt: "Tarjeta física Visa de SPay",
    title: "Tarjeta física",
    body: "El mismo saldo de SPay, en plástico. Paga con un toque en tiendas, saca dinero en cajeros y lleva una tarjeta encima por si se te acaba la batería.",
    perks: [
      "Pago sin contacto en tiendas y retiros en cajeros",
      "Aceptada en todo el mundo, donde acepten Visa",
      "Te la enviamos a casa; actívala al recibirla",
    ],
  },
};

export default card;
