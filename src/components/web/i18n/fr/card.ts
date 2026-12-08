import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "Cartes SPay",
    line1: "Des cartes qui dépensent",
    line2: "vos",
    line2Em: "cryptos.",
    overTitleA: "Approchez, payez,",
    overTitleB: "c’est fait.",
    overBody: "Utilisez votre carte SPay en magasin, en ligne ou avec Apple Pay et Google Pay.",
  },
  wallet: {
    ariaLabel: "Payer avec Apple Pay et Google Wallet",
    titleA: "Payez sans contact",
    titleB: "avec votre",
    titleEm: "téléphone.",
    body: "Ajoutez n’importe quelle carte virtuelle SPay à Apple Pay ou Google Wallet et payez en magasin d’un simple geste. Pas besoin de carte physique.",
    captions: [
      "Approchez votre téléphone de n’importe quel terminal sans contact.",
      "Paiement validé en quelques secondes, directement depuis votre app de portefeuille.",
    ],
  },
  oneTimeFee: "frais uniques",
  platinum: {
    ariaLabel: "Carte virtuelle SPay Visa Platinum",
    title: "Platinum",
    body: "La carte virtuelle du quotidien, émise en quelques minutes et prête à dépenser en dollars américains.",
    perks: [
      "Compatible Apple Pay et Google Pay",
      "Protection des achats jusqu’à {amount}",
      "Extension de garantie jusqu’à {amount}",
    ],
    imgAlt: "Carte virtuelle SPay Visa Platinum",
  },
  signature: {
    ariaLabel: "Carte virtuelle SPay Visa Signature",
    title: "Signature",
    body: "Des avantages voyage et art de vivre, en plus de tout ce qu’offre Platinum.",
    perks: [
      "Service Visa Concierge",
      "Accès aux salons d’aéroport avec Visa Airport Companion",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "Carte virtuelle SPay Visa Signature",
  },
  infinite: {
    ariaLabel: "Carte virtuelle SPay Visa Infinite",
    title: "Infinite",
    body: "Les plafonds de protection les plus élevés et le service prioritaire de SPay.",
    perks: [
      "Assurance accidents de voyage jusqu’à {amount}",
      "Couverture retard et perte de bagages",
      "Conciergerie prioritaire 24h/24, 7j/7",
    ],
    imgAlt: "Carte virtuelle SPay Visa Infinite",
  },
  physical: {
    ariaLabel: "Carte physique SPay",
    imgAlt: "Carte Visa physique SPay",
    title: "Carte physique",
    body: "Le même solde SPay, en version physique. Payez sans contact en magasin, retirez aux distributeurs et gardez une carte sur vous quand votre téléphone n’a plus de batterie.",
    perks: [
      "Paiement sans contact en magasin et retraits aux distributeurs",
      "Acceptée dans le monde entier, partout où Visa l’est",
      "Livrée à votre adresse, à activer dès réception",
    ],
  },
};

export default card;
