import type { Kademe } from "../types";

/**
 * Eğitim kademeleri — kampüsten **bağımsız** varlık.
 *
 * Bir kademe birden çok kampüste açık olabilir; hangi kampüslerde olduğu
 * `lib/data/kampusler.ts` içindeki `kademeSluglari` alanından türetilir
 * (bkz. `kampuslerByKademe`). Kademe kaydı hiçbir kampüse referans vermez —
 * ilişki tek yönlü kurulur ki iki liste birbirine bağımlı olmasın.
 */
export const KADEMELER: Kademe[] = [
  {
    slug: "anaokulu",
    ad: "Anaokulu",
    aralik: "3–6 yaş",
    aksan: "cyan",
    sira: 1,
    gorsel: "/kademe/kademe-anaokulu.jpg",
    ozet:
      "Oyun temelli öğrenme, yaşam becerileri atölyeleri ve erken yaş İngilizce programıyla okula güçlü bir başlangıç.",
  },
  {
    slug: "ilkokul",
    ad: "İlkokul",
    aralik: "1–4. sınıf",
    aksan: "yellow",
    sira: 2,
    gorsel: "/kademe/kademe-ilkokul.jpg",
    ozet:
      "Okuma kültürü, temel matematik becerileri ve değerler eğitimini merkeze alan güçlü akademik temel.",
  },
  {
    slug: "ortaokul",
    ad: "Ortaokul",
    aralik: "5–8. sınıf",
    aksan: "brand",
    sira: 3,
    gorsel: "/kademe/kademe-ortaokul.jpg",
    ozet:
      "LGS odaklı deneme–analiz sistemi, birebir etüt ve branş öğretmenleriyle sınav başarısına hazırlık.",
  },
  {
    slug: "anadolu-lisesi",
    ad: "Anadolu Lisesi",
    aralik: "9–12. sınıf",
    aksan: "orange",
    sira: 4,
    gorsel: "/kademe/kademe-anadolu-lisesi.jpg",
    ozet:
      "YKS hazırlık programı, kariyer rehberliği ve üniversite tercih danışmanlığıyla hedefe yönelik eğitim.",
  },
  {
    slug: "fen-lisesi",
    ad: "Fen Lisesi",
    aralik: "9–12. sınıf",
    aksan: "navy",
    sira: 5,
    ozet:
      "İleri matematik–fen müfredatı, proje ve olimpiyat çalışmalarıyla üst düzey akademik gelişim.",
  },
  {
    slug: "kurs-etut-merkezi",
    ad: "Kurs ve Etüt Merkezi",
    aralik: "Tüm kademeler",
    aksan: "red",
    sira: 6,
    ozet:
      "Okul sonrası destek, hafta sonu kursları ve yoğunlaştırılmış sınav kamplarıyla tamamlayıcı eğitim.",
  },
];

export function kademeBySlug(slug: string): Kademe | undefined {
  return KADEMELER.find((k) => k.slug === slug);
}

/** Anasayfadaki dört büyük kademe kartı — kurs merkezi ve fen lisesi hariç. */
export const VITRIN_KADEMELERI = ["anaokulu", "ilkokul", "ortaokul", "anadolu-lisesi"];
