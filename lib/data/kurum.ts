import type { HizliBaglanti, SosyalHesap } from "../types";

/**
 * Kurum künyesi — üst bar, footer ve iletişim sayfası aynı kaynaktan beslenir.
 * Telefon/adres iki yerde ayrı yazılırsa biri güncellenmeden kalır.
 */
export const KURUM = {
  ad: "Kanguru Okulları",
  uzunAd: "Kanguru Koleji",
  slogan: "Başarılı ve Erdemli Nesiller",
  kurulusYili: 1996,
  telefon: "444 2014",
  /** `tel:` bağlantısı için sadeleştirilmiş hâli. */
  telefonHref: "tel:4442014",
  eposta: "bilgi@kanguruokullari.k12.tr",
  adres: "Bostanbaşı Mah. Turgut Özal Bulvarı No: 98 Yeşilyurt - Malatya",
  aciklama:
    "Kanguru Koleji'nde dinamik, heyecanlı, üretken, bireysel hedefleri olan, bu hedeflerini evrensel vizyon ile birleştirebilen gelişime açık bireyler yetiştirme konusundaki coşkumuzu hissederek geleceğini bizimle paylaşacak öğrencilerimize itibarlı bir gelecek sunmaya hazırız.",
} as const;

export const SOSYAL_HESAPLAR: SosyalHesap[] = [
  { ad: "Instagram", href: "https://www.instagram.com/kanguruokullari", ikon: "instagram" },
  { ad: "Facebook", href: "https://www.facebook.com/kanguruokullari", ikon: "facebook" },
  { ad: "Twitter", href: "https://twitter.com/kanguruokullari", ikon: "twitter" },
  { ad: "YouTube", href: "https://www.youtube.com/@Kanguruokullari", ikon: "youtube" },
  { ad: "LinkedIn", href: "https://www.linkedin.com/company/kanguruokullari/", ikon: "linkedin" },
];

export const HIZLI_BAGLANTILAR: HizliBaglanti[] = [
  { ad: "E-Okul", href: "https://e-okul.meb.gov.tr/", ikon: "kimlik", dis: true },
  { ad: "Youtube Kanalımız", href: "https://www.youtube.com/@Kanguruokullari", ikon: "video", dis: true },
  { ad: "Sınav Sonuçları", href: "https://sistem.sinavkanguruokullari.com/", ikon: "kart", dis: true },
  { ad: "Yemek Listesi", href: "/duyurular", ikon: "catal-bicak" },
  { ad: "Fotoğraf Galerisi", href: "/kampusler", ikon: "kamera" },
  { ad: "Kulüplerimiz", href: "/egitim", ikon: "top" },
];
