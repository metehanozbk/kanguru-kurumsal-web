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

Karara bağlananlar: video bölümü zemini paket lehine düz lacivert kaldı
(canlıdaki `bg-1.jpg` kullanılmadı); uydurma 7 içerikte yer tutucu korundu.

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

**Sıradaki iş — kalan 12 sayfanın `.dc.html` ile karşılaştırılması.** Ekran
görüntüsü alınamıyor (Browser paneli görünür değilken sayfa kare üretmiyor,
lazy-load da tetiklenmiyor), bu yüzden karşılaştırma DOM/hesaplanmış CSS
ölçümüyle yapılıyor — bu yöntem slider ve dekor hizalamasında işe yaradı.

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

*(Şu an boş.)*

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
