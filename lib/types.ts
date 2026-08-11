/**
 * Faz 1 veri modeli.
 *
 * Bu tipler `lib/data/*.ts` içindeki statik sabitleri tiplendirir. Faz 2'de
 * veri Prisma'dan gelecek; alan adları `prisma/schema.prisma` ile bilinçli
 * olarak hizalı tutuldu ki geçiş sırasında bileşenler değişmesin.
 *
 * Kampüs (lokasyon) ve kademe (eğitim seviyesi) **bağımsız iki varlıktır.**
 * Aralarındaki ilişki `Kampus.kademeSluglari` üzerinden kurulur; hiçbiri
 * diğerinin alt kırılımı değildir.
 */

/** Tasarımın renk paleti. Sınıf eşlemesi `lib/renk.ts` içinde. */
export type Aksan = "brand" | "orange" | "yellow" | "cyan" | "navy" | "red" | "gold";

/** Coğrafi bölge — Kampüsler sayfasındaki filtre çipleri bundan üretilir. */
export type Bolge = "Marmara" | "İç Anadolu" | "Doğu Anadolu" | "Karadeniz" | "Güneydoğu" | "Ege" | "Akdeniz";

/* -------------------------------------------------------------------------- */
/*  Kademe — eğitim seviyesi                                                   */
/* -------------------------------------------------------------------------- */

export type Kademe = {
  slug: string;
  ad: string;
  /** "3–6 yaş", "5–8. sınıf" gibi kısa aralık etiketi. */
  aralik: string;
  ozet: string;
  aksan: Aksan;
  /** Kartlarda ve mega menüde sıralama. */
  sira: number;
  /** `public/` altındaki kart görseli. Yoksa yer tutucu gösterilir. */
  gorsel?: string;
};

/* -------------------------------------------------------------------------- */
/*  Kampüs — lokasyon                                                          */
/* -------------------------------------------------------------------------- */

export type Kampus = {
  slug: string;
  ad: string;
  sehir: string;
  bolge: Bolge;
  adres: string;
  telefon: string;
  eposta?: string;
  /** Bu kampüste açık olan kademeler. Kademe kayıtlarına `slug` ile bağlanır. */
  kademeSluglari: string[];
  olanaklar: Olanak[];
  /** Galeri görselleri gelene kadar yer tutucu açıklamaları. */
  galeri: string[];
  /** Google Maps embed adresi; yoksa harita bölümü gizlenir. */
  haritaUrl?: string;
};

export type Olanak = {
  ad: string;
  aksan: Aksan;
};

/* -------------------------------------------------------------------------- */
/*  İçerik                                                                     */
/* -------------------------------------------------------------------------- */

export type IcerikTuru = "Haber" | "Duyuru";

export type Icerik = {
  slug: string;
  baslik: string;
  ozet: string;
  tur: IcerikTuru;
  /** ISO 8601 (`2026-06-04`). Görüntüleme biçimi `lib/tarih.ts` içinde. */
  tarih: string;
  aksan: Aksan;
  /** `public/icerik/` altındaki kart görseli. Yoksa yer tutucu gösterilir. */
  gorsel?: string;
};

/* -------------------------------------------------------------------------- */
/*  Eğitim modeli                                                              */
/* -------------------------------------------------------------------------- */

export type EgitimModeli = {
  slug: string;
  ad: string;
  metin: string;
  aksan: Aksan;
  /** Yaşam Becerileri Merkezi gibi alt atölyeleri olan başlıklar için. */
  atolyeler?: string[];
};

export type OlcmeAdimi = {
  no: string;
  ad: string;
  metin: string;
};

/* -------------------------------------------------------------------------- */
/*  Kariyer                                                                    */
/* -------------------------------------------------------------------------- */

export type CalismaTuru = "Tam Zamanlı" | "Yarı Zamanlı" | "Sözleşmeli";

export type Pozisyon = {
  slug: string;
  ad: string;
  /** Kampüs slug'ı, ya da genel müdürlük kadrosu için `null`. */
  kampusSlug: string | null;
  tur: CalismaTuru;
};

export type Avantaj = {
  ad: string;
  metin: string;
  aksan: Aksan;
};

/* -------------------------------------------------------------------------- */
/*  Franchise                                                                  */
/* -------------------------------------------------------------------------- */

export type DestekKalemi = {
  ad: string;
  metin: string;
  aksan: Aksan;
};

export type SurecAdimi = {
  no: string;
  ad: string;
  metin: string;
};

/* -------------------------------------------------------------------------- */
/*  Kurumsal içerik                                                            */
/* -------------------------------------------------------------------------- */

export type Paragraf = {
  metin: string;
  /** Vurgulu kapanış satırları için. */
  vurgu?: "koyu" | "marka";
};

export type KurumsalBlok = {
  baslik: string;
  metin: string;
};

/* -------------------------------------------------------------------------- */
/*  Ortak                                                                      */
/* -------------------------------------------------------------------------- */

export type Slide = {
  /** Görsel gelene kadar yer tutucuda gösterilecek dosya notu. */
  gorselNotu: string;
  href: string;
  /** `public/` altındaki manşet görseli (1920×640). Yoksa yer tutucu gösterilir. */
  gorsel?: string;
  /** Ekran okuyucu için manşetin içeriği; görsel varsa zorunlu. */
  alt?: string;
};

export type HizliBaglanti = {
  ad: string;
  href: string;
  ikon: IkonAdi;
  /** Dış bağlantılarda `target="_blank"` uygulanır. */
  dis?: boolean;
};

export type SosyalHesap = {
  ad: string;
  href: string;
  ikon: IkonAdi;
};

/** `components/ui/icons.tsx` içindeki setle senkron. */
export type IkonAdi =
  | "instagram"
  | "facebook"
  | "twitter"
  | "youtube"
  | "linkedin"
  | "telefon"
  | "eposta"
  | "konum"
  | "takvim"
  | "ara"
  | "ok-sag"
  | "ok-sol"
  | "kimlik"
  | "video"
  | "kart"
  | "catal-bicak"
  | "kamera"
  | "top"
  | "yukari";

/* -------------------------------------------------------------------------- */
/*  Navigasyon                                                                 */
/* -------------------------------------------------------------------------- */

export type MenuOgesi = {
  ad: string;
  href: string;
  /** Açılır menü içeriği. */
  alt?: MenuOgesi[];
  /** İkinci seviye (EĞİTİM › YAŞAM BECERİLERİ › atölyeler) için. */
  altAlt?: MenuOgesi[];
};
