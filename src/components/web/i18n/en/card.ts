const card = {
  hero: {
    ariaLabel: "SPay cards",
    line1: "Cards that spend",
    line2: "your",
    line2Em: "crypto.",
    overTitleA: "Tap, pay,",
    overTitleB: "done.",
    overBody: "Use your SPay card in stores, online, or with Apple Pay and Google Pay.",
  },
  wallet: {
    ariaLabel: "Pay with Apple Pay and Google Wallet",
    titleA: "Tap to pay",
    titleB: "with your",
    titleEm: "phone.",
    body: "Add any SPay virtual card to Apple Pay or Google Wallet and pay in stores with a single tap. No plastic needed.",
    captions: [
      "Tap your phone at any contactless terminal.",
      "Payment done in seconds, right from your wallet app.",
    ],
  },
  oneTimeFee: "one-time fee",
  /** In `perks`, `{amount}` stands for a figure that stays in the component. */
  platinum: {
    ariaLabel: "SPay Visa Platinum virtual card",
    title: "Platinum",
    body: "The everyday virtual card, issued in minutes and ready to spend in US dollars.",
    perks: [
      "Apple Pay and Google Pay ready",
      "Purchase Protection up to {amount}",
      "Extended Warranty up to {amount}",
    ],
    imgAlt: "SPay Visa Platinum virtual card",
  },
  signature: {
    ariaLabel: "SPay Visa Signature virtual card",
    title: "Signature",
    body: "Travel and lifestyle benefits on top of everything Platinum covers.",
    perks: [
      "Visa Concierge service",
      "Airport lounge access with Visa Airport Companion",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "SPay Visa Signature virtual card",
  },
  infinite: {
    ariaLabel: "SPay Visa Infinite virtual card",
    title: "Infinite",
    body: "The highest protection limits and priority service SPay offers.",
    perks: [
      "Travel Accident Insurance up to {amount}",
      "Baggage delay and lost luggage cover",
      "Priority 24/7 concierge",
    ],
    imgAlt: "SPay Visa Infinite virtual card",
  },
  physical: {
    ariaLabel: "SPay physical card",
    imgAlt: "SPay physical Visa card",
    title: "Physical card",
    body: "The same SPay balance in plastic. Tap in stores, withdraw at ATMs and keep a card on you when your phone runs flat.",
    perks: [
      "Tap to pay in stores and ATM withdrawals",
      "Accepted worldwide wherever Visa is",
      "Delivered to your address, activate on arrival",
    ],
  },
};

export default card;
