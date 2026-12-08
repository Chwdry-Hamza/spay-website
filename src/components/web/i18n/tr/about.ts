import type { WebDict } from "..";

const about: WebDict["about"] = {
  hero: {
    ariaLabel: "SPay hakkında",
    line1: "Gerçekten",
    line2Em: "harcayabileceğin",
    line2: "kripto.",
    overTitleA: "Bugünkü yaşam",
    overTitleB: "tarzına göre tasarlandı.",
    overBody: "Tek uygulama, tüm kartların. Kriptonu saniyeler içinde harcamaya hazır hale getir.",
  },
  story: {
    ariaLabel: "Biraz bizden",
    headA: "PARAYI",
    headB: "TAŞIYORUZ",
    para: "Paranın da senin kadar özgürce hareket etmesi gerektiğine inanıyoruz. SPay’i bu yüzden kurduk: dakikalar içinde kriptoyla bakiye yükleyip Visa’nın geçtiği her yerde harcayabileceğin tek ve sade bir uygulama. Banka kuyruğu yok, bekleme yok; sadece senin için çalışan paran var.",
    tag: "Kripto × Visa",
    tagWord: "Visa",
  },
  values: {
    title: "Neyi savunuyoruz",
    items: [
      { title: "Sade", body: "Para kolay olmalı. Tüm kartların için tek uygulama, karmaşık terim yok; herkes dakikalar içinde başlayabilir." },
      { title: "Güvenli", body: "İki adımlı giriş, anında kart dondurma ve her ödeme için bildirim ile kontrol hep sende." },
      { title: "Sınırsız", body: "Kriptonu Visa’nın geçtiği her yerde kullan; ister evinin yakınında, ister dünyanın öbür ucunda." },
      { title: "Şeffaf", body: "Net planlar, net fiyatlar ve hesap dökümünde takip edilen her ödeme." },
    ],
  },
  life: {
    ariaLabel: "Günlük hayat için tasarlandı",
    titleA: "Günlük hayat",
    titleB: "için tasarlandı",
    items: [
      { title: "Mağazada temassız öde", body: "Her temassız terminalde Apple Pay veya Google Pay kullan." },
      { title: "Alışveriş keyfi", body: "Sevdiğin markalardan en yeni koleksiyonlara kadar." },
      { title: "Günlük ihtiyaçlar", body: "Raftan al, kriptoyla öde." },
      { title: "Kahve ve yemek", body: "Küçük günlük ödemeler, saniyeler içinde tamam." },
      { title: "Taze market alışverişi", body: "Haftalık alışveriş tek dokunuşla halloldu." },
      { title: "İnternette ve yurt dışında", body: "Visa’nın geçtiği her yerde abonelikler, seyahat ve alışveriş." },
    ],
  },
  world: {
    ariaLabel: "SPay dünyanın her yerinde çalışır",
    titleA: "Nerede olursan ol,",
    titleB: "SPay çalışır.",
    body: "Visa’nın geçtiği her yerde mağazada ve internette öde; ister evinin yakınında, ister dünyanın öbür ucunda.",
    chipBefore: "",
    chipAfter: "geçerli",
    places: {
      ae: "BAE’de", pk: "Pakistan’da", sa: "Suudi Arabistan’da", gb: "Birleşik Krallık’ta", us: "ABD’de", fr: "Fransa’da", de: "Almanya’da",
      it: "İtalya’da", es: "İspanya’da", jp: "Japonya’da", sg: "Singapur’da", qa: "Katar’da", eg: "Mısır’da", ca: "Kanada’da",
      au: "Avustralya’da", br: "Brezilya’da", th: "Tayland’da", my: "Malezya’da", ch: "İsviçre’de", nl: "Hollanda’da",
      za: "Güney Afrika’da", mx: "Meksika’da", kr: "Güney Kore’de", ma: "Fas’ta", om: "Umman’da", kw: "Kuveyt’te",
      bh: "Bahreyn’de", jo: "Ürdün’de",
    },
  },
};

export default about;
