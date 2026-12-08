import type { WebDict } from "..";

const home: WebDict["home"] = {
  hero: {
    sectionLabel: "SPay — kriptonu nakit gibi harca",
    bgLabel: "Parlak mavi gökyüzü altında telefonla konuşan gülümseyen genç adam",
    title: "Kriptonu nakit gibi harca.",
    outroTitle: "Yükle. Dokun. Bitti.",
    outroLead: "Kripto yükle, dolarla öde ve tüm ödemelerini tek yerden gör.",
    coffee: "Kahve",
    groceries: "Market",
    balanceLabel: "USD bakiye",
    wallet: "Cüzdan",
    secure: "Güvenli",
  },
  oneApp: {
    sectionLabel: "Tüm paran tek uygulamada",
    photoAlts: [
      "Kart okuyucuya dokundurulan telefon",
      "Askılıktan gömlek seçen bir müşteri",
      "Alışveriş poşetleri taşıyan kadın",
      "Renkli bir duvar resminin önünde alışveriş poşetleriyle dans eden kadın",
      "Vitrine bakan çocuk",
    ],
    titleA: "Tüm paran",
    titleB: "tek uygulamada.",
    lead: "Harca, gönder, biriktir. Her yerde.",
  },
  appCard: {
    sectionLabel: "SPay uygulamasında kartın",
    titleA: "Aboneliklerini",
    titleB: "kolayca öde.",
    phoneLabel: "Dondurma, ayarlar ve son işlemlerle Kartım ekranını gösteren SPay uygulaması",
    lead: "Tek dokunuşla dondur, her ödemeyi anında gör ve Google Wallet ile öde.",
    appCta: "Uygulamayı indir",
    cardLabel: "SPay kartı",
    cardTitle: "Her şeyi yapan kart",
    cardAlt: "Turkuaz renkli SPay Visa fiziksel kart",
    cardBody: "Visa’nın geçtiği her yerde mağazada ve internette öde. USDT veya USDC ile yükle, Google Wallet’a ekle ve dokunarak öde.",
    cardCta: "Kartını al",
  },
  virtualCards: {
    sectionLabel: "Sanal kartlar",
    title: "Her alışverişe uygun sanal kartlar",
  },
  pillars: {
    sectionLabel: "SPay ile yükle, sakla ve harca",
    panels: [
      {
        name: "Yükle",
        imageLabel: "Kripto paralar taşıyan turkuaz şerit",
        label: "YÜKLE",
        title: "Kartına dakikalar içinde kriptoyla bakiye yükle.",
        points: [
          "Tron veya Ethereum ağında USDT yatır",
          "Otomatik olarak USDC’ye çevrilir",
          "Sana özel yatırma adresi",
          "Yaklaşık 2 dakikada harcamaya hazır",
        ],
      },
      {
        name: "Sakla",
        imageLabel: "Koyu arka planda cam kalkan",
        label: "SAKLA",
        title: "Paran güvende, kontrol sende.",
        points: [
          "İki adımlı güvenlik",
          "Kartını istediğin an dondur",
          "Tek dokunuşla hesap dökümü",
          "Kendi cüzdanına çekim",
        ],
      },
      {
        name: "Harca",
        imageLabel: "Turkuaz sahnenin üzerinde süzülen SPay Visa kart",
        label: "HARCA",
        title: "Kriptonu günlük harcamalara dönüştür.",
        points: [
          "Sanal ve fiziksel Visa kartlar",
          "Apple Pay ve Google Pay",
          "İnternette ve mağazada alışveriş",
          "USDT veya USDC ile yükleme",
        ],
      },
    ],
  },
  insideApp: {
    sectionLabel: "SPay uygulama ekranları",
    title: "Uygulamanın içi",
    screenAltPrefix: "SPay uygulaması:",
    screens: [
      { title: "Paran bir bakışta", body: "Bakiyeni gör, para yatır ve ödüllere geç; hepsi tek bir sade ana ekranda." },
      { title: "Her SPay kullanıcısına gönder", body: "Arkadaşlarına SPay UID’leri veya e-postalarıyla anında ödeme yap. Banka bilgisi gerekmez." },
      { title: "Her şeyden haberdar ol", body: "Her giriş, ödeme ve hesap değişikliğinde anında bildirim al." },
      { title: "İki adımlı güvenlik", body: "Hesabını bir doğrulama uygulaması, SMS veya telefon aramasıyla koru." },
      { title: "Saniyeler içinde çek", body: "USDC’yi SPay kartından Base ağındaki harici bir cüzdana aktar." },
      { title: "Arkadaşını davet et, puan kazan", body: "Kodunu paylaş; arkadaşların doğrulama yapıp para yatırdığında SPay Puanı kazan." },
      { title: "İhtiyacın olduğunda yardım", body: "Kartın, KYC veya para yatırma hakkında SPay Asistanı’na sor ya da istediğin an bir temsilciyle konuş." },
      { title: "Kendi para biriminde gör", body: "Bakiyeni AED, USD veya en iyi bildiğin para biriminde görüntüle." },
      { title: "Tek dokunuşla hesap dökümü", body: "Giren ve çıkan parayı takip et, dökümünü PDF olarak indir ya da e-postayla gönder." },
      { title: "Senin dilini konuşur", body: "SPay’i Türkçe, İngilizce, Arapça, Urduca, Almanca ve daha birçok dilde kullan." },
    ],
  },
  plans: {
    sectionLabel: "SPay kart planları",
    titleA: "Sana uygun",
    titleB: "kartı seç",
    feeLabel: "tek seferlik ücret",
    popular: "En popüler",
    cards: [
      {
        name: "Platinum",
        features: [
          "Sanal Visa kart • Apple ve Google Pay",
          "$10,000 tutarına kadar Satın Alma Koruması",
          "$10,000 tutarına kadar Uzatılmış Garanti",
          "$2,000 tutarına kadar Fiyat Koruması",
          "Araç Kiralama Sigortası (dünya çapında)",
          "7/24 özel destek ve Visa Avantajlar Portalı",
        ],
      },
      {
        name: "Signature",
        features: [
          "Platinum’daki her şey",
          "Visa Concierge hizmeti",
          "Visa Luxury Hotel Collection",
          "Havalimanı salonu erişimi (Visa Airport Companion)",
          "Daha yüksek harcama limitleri",
        ],
      },
      {
        name: "Infinite",
        features: [
          "Signature’daki her şey",
          "$1,500,000 tutarına kadar Seyahat Kaza Sigortası",
          "Bagaj gecikmesi ve kayıp bagaj güvencesi",
          "Öncelikli 7/24 concierge",
          "En yüksek koruma limitleri (Satın alma $20k • Garanti $25k)",
          "Infinite’e özel ayrıcalıklar",
        ],
      },
    ],
  },
};

export default home;
