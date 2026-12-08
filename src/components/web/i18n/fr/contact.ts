import type { WebDict } from "..";

const contact: WebDict["contact"] = {
  hero: {
    ariaLabel: "Contacter SPay",
    line1: "On vous répond,",
    line2: "vite.",
    overTitleA: "Une vraie aide,",
    overTitleB: "quand vous en avez besoin.",
    overBody: "Discutez avec notre assistant IA, demandez un conseiller à tout moment ou joignez l’équipe par e-mail et par téléphone. Les problèmes de carte et de fraude sont toujours traités en priorité.",
  },
  direct: {
    title: "Contactez directement l’équipe",
    email: {
      label: "Assistance par e-mail",
      body: "Pour toute question sur votre compte, votre carte ou vos transactions. Réponse sous 24 heures les jours ouvrés.",
    },
    phone: {
      label: "Assistance téléphonique",
      body: "Parlez à un conseiller pour un problème urgent de carte ou de fraude. Disponible pendant les horaires d’assistance.",
    },
    hours: {
      label: "Horaires d’assistance",
      days: "Lun. – ven.",
      timeA: "9 h – 18 h (heure du Golfe, GST).",
      timeB: "Fermé les jours fériés aux Émirats arabes unis.",
    },
  },
  app: {
    title: "L’assistance dans l’app",
    body: "Le chat en direct se trouve dans le coin inférieur de chaque écran de l’app SPay. Commencez avec l’assistant et passez la main à un conseiller dès que vous le souhaitez.",
    assistant: {
      title: "Assistant IA",
      when: "Immédiat, 24h/24, 7j/7",
      body: "Posez vos questions sur votre solde, vos plafonds, les frais ou un paiement refusé. L’assistant répond dans l’app et vous guide pas à pas pour régler le problème.",
    },
    human: {
      title: "Parler à un conseiller",
      when: "Lun. – ven., horaires d’assistance",
      body: "L’assistant n’a pas résolu votre problème ? Demandez un conseiller dans la même fenêtre de chat. Votre historique est conservé, vous n’avez rien à répéter.",
    },
    urgent: {
      title: "Problème urgent avec la carte",
      when: "Gelez d’abord, puis appelez",
      bodyA: "Gelez immédiatement la carte dans l’app, puis appelez le",
      bodyB: "pour que nous examinions les transactions avec vous.",
    },
  },
};

export default contact;
