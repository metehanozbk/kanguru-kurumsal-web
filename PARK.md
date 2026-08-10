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

**Sıradaki iş — görsel sadakat turu.** Tarayıcı önizlemesi bu oturumda
çalışmadı (port çakışması + izin kontrolü), bu yüzden sayfalar yalnızca HTML
düzeyinde doğrulandı. `.dc.html` dosyalarıyla yan yana piksel karşılaştırması
yapılmadı — bir sonraki oturumun ilk işi bu.

Ardından: gerçek fotoğraflar geldiğinde yer tutucuların `next/image` ile
değişmesi.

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

- [ ] 2026-08-08 · [ALTYAPI] · P3 — Satır sonlarını `.gitattributes` ile sabitle
      Dosya: `.gitattributes` (henüz yok, kök dizin)
      Bağlam: İlk push sırasında Git her dosya için "LF will be replaced by CRLF"
      uyarısı verdi. Windows'ta zararsız, ama başka bir makineden veya CI'dan
      katkı gelirse tüm dosyalar sahte "değişmiş" görünür. Çözüm tek satır:
      `* text=auto eol=lf`. Tek geliştirici olduğumuz sürece acil değil.

---

## Tamamlananlar

*(Bu bölüm yalnızca park kuyruğundan çıkan görevler içindir. Planlı adımların ilerlemesi `PROGRESS.md`'de tutulur.)*

*(Şu an boş.)*

---

## Sonraki Fazlar

Faz 2 (veritabanı, auth, yönetim paneli, form backend'leri) ve Faz 3 (mobil, çok dil, SEO) **bilinçli olarak ertelenmiş kapsamdır** — park edilmiş görev değil. Faz 1 kapanmadan açılmaz.

Ayrıntılı liste → `PROGRESS.md`

Buraya bu kapsama giren bir fikir park etme; zaten planda var.
