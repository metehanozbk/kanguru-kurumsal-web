const AYLAR = [
  "Ocak",
  "Şubat",
  "Mart",
  "Nisan",
  "Mayıs",
  "Haziran",
  "Temmuz",
  "Ağustos",
  "Eylül",
  "Ekim",
  "Kasım",
  "Aralık",
];

/**
 * ISO tarihi ("2026-06-04") → "04 Haziran 2026".
 *
 * `Intl.DateTimeFormat` yerine elle biçimleniyor: sunucu ve tarayıcı farklı
 * ICU sürümleri taşıdığında çıktı ayrışıp hydration uyumsuzluğu üretebiliyor.
 * Sabit liste bu riski tamamen kaldırıyor.
 */
export function tarihiBicimle(iso: string): string {
  const [yil, ay, gun] = iso.split("-");
  const ayAdi = AYLAR[Number(ay) - 1];
  if (!ayAdi) return iso;
  return `${gun} ${ayAdi} ${yil}`;
}
