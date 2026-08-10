# PARK — Kanguru Kurumsal Web

> Bu dosya **şu an ne yaptığımızı** ve **park edilmiş görevleri** tutar.
> Adım adım plan ve ilerleme → `PROGRESS.md` · Kurallar ve mimari kararlar → `CLAUDE.md`
> Her bilgi tek dosyada yaşar; burada plan tablosu, orada durum satırı tutulmaz.

---

## Şu An

**Faz 1 · Adım 0'dan devam edilecek.** (Son güncelleme: 2026-08-10)

Faz 0 kapandı. Araya **Faz 2'nin veri katmanı iskeleti** girdi: `Teknik Mimari` dokümanı paylaşıldığında şema önden yazıldı ki Faz 1'de `lib/data/*.ts` içine gelecek statik sabitler aynı modelden türesin ve Faz 2'ye geçişte veri modeli yeniden yazılmasın. Yazılanlar: `prisma/schema.prisma`, `prisma.config.ts`, `lib/db.ts`, `.env.example`.

**Bilinçli olarak yapılmayanlar:** göç çalıştırılmadı, Auth.js ve S3 bağlanmadı. `.env` yok — Postgres parolasını Metehan girecek. `app/` hâlâ create-next-app boilerplate'i.

**Devam edilecek yer — Adım 0:** `node_modules/next/dist/docs/` altından App Router, Metadata API, `next/font/google` ve `generateStaticParams` bölümleri okunacak. Bu sürüm eğitim verisinden farklı, varsayımla ilerlenmeyecek.

**Ardından Adım 1:** `app/globals.css` içine Tailwind v4 `@theme` tokenları, Geist → Montserrat geçişi (`latin` + `latin-ext`), `app/layout.tsx` içinde `lang="tr"` + gerçek metadata.

**Sonraki:** Adım 2 — `SiteUst` (üst bar + sticky header + mega menü) ve `SiteAlt` (footer).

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
