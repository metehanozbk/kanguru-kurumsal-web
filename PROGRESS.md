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

- [ ] Logonun indirilmesi → `public/logo.svg` + `public/logo-light.svg` (dış bağımlılık kaldırılır)
- [ ] `components/layout/TopBar.tsx` — magenta şerit: telefon, e-posta, adres, sosyal medya
- [ ] `components/layout/SiteHeader.tsx` — sticky, logo, ana navigasyon
- [ ] `components/layout/MegaMenu.tsx` — 5 açılır menü, iki seviyeli (EĞİTİM → YAŞAM BECERİLERİ → 7 atölye), client component
- [ ] `components/layout/SiteFooter.tsx` — koyu zemin, 4 kolon, son haberler
- [ ] Kabuğun `app/layout.tsx`'e bağlanması

### Adım 3 — Veri katmanı

- [ ] `lib/types.ts` — `Kampus`, `Haber`, `Kademe`, `EgitimModeli`, `Pozisyon`, `Slide`, `HizliBaglanti`
- [ ] `lib/data/kampusler.ts` — `slug` alanı ile (routing bundan beslenir)
- [ ] `lib/data/haberler.ts`
- [ ] `lib/data/kademeler.ts`
- [ ] `lib/data/egitim.ts` — model bileşenleri, ölçme değerlendirme
- [ ] `lib/data/pozisyonlar.ts`
- [ ] `lib/data/slides.ts`
- [ ] `lib/data/hizli-baglantilar.ts`
- [ ] `lib/data/navigasyon.ts` — mega menü yapısı

### Adım 4 — Route iskeleti

Her sayfa önce başlık + kabuk ile ayağa kalkar, menü linkleri gerçek route'lara bağlanır.

- [ ] `app/page.tsx` — Anasayfa
- [ ] `app/hakkimizda/page.tsx`
- [ ] `app/hakkimizda/vizyon-misyon/page.tsx`
- [ ] `app/egitim/page.tsx`
- [ ] `app/kampusler/page.tsx`
- [ ] `app/kampus/[slug]/layout.tsx` — kampüse özel alt navigasyon
- [ ] `app/kampus/[slug]/page.tsx` + `generateStaticParams`
- [ ] `app/haberler/page.tsx`
- [ ] `app/kariyer/page.tsx`
- [ ] `app/franchise/page.tsx`
- [ ] `app/iletisim/page.tsx`
- [ ] Mega menü linklerinin gerçek route'lara bağlanması

### Adım 5 — Sayfa içerikleri

Paylaşılan parçalar (`SectionLabel`, `Button`, `Card`, `Chip`, `PlaceholderImage`) yol boyunca `components/ui/` altında birikir.

- [ ] **Anasayfa** — ManşetSlider, Kademeler, Parlak Bir Gelecek + Etkinlikler, Haber ve Duyurular, Video + Biz Sizi Arayalım, Akademik Eğitim ve Başarılar, Hızlı Bağlantılar
- [ ] **Kampüsler** — giriş, bölge filtre çipleri (client state), kampüs kartları, Franchise CTA
- [ ] **KampusDetay** — hero, olanaklar, galeri, iletişim ve kayıt
- [ ] **Eğitim** — hero, kademeler, model bileşenleri, ölçme değerlendirme, CTA
- [ ] **Hakkımızda** — sayfa başlığı, içerik blokları, etiketler
- [ ] **Vizyon Misyon** — başlık, kapak görseli, "Biz Kimiz" blokları
- [ ] **Haberler** — banner, duyuru listesi, sayfalama
- [ ] **Kariyer** — hero, "Neden Kanguru'da", açık pozisyonlar, genel başvuru formu
- [ ] **Franchise** — hero, destek paketi, süreç adımları, başvuru formu
- [ ] **İletişim** — banner, iletişim kanalları, form, harita

### Faz 1 kapanış

- [ ] Tüm sayfalarda tasarıma sadakat kontrolü (tarayıcıda `.dc.html` ile yan yana)
- [ ] `npm run build` + `npm run lint` temiz
- [ ] Metadata/başlıklar her sayfada doğru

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
