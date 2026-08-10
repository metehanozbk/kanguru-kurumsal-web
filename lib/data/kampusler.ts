import type { Bolge, Kampus } from "../types";

/**
 * Kampüsler — lokasyon bazlı, kademeden **bağımsız** varlık.
 *
 * Yeni kampüs eklemek buraya bir kayıt yazmaktır; klasör açılmaz.
 * `/kampus/[slug]` route'u `generateStaticParams` ile bu listeden üretilir.
 */
export const KAMPUSLER: Kampus[] = [
  {
    slug: "malatya-yesilyurt",
    ad: "Yeşilyurt Kampüsü",
    sehir: "Malatya",
    bolge: "Doğu Anadolu",
    adres: "Bostanbaşı Mah. Turgut Özal Blv. No:98",
    telefon: "444 2014",
    kademeSluglari: ["anaokulu", "ilkokul", "ortaokul", "anadolu-lisesi", "fen-lisesi"],
    olanaklar: [
      { ad: "Robotik Kodlama Atölyesi", aksan: "cyan" },
      { ad: "Fen Laboratuvarı", aksan: "navy" },
      { ad: "Kapalı Spor Salonu", aksan: "red" },
      { ad: "Kütüphane ve Masal Evi", aksan: "yellow" },
      { ad: "Mutfak Sanatları Atölyesi", aksan: "orange" },
      { ad: "Müzik ve Resim Atölyeleri", aksan: "brand" },
      { ad: "Konferans Salonu", aksan: "navy" },
      { ad: "Yemekhane", aksan: "cyan" },
    ],
    galeri: [
      "sınıf içi — 800×560",
      "spor salonu — 800×560",
      "kütüphane — 800×560",
      "yemekhane — 800×560",
      "atölye — 800×560",
      "bahçe — 800×560",
    ],
  },
  {
    slug: "malatya-battalgazi",
    ad: "Battalgazi Kampüsü",
    sehir: "Malatya",
    bolge: "Doğu Anadolu",
    adres: "Şehit Fevzi Mah. İnönü Cad. No:14",
    telefon: "444 2014",
    kademeSluglari: ["anaokulu", "ilkokul"],
    olanaklar: [
      { ad: "Masal Evi Atölyesi", aksan: "yellow" },
      { ad: "Lego Kids Atölyesi", aksan: "cyan" },
      { ad: "Oyun Bahçesi", aksan: "orange" },
      { ad: "Müzik Odası", aksan: "brand" },
      { ad: "Kütüphane", aksan: "navy" },
      { ad: "Yemekhane", aksan: "red" },
    ],
    galeri: [
      "sınıf içi — 800×560",
      "oyun bahçesi — 800×560",
      "masal evi — 800×560",
      "yemekhane — 800×560",
    ],
  },
  {
    slug: "ankara-sincan",
    ad: "Sincan Kampüsü",
    sehir: "Ankara",
    bolge: "İç Anadolu",
    adres: "Fatih Mah. Ankara Cad. No:220",
    telefon: "444 2014",
    kademeSluglari: ["anaokulu", "ilkokul", "ortaokul"],
    olanaklar: [
      { ad: "Robotik Kodlama Atölyesi", aksan: "cyan" },
      { ad: "Fen Laboratuvarı", aksan: "navy" },
      { ad: "Kapalı Spor Salonu", aksan: "red" },
      { ad: "Kütüphane", aksan: "yellow" },
      { ad: "Satranç Atölyesi", aksan: "orange" },
      { ad: "Yemekhane", aksan: "brand" },
    ],
    galeri: [
      "sınıf içi — 800×560",
      "spor salonu — 800×560",
      "laboratuvar — 800×560",
      "kütüphane — 800×560",
    ],
  },
  {
    slug: "samsun-atakum",
    ad: "Atakum Kampüsü",
    sehir: "Samsun",
    bolge: "Karadeniz",
    adres: "Denizevleri Mah. Atatürk Blv. No:76",
    telefon: "444 2014",
    kademeSluglari: ["anaokulu", "ilkokul", "ortaokul"],
    olanaklar: [
      { ad: "Rengarenk Atölyesi", aksan: "orange" },
      { ad: "Fen Laboratuvarı", aksan: "navy" },
      { ad: "Spor Salonu", aksan: "red" },
      { ad: "Kütüphane", aksan: "yellow" },
      { ad: "Müzik Atölyesi", aksan: "brand" },
      { ad: "Yemekhane", aksan: "cyan" },
    ],
    galeri: [
      "sınıf içi — 800×560",
      "atölye — 800×560",
      "spor salonu — 800×560",
      "bahçe — 800×560",
    ],
  },
  {
    slug: "istanbul-basaksehir",
    ad: "Başakşehir Kampüsü",
    sehir: "İstanbul",
    bolge: "Marmara",
    adres: "Kayaşehir Mah. 2. Kısım Blv. No:9",
    telefon: "444 2014",
    kademeSluglari: ["anaokulu", "ilkokul", "ortaokul", "anadolu-lisesi"],
    olanaklar: [
      { ad: "Robotik Kodlama Atölyesi", aksan: "cyan" },
      { ad: "Fen Laboratuvarı", aksan: "navy" },
      { ad: "Kapalı Spor Salonu", aksan: "red" },
      { ad: "Kütüphane ve Masal Evi", aksan: "yellow" },
      { ad: "Mutfak Sanatları Atölyesi", aksan: "orange" },
      { ad: "Konferans Salonu", aksan: "brand" },
    ],
    galeri: [
      "sınıf içi — 800×560",
      "spor salonu — 800×560",
      "kütüphane — 800×560",
      "konferans salonu — 800×560",
      "atölye — 800×560",
      "bahçe — 800×560",
    ],
  },
];

export function kampusBySlug(slug: string): Kampus | undefined {
  return KAMPUSLER.find((k) => k.slug === slug);
}

/** Kampüs listesinde geçen bölgeler — filtre çipleri buradan üretilir. */
export function kullanilanBolgeler(): Bolge[] {
  const sirali: Bolge[] = ["Marmara", "İç Anadolu", "Doğu Anadolu", "Karadeniz", "Güneydoğu", "Ege", "Akdeniz"];
  return sirali.filter((b) => KAMPUSLER.some((k) => k.bolge === b));
}

/** Bir kademenin hangi kampüslerde açık olduğu — ilişki tek yönlü kurulur. */
export function kampuslerByKademe(kademeSlug: string): Kampus[] {
  return KAMPUSLER.filter((k) => k.kademeSluglari.includes(kademeSlug));
}
