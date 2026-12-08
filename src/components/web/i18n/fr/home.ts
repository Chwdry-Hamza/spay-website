import type { WebDict } from "..";

const home: WebDict["home"] = {
  hero: {
    sectionLabel: "SPay — dépensez vos cryptos comme du cash",
    bgLabel: "Jeune homme souriant au téléphone sous un ciel bleu éclatant",
    title: "Dépensez vos cryptos comme du cash.",
    outroTitle: "Rechargez. Payez. C’est fait.",
    outroLead: "Ajoutez des cryptos, payez en dollars et suivez chaque paiement au même endroit.",
    coffee: "Café",
    groceries: "Courses",
    balanceLabel: "Solde en USD",
    wallet: "Portefeuille",
    secure: "Sécurisé",
  },
  oneApp: {
    sectionLabel: "Tout votre argent dans une seule app",
    photoAlts: [
      "Téléphone posé sur un terminal de paiement",
      "Cliente choisissant une chemise sur un portant",
      "Femme portant des sacs de shopping",
      "Femme dansant avec des sacs de shopping devant une fresque colorée",
      "Enfant regardant une vitrine",
    ],
    titleA: "Tout votre argent",
    titleB: "dans une seule app.",
    lead: "Dépensez, envoyez, épargnez. Partout.",
  },
  appCard: {
    sectionLabel: "Votre carte dans l’app SPay",
    titleA: "Payez vos",
    titleB: "abonnements.",
    phoneLabel: "App SPay affichant Ma carte avec le gel, les réglages et l’activité récente",
    lead: "Gelez-la en un geste, suivez chaque paiement en temps réel et payez avec Google Wallet.",
    appCta: "Obtenir l’app",
    cardLabel: "La carte SPay",
    cardTitle: "La carte qui fait tout",
    cardAlt: "Carte physique Visa SPay couleur bleu canard",
    cardBody: "Payez en magasin et en ligne partout où Visa est accepté. Rechargez en USDT ou en USDC, ajoutez-la à Google Wallet et payez sans contact.",
    cardCta: "Obtenir ma carte",
  },
  virtualCards: {
    sectionLabel: "Cartes virtuelles",
    title: "Des cartes virtuelles pour chaque achat",
  },
  pillars: {
    sectionLabel: "Rechargez, conservez et dépensez avec SPay",
    panels: [
      {
        name: "Recharger",
        imageLabel: "Ruban bleu canard transportant des pièces crypto",
        label: "RECHARGER",
        title: "Alimentez votre carte en crypto en quelques minutes.",
        points: [
          "Déposez des USDT sur Tron ou Ethereum",
          "Conversion automatique en USDC",
          "Votre propre adresse de dépôt",
          "Prêt à dépenser en 2 minutes environ",
        ],
      },
      {
        name: "Conserver",
        imageLabel: "Bouclier en verre sur fond sombre",
        label: "CONSERVER",
        title: "Votre argent en sécurité, et toujours sous votre contrôle.",
        points: [
          "Authentification à deux facteurs",
          "Gel de la carte à tout moment",
          "Relevés en un geste",
          "Retrait vers votre propre portefeuille",
        ],
      },
      {
        name: "Dépenser",
        imageLabel: "Carte Visa SPay flottant au-dessus d’une scène bleu canard",
        label: "DÉPENSER",
        title: "Faites de vos cryptos l’argent du quotidien.",
        points: [
          "Cartes Visa virtuelles et physique",
          "Apple Pay et Google Pay",
          "Achats en ligne et en magasin",
          "Recharge en USDT ou en USDC",
        ],
      },
    ],
  },
  insideApp: {
    sectionLabel: "Écrans de l’app SPay",
    title: "Dans l’app",
    screenAltPrefix: "App SPay :",
    screens: [
      { title: "Votre argent en un coup d’œil", body: "Consultez votre solde, faites un dépôt et accédez à vos récompenses depuis un seul écran d’accueil." },
      { title: "Envoyez à tout utilisateur SPay", body: "Payez vos amis instantanément avec leur UID SPay ou leur e-mail. Aucune coordonnée bancaire nécessaire." },
      { title: "Restez informé", body: "Recevez une alerte à chaque connexion, paiement ou modification du compte, dès qu’elle a lieu." },
      { title: "Sécurité en deux étapes", body: "Protégez votre compte avec une app d’authentification, un SMS ou un appel téléphonique." },
      { title: "Retirez en quelques secondes", body: "Transférez des USDC de votre carte SPay vers un portefeuille externe sur le réseau Base." },
      { title: "Parrainez, gagnez des points", body: "Partagez votre code et gagnez des SPay Points quand vos amis valident leur identité et font un dépôt." },
      { title: "De l’aide quand vous en avez besoin", body: "Interrogez l’assistant SPay sur votre carte, le KYC ou vos dépôts, ou parlez à un conseiller à tout moment." },
      { title: "Dans votre devise", body: "Affichez votre solde en AED, en USD ou dans la devise qui vous parle le plus." },
      { title: "Relevés en un geste", body: "Suivez vos entrées et sorties d’argent, puis téléchargez votre relevé en PDF ou recevez-le par e-mail." },
      { title: "Parle votre langue", body: "Utilisez SPay en anglais, arabe, ourdou, turc, allemand et bien d’autres langues." },
    ],
  },
  plans: {
    sectionLabel: "Offres de cartes SPay",
    titleA: "Choisissez la carte",
    titleB: "qui vous ressemble",
    feeLabel: "frais uniques",
    popular: "La plus choisie",
    cards: [
      {
        name: "Platinum",
        features: [
          "Carte Visa virtuelle • Apple Pay et Google Pay",
          "Protection des achats jusqu’à $10,000",
          "Extension de garantie jusqu’à $10,000",
          "Garantie du meilleur prix jusqu’à $2,000",
          "Assurance location de véhicule (monde entier)",
          "Assistance exclusive 24h/24, 7j/7 et portail Visa Benefits",
        ],
      },
      {
        name: "Signature",
        features: [
          "Tous les avantages Platinum",
          "Service Visa Concierge",
          "Visa Luxury Hotel Collection",
          "Accès aux salons d’aéroport (Visa Airport Companion)",
          "Plafonds de dépenses plus élevés",
        ],
      },
      {
        name: "Infinite",
        features: [
          "Tous les avantages Signature",
          "Assurance accidents de voyage jusqu’à $1,500,000",
          "Couverture retard et perte de bagages",
          "Conciergerie prioritaire 24h/24, 7j/7",
          "Plafonds de protection les plus élevés (achats $20k • garantie $25k)",
          "Privilèges exclusifs Infinite",
        ],
      },
    ],
  },
};

export default home;
