import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "بطاقات SPay",
    line1: "بطاقات تُنفق",
    line2: "عملاتك",
    line2Em: "الرقمية.",
    overTitleA: "المس، ادفع،",
    overTitleB: "انتهى.",
    overBody: "استخدم بطاقة SPay في المتاجر وعبر الإنترنت أو مع Apple Pay و Google Pay.",
  },
  wallet: {
    ariaLabel: "ادفع عبر Apple Pay و Google Wallet",
    titleA: "ادفع بلمسة",
    titleB: "من",
    titleEm: "هاتفك.",
    body: "أضف أي بطاقة SPay افتراضية إلى Apple Pay أو Google Wallet وادفع في المتاجر بلمسة واحدة. دون الحاجة إلى بطاقة بلاستيكية.",
    captions: [
      "قرّب هاتفك من أي جهاز دفع لاتلامسي.",
      "تتم عملية الدفع في ثوانٍ، مباشرة من تطبيق المحفظة.",
    ],
  },
  oneTimeFee: "رسوم لمرة واحدة",
  platinum: {
    ariaLabel: "بطاقة SPay Visa Platinum الافتراضية",
    title: "Platinum",
    body: "البطاقة الافتراضية للاستخدام اليومي، تصدر خلال دقائق وجاهزة للإنفاق بالدولار الأمريكي.",
    perks: [
      "جاهزة لـ Apple Pay و Google Pay",
      "حماية المشتريات حتى {amount}",
      "ضمان ممتد حتى {amount}",
    ],
    imgAlt: "بطاقة SPay Visa Platinum الافتراضية",
  },
  signature: {
    ariaLabel: "بطاقة SPay Visa Signature الافتراضية",
    title: "Signature",
    body: "مزايا السفر وأسلوب الحياة، إضافةً إلى كل ما تقدمه Platinum.",
    perks: [
      "خدمة Visa Concierge",
      "دخول صالات المطارات مع Visa Airport Companion",
      "مجموعة Visa Luxury Hotel Collection",
    ],
    imgAlt: "بطاقة SPay Visa Signature الافتراضية",
  },
  infinite: {
    ariaLabel: "بطاقة SPay Visa Infinite الافتراضية",
    title: "Infinite",
    body: "أعلى حدود الحماية وخدمة الأولوية التي يقدمها SPay.",
    perks: [
      "تأمين حوادث السفر حتى {amount}",
      "تغطية تأخر الأمتعة وفقدانها",
      "خدمة كونسيرج ذات أولوية على مدار الساعة",
    ],
    imgAlt: "بطاقة SPay Visa Infinite الافتراضية",
  },
  physical: {
    ariaLabel: "بطاقة SPay الفعلية",
    imgAlt: "بطاقة SPay Visa الفعلية",
    title: "البطاقة الفعلية",
    body: "رصيد SPay نفسه في بطاقة بلاستيكية. ادفع بلمسة في المتاجر، واسحب من أجهزة الصراف، واحتفظ ببطاقة معك حين تنفد بطارية هاتفك.",
    perks: [
      "الدفع بلمسة في المتاجر والسحب من أجهزة الصراف",
      "مقبولة حول العالم أينما تُقبل Visa",
      "تصلك إلى عنوانك، فعّلها عند الاستلام",
    ],
  },
};

export default card;
