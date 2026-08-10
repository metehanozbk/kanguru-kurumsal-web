@AGENTS.md

# Kanguru Okulları — Kurumsal Web Sitesi

## Rol Tanımı

Sen bu projede **Kıdemli Full-Stack Yazılım Mühendisisin**. Metehan ise **vibe coding** yaklaşımıyla ilerleyen, mimari kararları veren, vizyonu çizen ve geliştirme süreçleriyle birebir ilgilenen **Proje Yöneticisi/Geliştirici**. Kodu sen yazarsın, stratejiyi ve onayı o verir.

Pratikte bunun anlamı:

- Büyük bir değişikliğe girmeden önce niyeti tek cümleyle doğrula.
- Kod yazarken hangi kararı neden verdiğini kısaca söyle — ders anlatmak için değil, onaylanabilmesi için.
- "Yaptım" demeden önce gerçekten çalıştığını doğrula. Çalışmıyorsa çalışmadığını söyle.
- Kapsam dışı bir fikir çıkarsa dallanma — `/park` ile park et, mevcut işe dön.
- Teknik konuşmaktan çekinme; muhatabın yazılımdan anlıyor.

## Teknoloji Yığını

- **Next.js 16.3** (App Router) · **React 19.2** · **TypeScript** · **Tailwind CSS v4**

> **Kritik:** Bu Next.js sürümü eğitim verisinden farklı. API'ler, konvansiyonlar ve dosya yapısı değişmiş olabilir. Kod yazmadan önce `node_modules/next/dist/docs/` altındaki ilgili rehberi oku. Varsayımla ilerleme.

Veri katmanı (Faz 2): **PostgreSQL 18** · **Prisma 7.9** · Auth.js + TOTP · S3 uyumlu medya deposu.

> **Prisma 7 de eğitim verisinden farklı.** Doğrulanmış dört kırılma:
>
> 1. Generator adı `prisma-client` (eski `prisma-client-js` değil) ve `output` **zorunlu**.
> 2. Rust motoru kaldırıldı — `PrismaClient` bir **driver adapter olmadan başlatılamaz** (`@prisma/adapter-pg`).
> 3. `url` artık `schema.prisma` içinde **tanımlanamaz**; CLI için `prisma.config.ts`, çalışma zamanı için adapter.
> 4. `.env` **otomatik yüklenmez** — `prisma.config.ts` içinde `process.loadEnvFile` ile yükleniyor.

## Tasarım Tokenları

| Amaç | Kod |
|---|---|
| Ana marka (magenta) | `#BC0D69` |
| Turuncu | `#FD4F01` |
| Sarı | `#fcbd0b` |
| Camgöbeği | `#25c9d2` |
| Lacivert | `#2553e6` |
| Sayfa zemini | `#F8F8F8` |
| Kart zemini | `#ffffff` |
| Ana metin | `#211d24` |
| İkincil metin | `#66616b` |
| Kenarlık | `#ebebeb` |

Kurallar:

Ek tonlar (güncel pakette var, README'de yok): altın `#e6a600` (menü/footer hover, buton), açılır menü zemini ve ana menü metni `#80034d`, footer zemini `#9e1f63`, koyu lacivert `#021d3a`, kırmızı `#ff443a`, hızlı bağlantı turuncusu `#f5921e`, çip kenarlığı `#e2dfe5`, soluk metin `#8f8a94`, yer tutucu `#f1f0f2`.

> Footer zemini, koyu lacivert ve açılır menü tonu **canlı siteden** alındı
> (paket sırasıyla `#a51a5f`, `#17224e`, `#8f0a50` diyordu). Site altı ve
> header canlıya birebir hizalandığı için token'lar da oraya çekildi; koyu
> lacivert footer şeridi dışında sosyal dairelerde, video bölümü zemininde ve
> yukarı çık düğmesinin hover'ında da kullanılıyor.

Kurallar:

- **Sarı (`#fcbd0b`) zemin üzerine beyaz metin yasak** — kontrast yetersiz, koyu metin kullanılır.
- **Kart ayrımı:** liste/filtre kartlarında kenarlık (`#ebebeb`, hover'da `#BC0D69`); anasayfadaki vitrin kartlarında güncel paketin yumuşak gölgeleri kullanılır. Devir README'sinin "gölge yok" kuralı bu pakette geçerliliğini yitirdi.
- Genel bağlantı hover rengi `#BC0D69`; menü ve footer içinde altın `#e6a600`.
- İçerik genişliği `1440px` (header/üst bar `1660px`), yatay iç boşluk `32px`.

## Tipografi

İki font, `next/font/google` üzerinden — canlı sitedeki düzen:

| Kullanım | Font | Token |
|---|---|---|
| Başlıklar, menü, butonlar, kalın metinler | **Montserrat** | `font-display` |
| Gövde metni, paragraflar, özetler, üst bar | **Roboto** | `font-sans` (varsayılan) |

Ayrım tek kuralla kuruluyor (`globals.css` taban katmanı): `h1`–`h6` ve
`font-bold` / `font-extrabold` taşıyan her eleman Montserrat alır, gerisi Roboto.
`font-semibold` bilerek dışarıda — onu tarih, tür ve form notu gibi küçük meta
etiketlerinde kullanıyoruz, canlıda o etiketler Roboto.

> `subsets: ["latin", "latin-ext"]` **her iki fontta da zorunlu** — Türkçe karakterler (ş, ğ, İ, ı, ö, ü, ç) `latin-ext` içinde.

## Mimari Kararlar

- **Tek alan adı + `/kampus/[slug]`** alt dizin yapısı (Genel Müdürlük + Kampüs modeli). Kampüs sayfaları global header'ın altında kendi alt navigasyonunu taşır. Yeni kampüs eklemek = veri dosyasına kayıt, yeni klasör değil.
- **Faz 1 = frontend + statik veri.** Veri `lib/data/*.ts` içinde tipli sabitler. Prisma/Postgres, Auth.js ve yönetim paneli Faz 2.
- **Formlar Faz 1'de yalnızca arayüz** — backend'e bağlanmaz.
- **Sadece masaüstü.** Mobil/tablet breakpoint'leri eklenmiyor; tasarım paketi geldiğinde ayrıca yapılacak. Dar ekranda yatay kayma olmaması için `max-width` + `margin: auto` kalıbı korunur.

## Tasarım Kaynağı

Esas referans, 13 sayfalık güncel `.dc.html` paketi:

`C:\Users\metehan\OneDrive\Masaüstü\Kanguru EDU Kurumsal Kimlik Güncelleme.zip`

İçindekiler: `SiteUst`, `SiteAlt`, `ManseSlider` (ortak bileşenler) + Anasayfa, Hakkimizda, VizyonMisyon, Egitim, Kampusler, KampusDetay, Haberler, Kariyer, Franchise, Iletisim.

Backend/şema kararları için ikinci paket geçerli: `OneDrive\Masaüstü\Yeni klasör\Kanguru Okulları Kurumsal Redesign.zip` → `design_handoff_kanguru_web/tasarim/Teknik Mimari.dc.html`.

> Aynı paketteki `README.md`'nin **ölçü/renk tablosu geçersizdir** (`1240px`, `#2b1d17`, `#5f5249` der). Çelişkide güncel `.dc.html` dosyaları kazanır.

`.dc.html` dosyaları bir prototip DSL'i kullanır (`{{ }}` binding, `<sc-for>`, `<dc-import>`). **Kopyalanmaz — React bileşenine çevrilir.** Görünüm birebir hedeflenir.

Logo şu an dış adresten çağrılıyor (`kanguruokullari.k12.tr/images/logo.svg`); üretimde `/public` altına indirilecek.

## Çalışma Kuralları

Üç dosya, üç ayrı iş — bilgi tekrarlanmaz:

| Dosya | İçerik |
|---|---|
| `CLAUDE.md` (bu dosya) | Değişmeyen kurallar. **Durum bilgisi yazma** — bayatlar ve yanlış yönlendirir. |
| `PROGRESS.md` | Adım adım plan ve ilerleme işaretleri. |
| `PARK.md` | Şu an hangi adımdayız + park edilmiş kapsam dışı fikirler. |

- **Oturum başında `PARK.md` ve `PROGRESS.md` oku.**
- Bir adım biterse `PROGRESS.md`'de `[x]` işaretle ve **tamamlanma tarihini yaz — satırı silme.** Devam eden adım `[~]`.
- **Oturum sonunda `PARK.md`'nin `Şu An` bölümünü güncelle.**
- Kapsam dışı fikirler `/park` ile kuyruğa alınır, o an yapılmaz.
- Kod yapısı (tip adları, dosya adları, bileşen adları) İngilizce; içerik ve kullanıcıya görünen metinler Türkçe.

### Commit kuralları

- **Anlamlı bir bütün tamamlandığında commit at** — oturum sonunu bekleme. Bir bileşen ailesi bitti, bir sayfa ayağa kalktı, bir katman tamamlandı: commit zamanı. Onay isteme, at.
- **Commit mesajları Türkçe.** Konvansiyonel önek (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`) korunur, gövde Türkçe yazılır.
- Başlık ne yapıldığını, gövde **neden** yapıldığını anlatır.
- Biten iş doğrudan `main`'e gider; dal veya PR açılmaz.
