# PARK — Kanguru Kurumsal Web

> Bu dosya **şu an ne yaptığımızı** ve **park edilmiş görevleri** tutar.
> Adım adım plan ve ilerleme → `PROGRESS.md` · Kurallar ve mimari kararlar → `CLAUDE.md`
> Her bilgi tek dosyada yaşar; burada plan tablosu, orada durum satırı tutulmaz.

---

## Şu An

**Faz 1 · Adım 1 — Tasarım sistemi temeli**

`app/globals.css` içine Tailwind v4 `@theme` tokenları, Geist → Montserrat geçişi (`latin-ext` ile), `app/layout.tsx` içinde `lang="tr"` + gerçek metadata.

Öncesinde **Adım 0**: `node_modules/next/dist/docs/` altından App Router, metadata, `next/font` ve dinamik route bölümleri okunacak.

**Sonraki:** Adım 2 — `SiteUst` (üst bar + sticky header + mega menü) ve `SiteAlt` (footer) bileşenleri.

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

*(Kuyruk şu an boş. `/park <fikir>` ile ekle.)*

---

## Tamamlananlar

*(Bu bölüm yalnızca park kuyruğundan çıkan görevler içindir. Planlı adımların ilerlemesi `PROGRESS.md`'de tutulur.)*

*(Şu an boş.)*

---

## Sonraki Fazlar

Faz 2 (veritabanı, auth, yönetim paneli, form backend'leri) ve Faz 3 (mobil, çok dil, SEO) **bilinçli olarak ertelenmiş kapsamdır** — park edilmiş görev değil. Faz 1 kapanmadan açılmaz.

Ayrıntılı liste → `PROGRESS.md`

Buraya bu kapsama giren bir fikir park etme; zaten planda var.
