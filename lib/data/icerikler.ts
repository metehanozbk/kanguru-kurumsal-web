import type { Icerik, IcerikTuru } from "../types";

/**
 * Haber ve duyurular tek listede tutulur; `tur` alanı ayırır.
 *
 * Faz 2'de bu liste `posts` tablosundan gelecek — bu yüzden `slug` ve ISO
 * tarih alanı şimdiden var, sıralama da tarihe göre yapılıyor.
 */
export const ICERIKLER: Icerik[] = [
  {
    slug: "nil-arya-sahin-kisisel-sergisi",
    baslik: "Nil Arya Şahin'in Kişisel Sergisi",
    ozet: "Öğrencimiz Nil Arya Şahin'in hayallerini, emeğini ve sanatını yansıttığı kişisel sergisi, yoğun katılımla açıldı.",
    tur: "Haber",
    tarih: "2026-06-04",
    aksan: "brand",
  },
  {
    slug: "haziran-ayi-yemek-listesi",
    baslik: "Haziran Ayı Yemek Listesi",
    ozet: "Tüm kampüslerimizde uygulanacak haziran ayı yemek listesi yayımlanmıştır.",
    tur: "Duyuru",
    tarih: "2026-06-01",
    aksan: "gold",
  },
  {
    slug: "bahar-turnuvasi-madalya-toreni",
    baslik: "Bahar Turnuvası Madalya Töreni",
    ozet: "Sınıflar arası bahar turnuvasının ödül töreni tüm kampüslerin katılımıyla gerçekleştirildi.",
    tur: "Haber",
    tarih: "2026-05-28",
    aksan: "gold",
  },
  {
    slug: "2026-27-kayit-donemi-basladi",
    baslik: "2026–27 Kayıt Dönemi Başladı",
    ozet: "Tüm kampüslerde erken kayıt avantajları için ön kayıt formunu doldurabilirsiniz.",
    tur: "Duyuru",
    tarih: "2026-05-19",
    aksan: "brand",
  },
  {
    slug: "servis-guzergahlari-guncellendi",
    baslik: "Servis Güzergâhları Güncellendi",
    ozet: "2026 bahar dönemi servis güzergâh ve saat bilgileri veli portalında yayımlandı.",
    tur: "Duyuru",
    tarih: "2026-05-12",
    aksan: "brand",
  },
  {
    slug: "yaz-okulu-programi-yayimlandi",
    baslik: "Yaz Okulu Programı Yayımlandı",
    ozet: "Yaz okulu ders programı, atölye takvimi ve başvuru koşulları açıklandı.",
    tur: "Duyuru",
    tarih: "2026-05-05",
    aksan: "gold",
  },
  {
    slug: "veli-toplantisi-takvimi",
    baslik: "Veli Toplantısı Takvimi",
    ozet: "Dönem sonu veli toplantılarının kampüs bazlı takvimi belirlenmiştir.",
    tur: "Duyuru",
    tarih: "2026-04-28",
    aksan: "brand",
  },
  {
    slug: "kgs-cevap-anahtarlari",
    baslik: "KGS Cevap Anahtarları",
    ozet: "Kanguru Genel Sınavı cevap anahtarları öğrenci panelinde yayımlanmıştır.",
    tur: "Duyuru",
    tarih: "2026-04-20",
    aksan: "gold",
  },
  {
    slug: "nisan-ayi-yemek-listesi",
    baslik: "Nisan Ayı Yemek Listesi",
    ozet: "Nisan ayına ait yemek listesi tüm kampüslerimizde uygulanmaya başlamıştır.",
    tur: "Duyuru",
    tarih: "2026-04-11",
    aksan: "brand",
  },
  {
    slug: "deneme-sinavi-takvimi",
    baslik: "Deneme Sınavı Takvimi",
    ozet: "LGS ve YKS merkezî deneme sınavı tarihleri açıklandı.",
    tur: "Duyuru",
    tarih: "2026-04-02",
    aksan: "gold",
  },
  {
    slug: "kutuphane-calisma-saatleri",
    baslik: "Kütüphane Çalışma Saatleri",
    ozet: "Sınav dönemi boyunca kütüphanelerimiz hafta sonu da açık olacaktır.",
    tur: "Duyuru",
    tarih: "2026-03-25",
    aksan: "brand",
  },
  {
    slug: "regaip-kandiliniz-mubarek-olsun",
    baslik: "Regaip Kandiliniz Mübarek Olsun",
    ozet: "Tüm duaların kabul olması duasıyla Regaip Kandiliniz mübarek olsun.",
    tur: "Haber",
    tarih: "2026-01-11",
    aksan: "gold",
  },
  {
    slug: "gazeteciler-gunu-kutlu-olsun",
    baslik: "Gazeteciler Günü Kutlu Olsun",
    ozet: "Her koşulda mesleğini icra eden tüm basın emekçilerine teşekkür ederiz.",
    tur: "Haber",
    tarih: "2026-01-10",
    aksan: "brand",
  },
];

/** Tarihe göre yeniden eskiye; `tur` verilirse ona göre süzer. */
export function icerikler(tur?: IcerikTuru): Icerik[] {
  const liste = tur ? ICERIKLER.filter((i) => i.tur === tur) : ICERIKLER;
  return [...liste].sort((a, b) => b.tarih.localeCompare(a.tarih));
}

export function icerikBySlug(slug: string): Icerik | undefined {
  return ICERIKLER.find((i) => i.slug === slug);
}

/** Anasayfadaki etkinlik şeridi. Haberden ayrı bir kavram. */
export const ETKINLIKLER = [
  {
    tarih: "2026-06-04",
    baslik: "Hadis Tiyatro Yarışması",
    ozet: "Tiyatro yarışmasında öğrencilerimiz sahne aldı.",
  },
  {
    tarih: "2026-06-03",
    baslik: "Nil Arya Şahin'in Kişisel Sergisi",
    ozet: "Öğrencimizin kişisel sergisi yoğun katılımla açıldı.",
  },
  {
    tarih: "2026-02-10",
    baslik: "Söyleşi",
    ozet: "“Hayallerimin Hür Kanatları” söyleşimizde yazarımızı ağırladık.",
  },
];
