export type Lang = "tr" | "en";

export const HOTEL = {
  name: "Viva Rooms Hotel",
  shortName: "Viva Rooms",
  phone: "+90 533 340 2864",
  phoneHref: "tel:+905333402864",
  whatsapp: "https://wa.me/905333402864",
  email: "vivahotelkadikoy@gmail.com",
  emailHref: "mailto:vivahotelkadikoy@gmail.com",
  address: {
    tr: "Osmanağa Mah., Çuhadarağa Sk. No:6, Kadıköy / İstanbul",
    en: "Osmanağa Quarter, Çuhadarağa St. No:6, Kadıköy / Istanbul",
  },
  coords: { lat: 40.9905, lng: 29.0273 },
  established: 2018,
  ratings: { score: 9.2, reviews: 482 },
};

export const ROOM_IMAGES = {
  studio:
    "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&w=1600&q=80",
  deluxe:
    "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1600&q=80",
  suite:
    "https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=1600&q=80",
  family:
    "https://images.unsplash.com/photo-1591088398332-8a7791972843?auto=format&fit=crop&w=1600&q=80",
};

export const HERO_IMAGE =
  "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?auto=format&fit=crop&w=2400&q=85";

export const GALLERY = [
  "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1559599189-fe84dea4eb79?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1564501049412-61c2a3083791?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1400&q=80",
];

export const EXPERIENCES_IMAGES = [
  "https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1527838832700-5059252407fa?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1604941060671-c25f0e7be91d?auto=format&fit=crop&w=1400&q=80",
  "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=1400&q=80",
];

type Dict = Record<Lang, string>;
type DictArr = Record<Lang, string[]>;

export const t = {
  nav: {
    home: { tr: "Ana Sayfa", en: "Home" },
    about: { tr: "Biz Kimiz", en: "About" },
    rooms: { tr: "Odalar", en: "Rooms" },
    amenities: { tr: "Hizmetler", en: "Amenities" },
    gallery: { tr: "Galeri", en: "Gallery" },
    experiences: { tr: "Deneyimler", en: "Experiences" },
    location: { tr: "Konum", en: "Location" },
    contact: { tr: "İletişim", en: "Contact" },
    book: { tr: "Rezervasyon", en: "Book a Room" },
  } satisfies Record<string, Dict>,

  hero: {
    eyebrow: { tr: "Kadıköy · İstanbul · Est. 2018", en: "Kadıköy · Istanbul · Est. 2018" },
    title1: { tr: "Boğaz'ın", en: "A boutique" },
    title2: { tr: "Asya yakasında", en: "retreat by the" },
    title3: { tr: "küçük bir sığınak", en: "Bosphorus" },
    sub: {
      tr: "Çarşının nabzına bir kahve uzaklıkta, vapur düdüklerinin duyulduğu sessiz bir sokakta — modern, sıcak ve sizin için tasarlanmış bir konaklama.",
      en: "A coffee away from the bazaar's heartbeat, on a quiet lane where ferry horns echo at dawn — modern, warm, designed around you.",
    },
    cta: { tr: "Rezervasyon Yap", en: "Reserve Now" },
    cta2: { tr: "Odaları Keşfet", en: "Explore Rooms" },
  } satisfies Record<string, Dict>,

  booking: {
    title: { tr: "Müsaitlik Sorgula", en: "Check Availability" },
    checkin: { tr: "Giriş", en: "Check-in" },
    checkout: { tr: "Çıkış", en: "Check-out" },
    guests: { tr: "Misafir", en: "Guests" },
    rooms: { tr: "Oda", en: "Rooms" },
    adults: { tr: "Yetişkin", en: "Adults" },
    children: { tr: "Çocuk", en: "Children" },
    search: { tr: "Müsaitlik Ara", en: "Search Rooms" },
    bestRate: { tr: "En İyi Fiyat Garantisi", en: "Best Rate Guarantee" },
    noFees: { tr: "Komisyonsuz Doğrudan Rezervasyon", en: "No Booking Fees" },
  } satisfies Record<string, Dict>,

  about: {
    eyebrow: { tr: "Biz Kimiz", en: "Our Story" },
    title: {
      tr: "Bir mahallenin içinde,\nev gibi bir otel.",
      en: "A hotel that feels\nlike a neighbourhood home.",
    },
    p1: {
      tr: "Viva Rooms, Osmanağa'nın daracık sokaklarında, eski bir İstanbul apartmanının yeniden yorumlanmış halinde misafirlerini karşılar. 12 odamızın her biri farklı bir hikâye anlatır; ortak nokta, içtenliktir.",
      en: "Viva Rooms welcomes its guests in a thoughtfully reimagined Istanbul townhouse on the narrow lanes of Osmanağa. Each of our 12 rooms tells its own story — what they share is sincerity.",
    },
    p2: {
      tr: "Resepsiyondaki çay ikramından, sabahları taze pişen simide; geç saatlerde size bırakılan bir not, ya da ev sahibinizin önerdiği balıkçıya kadar — burada her şey, kendinizi misafir değil, dost gibi hissetmeniz için tasarlandı.",
      en: "From the welcome tea at reception to fresh simit in the morning; from a late-night note left at your door to the fishmonger your host recommends — every detail is designed to make you feel less like a guest, more like a friend.",
    },
    stat1Label: { tr: "Misafir Memnuniyeti", en: "Guest Satisfaction" },
    stat2Label: { tr: "Yorum", en: "Reviews" },
    stat3Label: { tr: "Yıldır Hizmet", en: "Years of Hospitality" },
  } satisfies Record<string, Dict>,

  rooms: {
    eyebrow: { tr: "Odalar & Süitler", en: "Rooms & Suites" },
    title: { tr: "Her biri farklı,\nhepsi sizin gibi.", en: "Each one different,\nall of them yours." },
    night: { tr: "/ gece", en: "/ night" },
    from: { tr: "Başlangıç", en: "From" },
    book: { tr: "Bu Odayı Seç", en: "Reserve This Room" },
    sqm: { tr: "m²", en: "sqm" },
    guests: { tr: "Misafir", en: "Guests" },
    bed: { tr: "Yatak", en: "Bed" },
  } satisfies Record<string, Dict>,

  roomsList: [
    {
      id: "studio",
      name: { tr: "Studio Şehir", en: "Studio City" },
      desc: {
        tr: "Bireysel veya çiftler için kompakt, parlak ve şehrin enerjisine açılan bir oda. Eski ahşap pencereler, el dokuma kilim, yumuşak yataklar.",
        en: "Compact, bright and tuned to the city's pulse — perfect for solo travellers or couples. Old wooden windows, hand-woven kilim, plush bedding.",
      },
      sqm: 18,
      guests: 2,
      bed: { tr: "Çift kişilik", en: "Queen" },
      price: 1850,
      img: "studio",
    },
    {
      id: "deluxe",
      name: { tr: "Deluxe Çuhadar", en: "Deluxe Çuhadar" },
      desc: {
        tr: "Sokağa bakan Fransız balkonu ile günün her saati ışık alan, geniş çalışma masalı, modern banyolu daha geniş bir oda.",
        en: "Larger room with a French balcony onto the lane, generous desk and a modern bath — light all day long.",
      },
      sqm: 24,
      guests: 2,
      bed: { tr: "King", en: "King" },
      price: 2450,
      img: "deluxe",
    },
    {
      id: "suite",
      name: { tr: "Junior Süit Boğaz", en: "Junior Suite Bosphorus" },
      desc: {
        tr: "Ayrı oturma alanı, çift bataryalı yağmur duşu ve binanın en sessiz köşesinde ayrıcalıklı bir kaçış.",
        en: "Separate sitting area, dual-jet rain shower, and the quietest corner of the building — a privileged escape.",
      },
      sqm: 32,
      guests: 2,
      bed: { tr: "King", en: "King" },
      price: 3650,
      img: "suite",
    },
    {
      id: "family",
      name: { tr: "Aile Odası Marmara", en: "Family Marmara" },
      desc: {
        tr: "İki bağlantılı oda, dört kişiye kadar konfor, perdeli iki banyo. Çocuk dostu kahvaltı paketi dahildir.",
        en: "Two interconnected rooms, comfort for up to four, two private baths. A kid-friendly breakfast pack is included.",
      },
      sqm: 38,
      guests: 4,
      bed: { tr: "King + 2 Tek", en: "King + 2 Twin" },
      price: 4200,
      img: "family",
    },
  ] as const,

  amenities: {
    eyebrow: { tr: "Hizmetler", en: "Amenities" },
    title: {
      tr: "Detaylar fark eder.\nBiz hepsini düşündük.",
      en: "Details matter.\nWe've thought of them all.",
    },
    items: {
      tr: [
        "24 saat resepsiyon",
        "Ücretsiz hızlı Wi-Fi",
        "Taze kahvaltı paketi",
        "Yağmur duşu & el yapımı sabunlar",
        "Kadıköy gezi rehberi",
        "Bagaj saklama & geç çıkış",
        "Erken giriş (müsaitliğe göre)",
        "Aileye uygun oda seçenekleri",
        "Havalimanı transfer organizasyonu",
        "Çamaşır & kuru temizleme",
        "Kahve & çay istasyonu",
        "Evcil hayvan dostu (talep üzerine)",
      ],
      en: [
        "24/7 reception",
        "Complimentary high-speed Wi-Fi",
        "Fresh breakfast pack",
        "Rain showers & artisan soaps",
        "Curated Kadıköy guide",
        "Luggage storage & late checkout",
        "Early check-in (on request)",
        "Family-friendly room options",
        "Airport transfer arrangement",
        "Laundry & dry-cleaning",
        "Coffee & tea station",
        "Pet-friendly (on request)",
      ],
    } satisfies DictArr,
  },

  gallery: {
    eyebrow: { tr: "Galeri", en: "Gallery" },
    title: { tr: "Bir kadrajda Viva.", en: "Viva, frame by frame." },
  } satisfies Record<string, Dict>,

  experiences: {
    eyebrow: { tr: "Deneyimler", en: "Experiences" },
    title: {
      tr: "Kadıköy, kapımızın\nhemen ötesinde.",
      en: "Kadıköy, just\nbeyond our door.",
    },
    sub: {
      tr: "Misafirlerimize özel hazırlanmış küçük bir rehber — sokak lezzetlerinden vapur ritüellerine, eski plakçılardan deniz kenarına.",
      en: "A small guide curated for our guests — from street eats to ferry rituals, vintage record shops to the seafront.",
    },
    items: [
      {
        title: { tr: "Salı Pazarı Sabahı", en: "Tuesday Bazaar Mornings" },
        desc: {
          tr: "Türkiye'nin en geniş semt pazarlarından birinde mevsim meyvesi, peynir ve baharat avına çıkın.",
          en: "Hunt for seasonal produce, cheese and spices in one of Turkey's largest neighbourhood markets.",
        },
        time: { tr: "08:00 – 16:00", en: "08:00 – 16:00" },
      },
      {
        title: { tr: "Moda Sahili Yürüyüşü", en: "Moda Seafront Walk" },
        desc: {
          tr: "Boğaz manzaralı 3 km'lik bir yürüyüş; sonunda balık-ekmek ve günbatımı.",
          en: "A 3 km walk with Bosphorus views — ending with fish-bread and sunset.",
        },
        time: { tr: "Her zaman", en: "Anytime" },
      },
      {
        title: { tr: "Akşam Vapur Turu", en: "Evening Ferry Ride" },
        desc: {
          tr: "Karaköy'e geçen 20 dakikalık vapurda çay, simit ve şehrin en güzel siluetlerinden biri.",
          en: "The 20-minute ferry to Karaköy with tea, simit and one of the city's best skylines.",
        },
        time: { tr: "Her saat başı", en: "Every hour" },
      },
      {
        title: { tr: "Çarşı Kahve Turu", en: "Bazaar Coffee Crawl" },
        desc: {
          tr: "Üçüncü dalga kahvecilerden eski Türk kahvesi durağına — beş duraklı bir tat yolculuğu.",
          en: "From third-wave roasters to a classic Turkish coffee stop — a five-stop tasting trail.",
        },
        time: { tr: "2 saat", en: "2 hours" },
      },
    ],
  },

  location: {
    eyebrow: { tr: "Konum", en: "Location" },
    title: { tr: "Şehrin en iyi sırrına\nbir adım uzakta.", en: "One step from the\ncity's best-kept secret." },
    walking: { tr: "yürüme", en: "on foot" },
    nearby: [
      { tr: "Kadıköy Vapur İskelesi", en: "Kadıköy Ferry Terminal", min: 6 },
      { tr: "Moda Sahili", en: "Moda Seaside", min: 12 },
      { tr: "Salı Pazarı", en: "Tuesday Bazaar", min: 8 },
      { tr: "Bahariye Caddesi", en: "Bahariye Street", min: 4 },
      { tr: "Sahaflar Çarşısı", en: "Old Booksellers", min: 5 },
      { tr: "Sabiha Gökçen Havalimanı", en: "Sabiha Gökçen Airport", min: 35, by: "car" },
    ],
  },

  bookingForm: {
    eyebrow: { tr: "Rezervasyon", en: "Reservation" },
    title: { tr: "Odanız sizi\nbekliyor.", en: "Your room\nis waiting." },
    sub: {
      tr: "Aşağıdaki formu doldurun, 1 saat içinde size dönelim. WhatsApp ile de yazabilirsiniz.",
      en: "Fill in the form and we'll get back within an hour. You can also reach us on WhatsApp.",
    },
    name: { tr: "Adınız Soyadınız", en: "Full name" },
    email: { tr: "E-posta", en: "Email" },
    phone: { tr: "Telefon", en: "Phone" },
    notes: { tr: "Notunuz (opsiyonel)", en: "Note (optional)" },
    notesPh: {
      tr: "Özel istekleriniz, gelmek istediğiniz tarihler, kutlama detayları…",
      en: "Special requests, dates, celebration details…",
    },
    room: { tr: "Oda Tipi", en: "Room Type" },
    submit: { tr: "Rezervasyon Talebi Gönder", en: "Send Reservation Request" },
    sending: { tr: "Gönderiliyor…", en: "Sending…" },
    success: { tr: "Teşekkürler! En kısa sürede size dönüyoruz.", en: "Thank you! We'll be in touch shortly." },
    whatsapp: { tr: "WhatsApp ile yaz", en: "Message on WhatsApp" },
  } satisfies Record<string, Dict>,

  contact: {
    eyebrow: { tr: "İletişim", en: "Get in Touch" },
    title: { tr: "Bir merhaba\nuzaklıktayız.", en: "A hello\naway." },
    callUs: { tr: "Bizi arayın", en: "Call us" },
    writeUs: { tr: "Bize yazın", en: "Write to us" },
    findUs: { tr: "Bizi bulun", en: "Find us" },
    hours: { tr: "Resepsiyon 24/7 açık", en: "Reception open 24/7" },
  } satisfies Record<string, Dict>,

  footer: {
    tagline: {
      tr: "Kadıköy'ün kalbinde, küçük bir sığınak.",
      en: "A small retreat in the heart of Kadıköy.",
    },
    links: { tr: "Bağlantılar", en: "Links" },
    legal: { tr: "Yasal", en: "Legal" },
    privacy: { tr: "Gizlilik Politikası", en: "Privacy Policy" },
    terms: { tr: "Şart ve Koşullar", en: "Terms & Conditions" },
    accessibility: { tr: "Erişilebilirlik", en: "Accessibility" },
    rights: {
      tr: "© 2026 Viva Rooms Hotel. Tüm hakları saklıdır.",
      en: "© 2026 Viva Rooms Hotel. All rights reserved.",
    },
    designed: { tr: "İstanbul'da, sevgiyle.", en: "Made with care in Istanbul." },
  } satisfies Record<string, Dict>,
};
