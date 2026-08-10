# PARK — Kanguru Kurumsal Web

> Bu dosya **şu an ne yaptığımızı** ve **park edilmiş görevleri** tutar.
> Adım adım plan ve ilerleme → `PROGRESS.md` · Kurallar ve mimari kararlar → `CLAUDE.md`
> Her bilgi tek dosyada yaşar; burada plan tablosu, orada durum satırı tutulmaz.

---

## Şu An

**Faz 1 · Adım 1 bitti, sıradaki Adım 2 (ortak kabuk).** (Son güncelleme: 2026-08-10)

Adım 0 doğrulaması yapıldı (App Router, Metadata API, `next/font/google`).
`generateStaticParams` ve `next/image` bölümleri sıraları geldiğinde okunacak.

Adım 1 tamamlandı: tasarım tokenları, Montserrat, `lang="tr"` + metadata, `.ph`
yardımcısı. `app/page.tsx` şu an **geçici bir doğrulama sayfası** — Adım 4'te
gerçek Anasayfa yerine geçecek, kalıcı sanılmasın.

**Sıradaki — Adım 2:** logonun `/public` altına indirilmesi, `TopBar`,
`SiteHeader`, `MegaMenu`, `SiteFooter` ve kabuğun `app/layout.tsx`'e bağlanması.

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
