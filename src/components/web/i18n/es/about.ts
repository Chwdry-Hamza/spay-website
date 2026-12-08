import type { WebDict } from "..";

const about: WebDict["about"] = {
  hero: {
    ariaLabel: "Sobre SPay",
    line1: "Cripto que",
    line2Em: "de verdad",
    line2: "puedes gastar.",
    overTitleA: "Hecho para tu",
    overTitleB: "forma de vivir.",
    overBody: "Una app, todas tus tarjetas. Tus cripto, listas para gastar en segundos.",
  },
  story: {
    ariaLabel: "Un poco sobre nosotros",
    headA: "MOVEMOS",
    headB: "DINERO",
    para: "Creemos que el dinero debería moverse tan libremente como tú. Por eso creamos SPay: una app sencilla para recargar con cripto en minutos y gastarlas donde acepten Visa. Sin colas en el banco, sin esperas: solo tu dinero trabajando para ti.",
    tag: "Cripto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "Lo que nos define",
    items: [
      { title: "Sencillo", body: "El dinero debería ser fácil. Una app para todas tus tarjetas y sin tecnicismos, para que cualquiera empiece en minutos." },
      { title: "Seguro", body: "Inicio de sesión en dos pasos, congelación instantánea de la tarjeta y un aviso por cada pago: tú tienes el control." },
      { title: "Sin fronteras", body: "Tus cripto funcionan donde acepten Visa, en casa o en la otra punta del mundo." },
      { title: "Transparente", body: "Planes claros y precios claros, con cada pago registrado en tu extracto." },
    ],
  },
  life: {
    ariaLabel: "Hecho para el día a día",
    titleA: "Hecho para",
    titleB: "el día a día",
    items: [
      { title: "Paga con un toque en tiendas", body: "Usa Apple Pay o Google Pay en cualquier terminal sin contacto." },
      { title: "Días de compras", body: "De tus marcas favoritas a los últimos lanzamientos." },
      { title: "Lo esencial del día a día", body: "Tómalo de la estantería y págalo con cripto." },
      { title: "Café y restaurantes", body: "Pequeños pagos diarios, resueltos en segundos." },
      { title: "Compra fresca", body: "La compra de la semana, lista con un toque." },
      { title: "Online y en el extranjero", body: "Suscripciones, viajes y compras donde acepten Visa." },
    ],
  },
  world: {
    ariaLabel: "SPay funciona en todo el mundo",
    titleA: "Estés donde estés,",
    titleB: "SPay funciona.",
    body: "Paga en tiendas y online donde acepten Visa, en casa o en la otra punta del mundo.",
    chipBefore: "Funciona en",
    chipAfter: "",
    places: {
      ae: "Emiratos Árabes Unidos", pk: "Pakistán", sa: "Arabia Saudí", gb: "el Reino Unido", us: "Estados Unidos", fr: "Francia", de: "Alemania",
      it: "Italia", es: "España", jp: "Japón", sg: "Singapur", qa: "Catar", eg: "Egipto", ca: "Canadá",
      au: "Australia", br: "Brasil", th: "Tailandia", my: "Malasia", ch: "Suiza", nl: "los Países Bajos",
      za: "Sudáfrica", mx: "México", kr: "Corea del Sur", ma: "Marruecos", om: "Omán", kw: "Kuwait",
      bh: "Baréin", jo: "Jordania",
    },
  },
};

export default about;
