import type { WebDict } from "..";

const about: WebDict["about"] = {
  hero: {
    ariaLabel: "À propos de SPay",
    line1: "Des cryptos que vous",
    line2Em: "dépensez",
    line2: "pour de vrai.",
    overTitleA: "Pensé pour votre",
    overTitleB: "façon de vivre.",
    overBody: "Une seule app, toutes vos cartes. Vos cryptos, prêtes à dépenser en quelques secondes.",
  },
  story: {
    ariaLabel: "Qui sommes-nous",
    headA: "ON FAIT BOUGER",
    headB: "L’ARGENT",
    para: "Nous pensons que l’argent devrait circuler aussi librement que vous. C’est pour cela que nous avons créé SPay : une app simple pour recharger en crypto en quelques minutes et dépenser partout où Visa est accepté. Pas de file d’attente à la banque, pas de délai, juste votre argent qui travaille pour vous.",
    tag: "Crypto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "Nos valeurs",
    items: [
      { title: "Simple", body: "L’argent devrait être facile. Une seule app pour toutes vos cartes, sans jargon, pour démarrer en quelques minutes." },
      { title: "Sécurisé", body: "Connexion en deux étapes, gel instantané de la carte et alerte à chaque paiement : vous gardez le contrôle." },
      { title: "Sans frontières", body: "Vos cryptos fonctionnent partout où Visa est accepté, chez vous comme à l’autre bout du monde." },
      { title: "Transparent", body: "Des offres claires, des tarifs clairs, et chaque paiement suivi dans votre relevé." },
    ],
  },
  life: {
    ariaLabel: "Pensé pour le quotidien",
    titleA: "Pensé pour",
    titleB: "le quotidien",
    items: [
      { title: "Paiement sans contact en magasin", body: "Utilisez Apple Pay ou Google Pay sur n’importe quel terminal sans contact." },
      { title: "Séances de shopping", body: "De vos marques préférées aux dernières nouveautés." },
      { title: "L’essentiel du quotidien", body: "Prenez-le en rayon et payez-le en crypto." },
      { title: "Cafés et restaurants", body: "Les petites dépenses du quotidien, réglées en quelques secondes." },
      { title: "Courses fraîches", body: "Les courses de la semaine, réglées d’un simple geste." },
      { title: "En ligne et à l’étranger", body: "Abonnements, voyages et achats partout où Visa est accepté." },
    ],
  },
  world: {
    ariaLabel: "SPay fonctionne dans le monde entier",
    titleA: "Où que vous soyez,",
    titleB: "SPay fonctionne.",
    body: "Payez en magasin et en ligne partout où Visa est accepté, chez vous comme à l’autre bout du monde.",
    chipBefore: "Fonctionne",
    chipAfter: "",
    places: {
      ae: "aux Émirats arabes unis", pk: "au Pakistan", sa: "en Arabie saoudite", gb: "au Royaume-Uni", us: "aux États-Unis", fr: "en France", de: "en Allemagne",
      it: "en Italie", es: "en Espagne", jp: "au Japon", sg: "à Singapour", qa: "au Qatar", eg: "en Égypte", ca: "au Canada",
      au: "en Australie", br: "au Brésil", th: "en Thaïlande", my: "en Malaisie", ch: "en Suisse", nl: "aux Pays-Bas",
      za: "en Afrique du Sud", mx: "au Mexique", kr: "en Corée du Sud", ma: "au Maroc", om: "à Oman", kw: "au Koweït",
      bh: "à Bahreïn", jo: "en Jordanie",
    },
  },
};

export default about;
