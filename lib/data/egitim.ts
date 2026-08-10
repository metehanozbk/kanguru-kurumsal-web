import type { EgitimModeli, OlcmeAdimi } from "../types";

/**
 * Eğitim modeli bileşenleri. Mega menüdeki EĞİTİM açılırı da buradan beslenir —
 * "Yaşam Becerileri Merkezi" alt atölyeleriyle ikinci seviyeyi açar.
 */
export const EGITIM_MODELLERI: EgitimModeli[] = [
  {
    slug: "yasam-becerileri-merkezi",
    ad: "Yaşam Becerileri Merkezi",
    metin: "Masal evi, lego kids, mutfak sanatları, robotik kodlama ve satranç atölyeleri.",
    aksan: "yellow",
    atolyeler: [
      "Masal Evi Atölyesi",
      "Lego Kids Atölyesi",
      "Rengarenk Atölyesi",
      "Mutfak Sanatları Atölyesi",
      "Robotik Kodlama Atölyesi",
      "Satranç Atölyesi",
      "Eğlenceli Bilim",
    ],
  },
  {
    slug: "yabanci-dil-egitimi",
    ad: "Yabancı Dil Eğitimi",
    metin: "Anaokulundan itibaren yoğunlaştırılmış İngilizce ve ikinci yabancı dil programı.",
    aksan: "cyan",
  },
  {
    slug: "degerler-egitimi",
    ad: "Değerler Eğitimi",
    metin: "Örf, adet ve geleneklerine sahip çıkan, saygılı bireyler yetiştirmeyi hedefleyen program.",
    aksan: "orange",
  },
  {
    slug: "rehberlik",
    ad: "Rehberlik",
    metin: "Öğrenci, veli ve öğretmeni birlikte ele alan bütüncül psikolojik danışmanlık sistemi.",
    aksan: "brand",
  },
  {
    slug: "akademik-egitim",
    ad: "Akademik Eğitim",
    metin: "LGS ve YKS odaklı deneme, analiz ve birebir takip sistemi; merkezî ölçme değerlendirme.",
    aksan: "navy",
  },
  {
    slug: "spor-kulubu",
    ad: "Spor Kulübü",
    metin: "Okul içi ve şehirler arası turnuvalarla desteklenen branş antrenmanları.",
    aksan: "red",
  },
];

export const OLCME_ADIMLARI: OlcmeAdimi[] = [
  {
    no: "01",
    ad: "Merkezî deneme takvimi",
    metin: "Tüm kampüslerde aynı gün, aynı içerikle uygulanan kademeye özel deneme sınavları.",
  },
  {
    no: "02",
    ad: "Analiz ve raporlama",
    metin: "Soru bazlı kazanım analizi; öğrenci, sınıf ve kampüs düzeyinde karşılaştırmalı raporlar.",
  },
  {
    no: "03",
    ad: "Bireysel gelişim planı",
    metin: "Eksik kazanımlara göre planlanan birebir etüt ve tekrar programı.",
  },
  {
    no: "04",
    ad: "Veli bilgilendirme",
    metin: "Dönemlik gelişim raporu ve düzenli veli görüşmeleriyle şeffaf takip.",
  },
];

/** "Neden Kanguru" bandındaki başarı sayıları. */
export const BASARILAR = [
  { sayi: "1996", etiket: "Kuruluş yılı" },
  { sayi: "5", etiket: "Kampüs" },
  { sayi: "4", etiket: "Şehir" },
  { sayi: "6", etiket: "Kademe" },
];
