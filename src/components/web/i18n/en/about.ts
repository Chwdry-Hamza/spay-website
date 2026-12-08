const about = {
  hero: {
    ariaLabel: "About SPay",
    line1: "Crypto you can",
    line2Em: "actually",
    line2: "spend.",
    overTitleA: "Built for the way",
    overTitleB: "you live now.",
    overBody: "One app, all your cards. Your crypto, ready to spend in seconds.",
  },
  story: {
    ariaLabel: "A bit about us",
    headA: "WE MOVE",
    headB: "MONEY",
    para: "We believe money should move as freely as you do. That’s why we built SPay: one simple app to top up with crypto in minutes and spend it anywhere Visa is accepted. No bank queues, no waiting, just your money working for you.",
    /** The pop-up tag sits on the first word of `para` that contains `tagWord`. */
    tag: "Crypto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "What we stand for",
    items: [
      { title: "Simple", body: "Money should be easy. One app for all your cards and no jargon, so anyone can start in minutes." },
      { title: "Secure", body: "Two-step sign in, instant card freeze and an alert for every payment keep you in control." },
      { title: "Borderless", body: "Your crypto works anywhere Visa is accepted, at home or on the other side of the world." },
      { title: "Transparent", body: "Clear plans and clear pricing, with every payment tracked in your statement." },
    ],
  },
  life: {
    ariaLabel: "Made for everyday life",
    titleA: "Made for",
    titleB: "everyday life",
    items: [
      { title: "Tap to pay in stores", body: "Use Apple Pay or Google Pay at any contactless terminal." },
      { title: "Shopping sprees", body: "From your favourite brands to the latest drops." },
      { title: "Everyday essentials", body: "Pick it off the shelf and pay for it with crypto." },
      { title: "Coffee and dining", body: "Small daily payments, settled in seconds." },
      { title: "Fresh groceries", body: "The weekly shop, sorted with one tap." },
      { title: "Online and abroad", body: "Subscriptions, travel and shopping anywhere Visa is accepted." },
    ],
  },
  world: {
    ariaLabel: "SPay works worldwide",
    titleA: "Wherever you are,",
    titleB: "SPay works.",
    body: "Pay in shops and online anywhere Visa is accepted, at home or on the other side of the world.",
    /** "Works in {place}"; either side may be empty in languages that order it differently. */
    chipBefore: "Works in",
    chipAfter: "",
    /** Country names the chip cycles through, keyed by flag code. */
    places: {
      ae: "the UAE", pk: "Pakistan", sa: "Saudi Arabia", gb: "the UK", us: "the USA", fr: "France", de: "Germany",
      it: "Italy", es: "Spain", jp: "Japan", sg: "Singapore", qa: "Qatar", eg: "Egypt", ca: "Canada",
      au: "Australia", br: "Brazil", th: "Thailand", my: "Malaysia", ch: "Switzerland", nl: "the Netherlands",
      za: "South Africa", mx: "Mexico", kr: "South Korea", ma: "Morocco", om: "Oman", kw: "Kuwait",
      bh: "Bahrain", jo: "Jordan",
    },
  },
};

export default about;
