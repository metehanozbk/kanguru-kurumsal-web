import type { Avantaj, Pozisyon } from "../types";

/** `kampusSlug: null` → Genel Müdürlük kadrosu. */
export const POZISYONLAR: Pozisyon[] = [
  { slug: "matematik-ogretmeni-basaksehir", ad: "Matematik Öğretmeni", kampusSlug: "istanbul-basaksehir", tur: "Tam Zamanlı" },
  { slug: "okul-oncesi-ogretmeni-yesilyurt", ad: "Okul Öncesi Öğretmeni", kampusSlug: "malatya-yesilyurt", tur: "Tam Zamanlı" },
  { slug: "ingilizce-ogretmeni-sincan", ad: "İngilizce Öğretmeni", kampusSlug: "ankara-sincan", tur: "Tam Zamanlı" },
  { slug: "rehber-ogretmen-atakum", ad: "Rehber Öğretmen", kampusSlug: "samsun-atakum", tur: "Tam Zamanlı" },
  { slug: "fen-bilimleri-ogretmeni-battalgazi", ad: "Fen Bilimleri Öğretmeni", kampusSlug: "malatya-battalgazi", tur: "Tam Zamanlı" },
  { slug: "akademik-koordinator", ad: "Akademik Koordinatör", kampusSlug: null, tur: "Tam Zamanlı" },
];

export const KARIYER_AVANTAJLARI: Avantaj[] = [
  {
    ad: "Eğitmen Akademisi",
    metin: "Yıl boyu hizmet içi eğitim, sertifika programları ve mentorluk.",
    aksan: "brand",
  },
  {
    ad: "Kariyer Yolu",
    metin: "Zümre başkanlığından kampüs yöneticiliğine tanımlı kariyer basamakları.",
    aksan: "navy",
  },
  {
    ad: "Merkezî Akademik Destek",
    metin: "Hazır ders planları, materyal bankası ve ölçme–değerlendirme altyapısı.",
    aksan: "cyan",
  },
  {
    ad: "Kampüsler Arası Fırsat",
    metin: "Büyüyen kampüs ağında şehir değişikliği ve görevlendirme imkânı.",
    aksan: "orange",
  },
];
