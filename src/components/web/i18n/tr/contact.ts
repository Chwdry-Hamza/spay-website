import type { WebDict } from "..";

const contact: WebDict["contact"] = {
  hero: {
    ariaLabel: "SPay ile iletişim",
    line1: "Hızlı",
    line2: "yanıtlıyoruz.",
    overTitleA: "Gerçek destek,",
    overTitleB: "ne zaman istersen.",
    overBody: "Yapay zekâ asistanımızla sohbet et, istediğin an bir temsilci iste ya da ekibe e-posta ve telefonla ulaş. Kart ve dolandırıcılık sorunları her zaman öncelikli.",
  },
  direct: {
    title: "Ekibe doğrudan ulaş",
    email: {
      label: "E-posta desteği",
      body: "Hesap, kart ve işlem sorunları için. İş günlerinde 24 saat içinde yanıt.",
    },
    phone: {
      label: "Telefon desteği",
      body: "Acil kart veya dolandırıcılık sorunları için canlı bir temsilciyle konuş. Destek saatlerinde ulaşılabilir.",
    },
    hours: {
      label: "Destek saatleri",
      days: "Pzt – Cum",
      timeA: "09:00 – 18:00 GST.",
      timeB: "BAE resmî tatillerinde kapalıyız.",
    },
  },
  app: {
    title: "Uygulama içi destek",
    body: "Canlı sohbet, SPay uygulamasının her ekranının alt köşesinde. Asistanla başla, ihtiyaç duyduğunda bir temsilciye geç.",
    assistant: {
      title: "Yapay zekâ asistanı",
      when: "Anında, 7/24",
      body: "Bakiye, limit, ücret ya da reddedilen bir ödeme hakkında sor. Asistan uygulama içinde yanıtlar ve çözümü adım adım gösterebilir.",
    },
    human: {
      title: "Bir temsilciyle konuş",
      when: "Pzt – Cum, destek saatlerinde",
      body: "Asistan çözemedi mi? Aynı sohbet penceresinden bir temsilci iste. Geçmişin aktarılır, hiçbir şeyi tekrar anlatman gerekmez.",
    },
    urgent: {
      title: "Acil kart sorunları",
      when: "Önce dondur, sonra ara",
      bodyA: "Kartı hemen uygulamadan dondur, ardından",
      bodyB: "numarasını ara; işlemleri birlikte inceleyelim.",
    },
  },
};

export default contact;
