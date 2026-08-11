# PARK — Kanguru Kurumsal Web

> Bu dosya **şu an ne yaptığımızı** ve **park edilmiş görevleri** tutar.
> Adım adım plan ve ilerleme → `PROGRESS.md` · Kurallar ve mimari kararlar → `CLAUDE.md`
> Her bilgi tek dosyada yaşar; burada plan tablosu, orada durum satırı tutulmaz.

---

## Şu An

**Faz 1'in sayfa kapsamı bitti.** (Son güncelleme: 2026-08-10)

Adım 0–5 tamamlandı: veri katmanı, ortak kabuk, 35 route ve tüm sayfa
içerikleri tasarım paketine göre yazıldı. `next build` ve `eslint` temiz;
15 route curl ile doğrulandı (200 + doğru başlık + doğru içerik).

**Kampüs ≠ kademe** ayrımı veri katmanının merkezinde: `/kampus/[slug]` ve
`/kademe/[slug]` iki bağımsız route ailesi, ilişki tek yönlü türetiliyor.
Mega menü her iki listeyi ayrı ayrı veriden çekiyor.

**Görsel sadakat turu başladı.** Anasayfa canlı site
(`kanguruokullari.k12.tr`) ve tasarım paketiyle karşılaştırıldı: bölüm sırası
birebir uyuyor, tek fark manşet slider'daydı ve paket lehine düzeltildi
(nokta göstergesi kaldırıldı, çıplak `‹ ›` oklar, magenta yer tutucu, 550ms).

Karara bağlanan iki nokta: otomatik geçiş **6 sn** (canlıdaki 10 sn değil) ve
manşet görsellerine **koyu katman uygulanmıyor** (canlıda %40 var, ama
görsellerin yazısı içine gömülü geliyor).

**Görseller yerine oturdu.** Canlı sitenin görsel seti
(`OneDrive\Masaüstü\Yeni klasör\Yeni klasör (2)\images`) incelendi ve projeye
alındı: 10 manşet, 4 kademe kartı, 6 haber/duyuru, 3 etkinlik, dekoratif öğrenci
grubu, favicon, OG görseli, footer ajans logosu. Üst bar/WhatsApp PNG ikonları
alınmadı — projede inline SVG seti var.

Uydurma 7 içerikte yer tutucu korundu. Video bölümü zemini önce paket lehine
düz lacivert bırakılmıştı; 2026-08-11'de karar değişti ve canlıdaki `bg-1.jpg`
kampüs binası fotoğrafı `public/dekor/kampus-binasi.jpg` olarak alındı.

**Animasyonlar da canlı siteden alındı.** Kart hover dili paketin
`translateY(-4px)`'inden canlının görsel zoom'una çevrildi (bilinçli sapma).
Header yapışma animasyonu, yukarı çık düğmesinin scroll'la belirmesi ve hızlı
bağlantı kutularının renk geçişi eklendi. Canlıdaki `animate.css` + `wow.js`
ölü kod olduğu için alınmadı; preloader da canlıda kapalı.

**Ortak kabuk canlıya hizalandı.** Üst bar, header (yükseklik, logo, menü
aralığı/tipografi/renk, arama konumu), açılır menünün başlangıç noktası ve
footer canlı siteyle ölçülerek eşitlendi. Üç token canlıya çekildi:
footer `#9e1f63`, koyu lacivert `#021d3a`, açılır menü `#80034d`.
Menü canlıdaki yedi başlığa indi; `KADEMELER` EĞİTİM'in altına taşındı,
yerine `/neden-kanguru` (+ `/basarilarimiz`) açıldı — toplam 37 route.

**Tipografi iki fonta çıktı.** Canlı site Montserrat'ı yalnızca başlık, menü ve
butonlarda kullanıyor; gövde metinlerinin tamamı Roboto. Ayrım tek taban
kuralıyla kuruldu (`h1`–`h6` + `font-bold`/`font-extrabold` → Montserrat),
77 ayrı yere sınıf eklenmedi. `font-semibold` bilerek dışarıda.

**Hover dili canlıdan.** Kartlarda görsel zoom + başlık turuncusu, butonlarda
zemin magentaya, footer listelerinde 6px sağa kayma, etkinlik başlıklarında
turuncu. Hepsi gerçek fare hover'ıyla ölçülerek doğrulandı.

**Sıradaki iş — kalan 12 sayfanın `.dc.html` ile karşılaştırılması.** Anasayfa
ve ortak kabuk bitti; hakkımızda, vizyon-misyon, eğitim, kademe, kampüsler,
kampüs detayı (4 alt sayfa), haberler, duyurular, kariyer, franchise, iletişim
kaldı.

Ekran görüntüsü panel açıkken alınabiliyor ama ~%15 ölçekte üretiliyor, piksel
karşılaştırmasına yetmiyor; karşılaştırma DOM/hesaplanmış CSS ölçümüyle
yapılıyor. Gerçek fare hover'ı **yalnızca panel kendi doğal boyutundayken**
tetikleniyor — `resize_window` ile 1440/1900'e çıkarıldığında `:hover` zinciri
boş dönüyor. Hover testi için panel doğal boyutta bırakılmalı.

Kampüs, galeri, eğitim, kariyer ve franchise sayfalarındaki yer tutucuların
canlı sitede karşılığı yok; kurumdan fotoğraf gelmesini bekliyor.

---

### Faz 2'den bekleyen tek şey

Veri katmanı iskeleti Faz 1'in arasına sıkıştırıldı (şema, `prisma.config.ts`,
`lib/db.ts`, `.env.example`) — böylece Faz 1'de yazılacak `lib/data/*.ts`
sabitleri aynı modelden türeyecek.

**Metehan'ı bekleyen:** `.env` doldurulup `kanguru_dev` veritabanının açılması.
O yapılana kadar göç (`prisma migrate dev`) çalıştırılmıyor; Auth.js ve S3 de
sıraya girmedi.

Adımların tamamı ve ilerleme işaretleri → **`PROGRESS.md`**

---

## Park Edilenler

Format:

```
- [ ] YYYY-MM-DD · [ETİKET] · P# — Görev başlığı
      Dosya: ilgili/dosya/yolu.tsx
      Bağlam: neden park edildi, o an ne düşünülüyordu, ne denenecek
```

**Etiketler:** `ÖN YÜZ` · `VERİ` · `İÇERİK` · `ALTYAPI` · `SEO`
**Öncelik:** `P1` bu fazı bloke ediyor · `P2` bu fazda yapılmalı · `P3` olsa güzel

- [ ] 2026-08-10 · [ÖN YÜZ] · P2 — Buton taban stilini canlıya çek
      Dosya: `components/ui/Buton.tsx`
      Bağlam: Buton hover'ı canlıya hizalandı (zemin+kenarlık magentaya, 0.4s)
      ama taban stili paketten geliyor: bizde altın `#e6a600`, 13.5px metin,
      15/26px dolgu, 6px köşe. Canlıda turuncu `#f7941d`, 16px metin, 0-35px
      dolgu + 50px satır yüksekliği, 5px köşe. Sadece hover sorulduğu için
      tabana dokunulmadı. Yapılırsa butonun geçtiği her sayfa etkilenir
      (anasayfa, kademe, eğitim, hakkımızda, kampüs detayı, franchise, kariyer).

- [ ] 2026-08-10 · [ÖN YÜZ] · P3 — Tipografi ölçeklerini canlıya çek
      Dosya: `app/globals.css`, sayfa bileşenleri
      Bağlam: Font aileleri artık birebir (Montserrat + Roboto) ama boyut ve
      ağırlıklar paketten geliyor: kart başlığı bizde 20px/800 canlıda 20px/600,
      sayfa başlığı 46px/800 canlıda 48px/700, kart özeti 14px canlıda 16px,
      tarih etiketi 13px/600 canlıda 15px/400. Tek tek değil bütün olarak
      karar verilmeli — sitenin tipografik ölçeğini baştan sona değiştirir.

- [ ] 2026-08-10 · [ÖN YÜZ] · P3 — EĞİTİM açılır menüsü 12 öğeye çıktı
      Dosya: `lib/data/navigasyon.ts`, `components/layout/MegaMenu.tsx`
      Bağlam: Menü canlıdaki yedi başlığa indirilirken KADEMELER kendi öğesi
      olmaktan çıkıp EĞİTİM'in altına taşındı; liste 6 model + 6 kademe = 12
      satır oldu ve dikeyde uzun duruyor. İki kolona bölmek ya da kademeleri
      ikinci seviyeye (`altAlt`) almak denenebilir — ikinci seviye şu an Yaşam
      Becerileri atölyeleri tarafından kullanılıyor, çakışmaya dikkat.

- [ ] 2026-08-10 · [ÖN YÜZ] · P3 — İletişim kolonu bağlantılarına kayma efekti
      Dosya: `components/layout/SiteFooter.tsx`
      Bağlam: Footer'daki "Son Haber ve Duyurular" ve "Menü" listelerine 6px
      sağa kayma hover'ı eklendi. İletişim kolonundaki telefon ve e-posta
      bağlantıları dışarıda kaldı — orada ok yerine ikon var ve ikon 30px'lik
      sabit bir grid kolonunda duruyor, aynı kayma farklı görünür. Denenirse
      ikonun mu yoksa yalnızca metnin mi kayacağına karar verilmeli.

- [ ] 2026-08-10 · [İÇERİK] · P3 — Footer haber başlıklarını kelime sınırında kırp
      Dosya: `components/layout/SiteFooter.tsx`
      Bağlam: Canlı site footer'daki başlıkları 30 karakterde, kelime ortasından
      kesiyor ("NİL ARYA ŞAHİN'İN KİŞİSEL SERG"). Bu bir kusur olduğu için
      taşınmadı, bizde başlıklar tam görünüyor ve uzun olanlar iki satıra
      taşıyor. İstenirse kelime sınırında kesip "…" ekleyen bir yardımcı
      yazılabilir — `lib/` altında, Faz 2'de veritabanından gelen başlıklar
      için de kullanılır.

---

## Tamamlananlar

*(Bu bölüm yalnızca park kuyruğundan çıkan görevler içindir. Planlı adımların ilerlemesi `PROGRESS.md`'de tutulur.)*

- [x] 2026-08-10 · [ALTYAPI] · P3 — Satır sonları `.gitattributes` ile sabitlendi
      Dosya: `.gitattributes`
      Sonuç: `* text=auto eol=lf` + ikili dosya işaretleri. Asıl sebep
      `core.autocrlf=true` idi; depo yerelinde `false` yapıldı ve çalışma kopyası
      yeniden checkout edilerek LF'e çevrildi. "LF will be replaced by CRLF"
      uyarısı artık çıkmıyor.

---

## Sonraki Fazlar

Faz 2 (veritabanı, auth, yönetim paneli, form backend'leri) ve Faz 3 (mobil, çok dil, SEO) **bilinçli olarak ertelenmiş kapsamdır** — park edilmiş görev değil. Faz 1 kapanmadan açılmaz.

Ayrıntılı liste → `PROGRESS.md`

Buraya bu kapsama giren bir fikir park etme; zaten planda var.
