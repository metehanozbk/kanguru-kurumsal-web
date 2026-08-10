# PROGRESS — Kanguru Kurumsal Web

Projenin adım adım planı ve ilerleme durumu.

**Kural:** Tamamlanan adım **silinmez**, `[x]` ile işaretlenir ve yanına tamamlanma tarihi yazılır. Böylece neyin ne zaman yapıldığı geriye dönük görünür kalır.

| İşaret | Anlamı |
|---|---|
| `[ ]` | Yapılmadı |
| `[~]` | Devam ediyor |
| `[x]` | Tamamlandı ✅ |

İlgili dosyalar: kurallar → `CLAUDE.md` · anlık odak ve park kuyruğu → `PARK.md`

---

## Faz 0 — Hazırlık ✅

- [x] Tasarım paketinin (13 sayfalık `.dc.html`) analizi — 2026-08-08
- [x] Kaynak çelişkisinin çözülmesi (güncel paket esas, devir README ölçüleri geçersiz) — 2026-08-08
- [x] Mimari kararlar: Faz 1 statik veri, `/kampus/[slug]`, sadece masaüstü — 2026-08-08
- [x] `CLAUDE.md` proje kuralları — 2026-08-08
- [x] `PARK.md` görev park sistemi — 2026-08-08
- [x] `/park` slash komutu (`.claude/skills/park/SKILL.md`) — 2026-08-08
- [x] `PROGRESS.md` ilerleme takibi — 2026-08-08
- [x] Kişisel hafıza dosyaları (çalışma tarzı, tasarım kaynağı, mimari kararlar) — 2026-08-08

---

## Faz 1 — Frontend + Statik Veri

### Adım 0 — Next.js 16 dokümantasyon doğrulaması

- [x] `node_modules/next/dist/docs/01-app` — App Router yapısı ve konvansiyonlar — 2026-08-10
- [x] Metadata API (`generateMetadata`, `Metadata` tipi) — 2026-08-10
- [x] `next/font/google` kullanımı — 2026-08-10
- [ ] Dinamik route + `generateStaticParams` (kampüs sayfaları için) — Adım 4'te okunacak
- [ ] `next/image` — yer tutucu ve gerçek görsel stratejisi — Adım 5'te okunacak

> Doğrulanan: `LayoutProps<"/">` global tipi Next 16'da hazır geliyor (elle prop
> tipi yazılmıyor). Variable font'larda `weight` verilmez, tam eksen gelir.

> Bu sürüm eğitim verisinden farklı; varsayımla ilerlemek yerine doğrulanacak.

### Adım 1 — Tasarım sistemi temeli

- [x] `app/globals.css` — Tailwind v4 `@theme` blokları ile token tanımı
      (`--color-brand #BC0D69`, `--color-ink #211d24`, `--color-muted #66616b`,
      `--color-line #ebebeb`, `--color-surface #F8F8F8`, ikincil renkler) — 2026-08-10
      + `--container-content 1440px` / `--container-wide 1660px` → `max-w-content`, `max-w-wide`
- [x] Dark mode bloğunun kaldırılması (kurumsal site tek temalı) — 2026-08-10
- [x] Geist → **Montserrat** geçişi (`next/font/google`, 400–800, `latin` + `latin-ext`) — 2026-08-10
- [x] `.ph` çizgili görsel yer tutucu yardımcı sınıfı (`@utility ph`) — 2026-08-10
- [x] `app/layout.tsx` — `lang="tr"`, gerçek metadata, boilerplate temizliği — 2026-08-10

> `app/page.tsx` şu an **geçici bir token doğrulama sayfası**. Adım 4'te gerçek
> Anasayfa yerine geçecek.
>
> Tarayıcıda ölçülerek doğrulandı: Montserrat yüklü, `lang="tr"`, zemin `#F8F8F8`,
> metin `#211d24`, `max-w-content` 1440px, yatay iç boşluk 32px, kart hover
> kenarlığı `#BC0D69`, bağlantı hover `#FD4F01`, sarı zeminde koyu metin,
> dar ekranda yatay kayma yok.

### Adım 2 — Ortak kabuk

- [x] Logonun indirilmesi → `public/logo.svg` + `public/logo-light.svg` — 2026-08-10
- [x] `components/layout/TopBar.tsx` — magenta şerit: telefon, e-posta, adres, sosyal — 2026-08-10
- [x] `components/layout/SiteHeader.tsx` — sticky, logo, arama — 2026-08-10
- [x] `components/layout/MegaMenu.tsx` — iki seviyeli, veriden türeyen açılır menüler — 2026-08-10
- [x] `components/layout/SiteFooter.tsx` — 4 kolon, son içerikler, telif şeridi — 2026-08-10
- [x] Kabuğun `app/layout.tsx`'e bağlanması + `SabitAksiyonlar` (WhatsApp, yukarı) — 2026-08-10
- [x] `components/ui/Icon.tsx` — Font Awesome CDN yerine inline SVG set — 2026-08-10

### Adım 3 — Veri katmanı

- [x] `lib/types.ts` — Faz 2 şemasıyla hizalı tipler — 2026-08-10
- [x] `lib/data/kampusler.ts` — 5 kampüs + `kampuslerByKademe` ilişkisi — 2026-08-10
- [x] `lib/data/kademeler.ts` — 6 kademe, kampüsten bağımsız — 2026-08-10
- [x] `lib/data/icerikler.ts` — haber + duyuru tek listede, `tur` ile ayrılıyor — 2026-08-10
- [x] `lib/data/egitim.ts` — model bileşenleri, ölçme değerlendirme, başarılar — 2026-08-10
- [x] `lib/data/kariyer.ts`, `franchise.ts`, `kurumsal.ts`, `kurum.ts` — 2026-08-10
- [x] `lib/data/navigasyon.ts` — mega menü kademe/kampüs listelerinden türüyor — 2026-08-10
- [x] `lib/renk.ts` (aksan → sınıf), `lib/tarih.ts` (hydration güvenli biçimleyici) — 2026-08-10

> **Kampüs ≠ kademe.** İki bağımsız varlık; ilişki tek yönlü
> (`Kampus.kademeSluglari`). Yeni kampüs kademe menüsünü, yeni kademe kampüs
> menüsünü etkilemiyor.

### Adım 4 — Route iskeleti

Her sayfa önce başlık + kabuk ile ayağa kalkar, menü linkleri gerçek route'lara bağlanır.

- [x] `app/page.tsx` — Anasayfa — 2026-08-10
- [x] `app/hakkimizda/page.tsx` + `vizyon-misyon/` — 2026-08-10
- [x] `app/egitim/page.tsx` — 2026-08-10
- [x] `app/kademe/[slug]/page.tsx` — kademenin kendi route'u — 2026-08-10
- [x] `app/kampusler/page.tsx` — 2026-08-10
- [x] `app/kampus/[slug]/layout.tsx` — hero + alt navigasyon — 2026-08-10
- [x] `app/kampus/[slug]/` — `page`, `olanaklar`, `galeri`, `iletisim` — 2026-08-10
- [x] `app/haberler/page.tsx` + `app/duyurular/page.tsx` — 2026-08-10
- [x] `app/kariyer/page.tsx`, `app/franchise/page.tsx`, `app/iletisim/page.tsx` — 2026-08-10
- [x] Mega menü linklerinin gerçek route'lara bağlanması — 2026-08-10

> Kampüs alt bölümleri sayfa içi çapa değil **ayrı route** oldu — her bölümün
> kendi URL'i ve metadata'sı var. `generateStaticParams` ile 5 kampüs × 4 bölüm
> + 6 kademe build'de üretiliyor; toplam 35 sayfa.

### Adım 5 — Sayfa içerikleri

Paylaşılan parçalar (`SectionLabel`, `Button`, `Card`, `Chip`, `PlaceholderImage`) yol boyunca `components/ui/` altında birikir.

- [x] **Anasayfa** — slider, kademeler, Parlak Bir Gelecek + Etkinlikler, haber şeridi, video + Biz Sizi Arayalım, Akademik Eğitim/Başarılar, hızlı bağlantılar — 2026-08-10
- [x] **Kampüsler** — bölge filtre çipleri (client state), kampüs kartları, Franchise CTA — 2026-08-10
- [x] **Kampüs detayı** — hero, genel bakış, olanaklar, galeri, iletişim + ön kayıt — 2026-08-10
- [x] **Kademe** — hero, model bileşenleri, açık olduğu kampüsler — 2026-08-10
- [x] **Eğitim** — kademeler, model bileşenleri, ölçme değerlendirme, CTA — 2026-08-10
- [x] **Hakkımızda** — kurumsal metin, vurgu paragrafları, etiketler — 2026-08-10
- [x] **Vizyon Misyon** — kapak görseli, üç blok — 2026-08-10
- [x] **Haberler / Duyurular** — tür bazlı süzme, paylaşılan sayfalama — 2026-08-10
- [x] **Kariyer** — avantajlar, açık pozisyonlar, genel başvuru — 2026-08-10
- [x] **Franchise** — destek paketi, dört adımlı süreç, başvuru — 2026-08-10
- [x] **İletişim** — kanallar, kampüs kısayolları, bilgi formu, harita — 2026-08-10

### Faz 1 kapanış

- [~] Tüm sayfalarda tasarıma sadakat kontrolü (tarayıcıda `.dc.html` ile yan yana)
      - [x] Anasayfa bölüm sırası canlı site + paketle karşılaştırıldı, uyumlu — 2026-08-10
      - [x] Manşet slider paketle hizalandı: nokta kaldırıldı, çıplak `‹ ›` oklar,
            magenta yer tutucu, 550ms geçiş — 2026-08-10
      - [ ] Diğer 12 sayfanın `.dc.html` ile karşılaştırılması
- [x] `npm run build` + `npm run lint` temiz — 2026-08-10
- [x] Metadata/başlıklar her sayfada doğru (15 route curl ile doğrulandı) — 2026-08-10
- [~] Gerçek fotoğraflar geldiğinde yer tutucuların `next/image` ile değişmesi
      - [x] 10 manşet görseli (1920×640) + 4 kademe kartı — 2026-08-10
      - [x] 6 haber/duyuru + 3 etkinlik görseli, `KartGorseli` ortak bileşeni — 2026-08-10
      - [x] Dekoratif öğrenci grubu, favicon, OG görseli, footer ajans logosu — 2026-08-10
- [x] Canlı sitedeki animasyon efektleri (kart hover zoom, yapışkan header,
      yukarı çık düğmesi, hızlı bağlantı renk geçişi) — 2026-08-10
- [x] Ortak kabuk canlıya hizalandı: üst bar, header, açılır menü konumu,
      footer; `/neden-kanguru` + `/basarilarimiz` eklendi — 2026-08-10
- [x] İki fontlu tipografi (Montserrat başlık + Roboto gövde) — 2026-08-10
- [x] Hover dili canlıdan: kart/etkinlik başlıkları, butonlar, footer
      listeleri — 2026-08-10
      - [ ] Kampüs, galeri, eğitim, kariyer, franchise sayfalarındaki yer tutucular
            *(canlı sitede karşılığı yok — kurumdan fotoğraf bekliyor)*
- [ ] Görsel karşılaştırma: tarayıcı önizlemesi bu oturumda çalışmadı, sayfalar
      HTML düzeyinde doğrulandı — piksel karşılaştırması yapılmadı

---

## Faz 2 — Backend ve Yönetim *(başlamadı)*

Kapsam `Teknik Mimari.dc.html` içinde tanımlı. Faz 1 kapanmadan açılmaz.

- [~] PostgreSQL + Prisma şeması (`campuses`, `users`, `posts`, `pages`, `media`, `galleries`, `staff`, `leads`, `content_revisions`, `audit_logs`)
      - [x] `prisma/schema.prisma` — 10 tablo + `gallery_items`, 4 enum, kampüs kırılımı — 2026-08-10
      - [x] `prisma.config.ts`, `lib/db.ts` (PrismaPg adapter singleton), `.env.example` — 2026-08-10
      - [ ] `.env` doldurulup `kanguru_dev` veritabanının oluşturulması *(Metehan)*
      - [ ] İlk göç: `npx prisma migrate dev --name init`
      - [ ] Tohum verisi (`prisma/seed.ts`) — Faz 1'deki `lib/data/*.ts` sabitlerinden türetilecek
- [ ] Auth.js + TOTP, rol katmanı (`super_admin`, `hq_editor`, `campus_admin`, `campus_editor`)
- [ ] Kampüs bazlı izin kısıtı — veri katmanında zorunlu
- [ ] Form backend'leri (Biz Sizi Arayalım, Franchise, İletişim, Kariyer) + hız sınırı
- [ ] Yönetim paneli — haber/duyuru, medya kütüphanesi, kampüs künyesi
- [ ] İçerik akışı: taslak → onay → yayın → arşiv + sürüm geçmişi
- [ ] S3 uyumlu medya deposu, yüklemelerin sunucuda yeniden işlenmesi
- [ ] Yedekleme, denetim kaydı, KVKK saklama/silme akışı

---

## Faz 3 — Sonraki *(tasarım bekleniyor)*

- [ ] Mobil ve tablet kırılımları
- [ ] Çok dil desteği (TR / EN / AR)
- [ ] Kampüs bulucu harita
- [ ] SEO: sitemap, structured data, OG görselleri
- [ ] Erişilebilirlik denetimi
