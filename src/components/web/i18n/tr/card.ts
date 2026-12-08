import type { WebDict } from "..";

const card: WebDict["card"] = {
  hero: {
    ariaLabel: "SPay kartları",
    line1: "Kriptonu",
    line2: "harcayan",
    line2Em: "kartlar.",
    overTitleA: "Dokun, öde,",
    overTitleB: "bitti.",
    overBody: "SPay kartını mağazada, internette ya da Apple Pay ve Google Pay ile kullan.",
  },
  wallet: {
    ariaLabel: "Apple Pay ve Google Wallet ile öde",
    titleA: "Telefonunla",
    titleB: "dokunarak",
    titleEm: "öde.",
    body: "Herhangi bir SPay sanal kartını Apple Pay veya Google Wallet’a ekle ve mağazada tek dokunuşla öde. Plastik karta gerek yok.",
    captions: [
      "Telefonunu herhangi bir temassız terminale yaklaştır.",
      "Ödeme saniyeler içinde, doğrudan cüzdan uygulamandan tamam.",
    ],
  },
  oneTimeFee: "tek seferlik ücret",
  platinum: {
    ariaLabel: "SPay Visa Platinum sanal kart",
    title: "Platinum",
    body: "Dakikalar içinde çıkarılan, ABD doları ile harcamaya hazır günlük sanal kart.",
    perks: [
      "Apple Pay ve Google Pay ile uyumlu",
      "{amount} tutarına kadar Satın Alma Koruması",
      "{amount} tutarına kadar Uzatılmış Garanti",
    ],
    imgAlt: "SPay Visa Platinum sanal kart",
  },
  signature: {
    ariaLabel: "SPay Visa Signature sanal kart",
    title: "Signature",
    body: "Platinum’un sunduğu her şeye ek olarak seyahat ve yaşam tarzı avantajları.",
    perks: [
      "Visa Concierge hizmeti",
      "Visa Airport Companion ile havalimanı salonu erişimi",
      "Visa Luxury Hotel Collection",
    ],
    imgAlt: "SPay Visa Signature sanal kart",
  },
  infinite: {
    ariaLabel: "SPay Visa Infinite sanal kart",
    title: "Infinite",
    body: "SPay’in sunduğu en yüksek koruma limitleri ve öncelikli hizmet.",
    perks: [
      "{amount} tutarına kadar Seyahat Kaza Sigortası",
      "Bagaj gecikmesi ve kayıp bagaj güvencesi",
      "Öncelikli 7/24 concierge",
    ],
    imgAlt: "SPay Visa Infinite sanal kart",
  },
  physical: {
    ariaLabel: "SPay fiziksel kart",
    imgAlt: "SPay fiziksel Visa kart",
    title: "Fiziksel kart",
    body: "Aynı SPay bakiyesi, bu kez plastikte. Mağazada dokunarak öde, ATM’den para çek; telefonunun şarjı bittiğinde bile yanında bir kartın olsun.",
    perks: [
      "Mağazada temassız ödeme ve ATM’den para çekme",
      "Visa’nın geçtiği her yerde, dünya çapında geçerli",
      "Adresine teslim, geldiğinde etkinleştir",
    ],
  },
};

export default card;
