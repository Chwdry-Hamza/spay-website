const contact = {
  hero: {
    ariaLabel: "Contact SPay",
    line1: "We answer,",
    line2: "fast.",
    overTitleA: "Real help,",
    overTitleB: "whenever you need it.",
    overBody: "Chat with our AI assistant, ask for a human agent any time, or reach the team by email and phone. Card and fraud issues always jump the queue.",
  },
  direct: {
    title: "Reach the team directly",
    email: {
      label: "Email support",
      body: "For account, card, and transaction issues. Replies within 24 hours on business days.",
    },
    phone: {
      label: "Phone support",
      body: "Speak to a live agent for urgent card or fraud issues. Available during support hours.",
    },
    hours: {
      label: "Support hours",
      days: "Mon – Fri",
      timeA: "9:00 AM – 6:00 PM GST.",
      timeB: "Closed on UAE public holidays.",
    },
  },
  app: {
    title: "Support in the app",
    body: "Live chat sits in the bottom corner of every screen in the SPay app. Start with the assistant, hand over to a person whenever you need to.",
    assistant: {
      title: "AI assistant",
      when: "Instant, 24/7",
      body: "Ask about balances, limits, fees or a declined payment. The assistant answers inside the app and can walk you through fixes step by step.",
    },
    human: {
      title: "Talk to a human",
      when: "Mon – Fri, support hours",
      body: "Not resolved by the assistant? Ask for an agent in the same chat window. Your history carries over, so nothing needs repeating.",
    },
    urgent: {
      title: "Urgent card issues",
      when: "Freeze first, then call",
      /** The phone number link sits between `bodyA` and `bodyB`. */
      bodyA: "Freeze the card in the app immediately, then call",
      bodyB: "so we can review the transactions with you.",
    },
  },
};

export default contact;
