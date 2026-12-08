import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "SPay کارڈز",
    line1: "آپ کا کرپٹو",
    line2: "خرچ کرنے والے",
    line2Em: "کارڈز۔",
    overTitleA: "ٹیپ کریں، ادا کریں،",
    overTitleB: "ہو گیا۔",
    overBody: "اپنا SPay کارڈ دکانوں میں، آن لائن، یا Apple Pay اور Google Pay کے ساتھ استعمال کریں۔",
  },
  wallet: {
    ariaLabel: "Apple Pay اور Google Wallet سے ادائیگی کریں",
    titleA: "اپنے فون سے",
    titleB: "ٹیپ کر کے",
    titleEm: "ادائیگی کریں۔",
    body: "کوئی بھی SPay ورچوئل کارڈ Apple Pay یا Google Wallet میں شامل کریں اور دکانوں میں ایک ٹیپ سے ادائیگی کریں۔ پلاسٹک کارڈ کی ضرورت نہیں۔",
    captions: [
      "اپنا فون کسی بھی کانٹیکٹ لیس ٹرمینل پر لگائیں۔",
      "سیکنڈوں میں ادائیگی مکمل، سیدھا آپ کی والٹ ایپ سے۔",
    ],
  },
  oneTimeFee: "ایک بار کی فیس",
  platinum: {
    ariaLabel: "SPay Visa Platinum ورچوئل کارڈ",
    title: "Platinum",
    body: "روزمرہ کا ورچوئل کارڈ، منٹوں میں جاری اور امریکی ڈالر میں خرچ کے لیے تیار۔",
    perks: [
      "Apple Pay اور Google Pay کے لیے تیار",
      "{amount} تک پرچیز پروٹیکشن",
      "{amount} تک ایکسٹینڈڈ وارنٹی",
    ],
    imgAlt: "SPay Visa Platinum ورچوئل کارڈ",
  },
  signature: {
    ariaLabel: "SPay Visa Signature ورچوئل کارڈ",
    title: "Signature",
    body: "Platinum کی ہر سہولت کے ساتھ سفر اور لائف اسٹائل کے اضافی فوائد۔",
    perks: [
      "Visa Concierge سروس",
      "Visa Airport Companion کے ساتھ ایئرپورٹ لاؤنج تک رسائی",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "SPay Visa Signature ورچوئل کارڈ",
  },
  infinite: {
    ariaLabel: "SPay Visa Infinite ورچوئل کارڈ",
    title: "Infinite",
    body: "SPay کی سب سے زیادہ تحفظ کی حدیں اور ترجیحی سروس۔",
    perks: [
      "{amount} تک ٹریول ایکسیڈنٹ انشورنس",
      "سامان کی تاخیر اور گمشدگی کا کور",
      "ترجیحی 24/7 کنسیئرج",
    ],
    imgAlt: "SPay Visa Infinite ورچوئل کارڈ",
  },
  physical: {
    ariaLabel: "SPay فزیکل کارڈ",
    imgAlt: "SPay فزیکل Visa کارڈ",
    title: "فزیکل کارڈ",
    body: "وہی SPay بیلنس، پلاسٹک کارڈ میں۔ دکانوں میں ٹیپ کریں، ATM سے رقم نکالیں، اور فون کی بیٹری ختم ہو جائے تو بھی کارڈ پاس رکھیں۔",
    perks: [
      "دکانوں میں ٹیپ سے ادائیگی اور ATM سے رقم نکالنا",
      "دنیا بھر میں جہاں Visa قبول ہو",
      "آپ کے پتے پر ڈیلیوری، ملتے ہی ایکٹیویٹ کریں",
    ],
  },
};

export default card;
