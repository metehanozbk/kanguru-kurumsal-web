import type { KurumsalBlok, Paragraf, Slide } from "../types";

/** Hakkımızda sayfası gövdesi. Kaynak: mevcut kurumsal metin. */
export const HAKKIMIZDA_PARAGRAFLARI: Paragraf[] = [
  {
    metin:
      "1996'dan beri eğitimin bir ülkenin geleceğini değiştiren en güçlü değer olduğuna inanıyoruz. Yaklaşık otuz yıllık eğitim tecrübemizle; çocukların yalnızca sınavlarda değil, hayatta da başarılı olmaları için çalışan güçlü, vizyoner ve adanmış bir eğitim ekibiyiz.",
  },
  {
    metin:
      "Kanguru Okulları bugün; Malatya'daki 4 okul kampüsü ve 4 kurs merkeziyle birlikte Ankara, Samsun, Kayseri ve Balıkesir'de büyüyen yapısıyla Türkiye'nin yükselen eğitim markalarından biridir. Her kampüsümüzde aynı eğitim kalitesini, aynı kurumsal disiplini ve aynı güven anlayışını yaşatıyoruz.",
  },
  { metin: "Velilerimizin beklentilerini çok iyi biliyoruz." },
  { metin: "Güvenli bir okul…" },
  { metin: "Nitelikli öğretmen kadrosu…" },
  { metin: "Yakından takip edilen öğrenciler…" },
  { metin: "Akademik başarı…" },
  { metin: "Yabancı dil…" },
  { metin: "Teknoloji…" },
  { metin: "Değerler eğitimi…" },
  { metin: "Tanılama ve yeteneğine göre yönlendirme (Yetenek keşfi)…" },
  { metin: "Ve çocuklarını geleceğin dünyasına hazırlayacak global bir vizyon…" },
  { metin: "İşte Kanguru Okulları tam olarak bu ihtiyaçlar üzerine inşa edilmiştir." },
  {
    metin:
      "Biz eğitimde yalnızca bugünü değil, geleceği planlıyoruz. Bu nedenle öğrencilerimizi ezberleyen değil; düşünen, sorgulayan, üreten, iletişim kurabilen ve dünyayı okuyabilen bireyler olarak yetiştiriyoruz.",
  },
  {
    metin:
      "Pi Konsept Türkiye için bir model olmuştur. Bu modelimiz; akademik başarı için gerekli her şeyi bir araya getiren çağdaş bir yaklaşımdır. Pi; gelişimin sonsuzluğunu temsil eder. Kanguru Pi Konsept ise öğrencilerimizin potansiyelini keşfeden, bireysel gelişimini destekleyen ve onları ulusal olduğu kadar uluslararası dünyaya da hazırlayan özel bir eğitim sistemidir.",
  },
  {
    metin:
      "Kanguru Okulları'nda her öğrenci bizim için özeldir. Güçlü rehberlik sistemi, yakın veli iletişimi, güvenli kampüs yapısı ve deneyimli eğitim kadrosuyla öğrencilerimize sadece bir okul değil; aidiyet hissedecekleri güçlü bir gelecek sunuyoruz.",
  },
  { metin: "Çünkü biz inanıyoruz;" },
  {
    metin: "İyi bir okul yalnızca ders anlatan değil, çocuğun hayatına yön veren okuldur.",
    vurgu: "koyu",
  },
  { metin: "Kanguru Okulları", vurgu: "marka" },
  { metin: "Başarılı ve Erdemli Nesiller", vurgu: "marka" },
  { metin: "1996'dan beri yeni bir geleceğin inşası için…" },
];

export const HAKKIMIZDA_ETIKETLERI = [
  "Kanguru Okulları",
  "Kanguru Hakkında",
  "Malatya Kanguru Okulları",
  "Kanguru Özel Okul",
];

export const VIZYON_MISYON_BLOKLARI: KurumsalBlok[] = [
  {
    baslik: "MİSYONUMUZ",
    metin:
      "Her öğrencinin potansiyelini keşfeden; akademik başarıyı değerler, karakter gelişimi ve yaşam becerileriyle bütünleştiren bir eğitim anlayışıyla geleceğe yön veren bireyler yetiştirmek.",
  },
  {
    baslik: "VİZYONUMUZ",
    metin:
      "Akademik başarı, güçlü kurumsal kültür ve yenilikçi eğitim yaklaşımıyla; öğrencilerin, velilerin ve eğitim camiasının güven duyduğu öncü bir eğitim markası olmak.",
  },
  {
    baslik: "KURUMSAL DURUŞ",
    metin:
      "“Kanguru Okulları; başarıyı karakterle tamamlayan, eğitimi geleceği inşa etmenin en güçlü yolu olarak gören bir eğitim hareketidir.”",
  },
];

/**
 * Manşet slider — görseller 1920×640, yazıları görselin içine gömülü geliyor.
 *
 * Bu yüzden slayt üzerine HTML başlık bindirilmiyor; `alt` metni görseldeki
 * bilgiyi ekran okuyucuya taşıyan tek kanal, boş bırakılmamalı.
 */
export const MANSET_SLIDELARI: Slide[] = [
  {
    gorselNotu: "2026-msu-web-site.jpg — 1920×640",
    gorsel: "/manset/2026-msu-web-site.jpg",
    alt: "2026 MSÜ gurur tablomuz: Türkiye 99.su ve Malatya 1.si, Türkiye 138.si ve Malatya 2.si",
    href: "/duyurular",
  },
  {
    gorselNotu: "ilk-binde-web.jpg — 1920×640",
    gorsel: "/manset/ilk-binde-web.jpg",
    alt: "2026 YKS ilk 1000 derecelerimiz: yedi öğrencimiz Türkiye genelinde ilk bine girdi",
    href: "/haberler",
  },
  {
    gorselNotu: "esma-nur-ertas-web.jpg — 1920×640",
    gorsel: "/manset/esma-nur-ertas-web.jpg",
    alt: "2026 YKS: Esma Nur Ertaş, TYT Malatya 1.si ve Türkiye 41.si",
    href: "/haberler",
  },
  {
    gorselNotu: "eylul-web.jpg — 1920×640",
    gorsel: "/manset/eylul-web.jpg",
    alt: "2026 YKS: Eylül Gündüz, Y-DİL Malatya 1.si",
    href: "/haberler",
  },
  {
    gorselNotu: "muhammed-web.jpg — 1920×640",
    gorsel: "/manset/muhammed-web.jpg",
    alt: "2026 YKS: Muhammed Yıldız, AYT Türkiye 1.si",
    href: "/haberler",
  },
  {
    gorselNotu: "emrullah-web.jpg — 1920×640",
    gorsel: "/manset/emrullah-web.jpg",
    alt: "2026 YKS: Emrullah Boğa, Y-TYT ek puanlı yerleştirmede Türkiye 1.si",
    href: "/haberler",
  },
  {
    gorselNotu: "emir-web.jpg — 1920×640",
    gorsel: "/manset/emir-web.jpg",
    alt: "2026 YKS: Emir Ömer Arslan, sayısalda Malatya 1.si",
    href: "/haberler",
  },
  {
    gorselNotu: "web-birinciler.jpg — 1920×640",
    gorsel: "/manset/web-birinciler.jpg",
    alt: "2026 LGS Türkiye 1.si iki öğrencimiz: Yusuf Bera Demirel ve Ali Camcı",
    href: "/haberler",
  },
  {
    gorselNotu: "web-birinciler-iokbs.jpg — 1920×640",
    gorsel: "/manset/web-birinciler-iokbs.jpg",
    alt: "2026 İOKBS Türkiye 1.si iki öğrencimiz: Helin Topal ve Zehra Rana Şireli",
    href: "/haberler",
  },
  {
    gorselNotu: "lgs-dereceler-site.jpg — 1920×640",
    gorsel: "/manset/lgs-dereceler-site.jpg",
    alt: "2025 LGS gurur tablomuz: 500 tam puanla Türkiye 1.si bir öğrenci ve yüzdelik dilim başarıları",
    href: "/haberler",
  },
];
