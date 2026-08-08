---
name: park
description: Aklına gelen kapsam dışı bir işi, üzerinde çalıştığın işi bölmeden PARK.md kuyruğuna al; ya da kuyruğu listeleyip bir göreve geç. Kullanıcı "/park", "şunu park et", "bunu not al sonra bakarız", "park listesinde ne var" dediğinde çalışır.
---

# Park — görev park etme sistemi

`PARK.md` bu projenin durum ve kuyruk dosyasıdır. Bu komut onu senin yerine yönetir.

## İki mod

### A) `/park <fikir>` — argüman VAR: kuyruğa al

1. `PARK.md` dosyasını oku.
2. `## Park Edilenler` bölümüne yeni bir kayıt ekle. **Üç alanı da kullanıcıya sormadan sen doldur** — bütün mesele akışı bölmemek:

   - **Tarih** — bugünün tarihi, `YYYY-MM-DD`.
   - **Etiket** — fikrin içeriğine göre: `ÖN YÜZ` (görünüm, bileşen, etkileşim), `VERİ` (tip, veri dosyası, model), `İÇERİK` (metin, görsel, kopya), `ALTYAPI` (build, config, bağımlılık), `SEO` (metadata, sitemap, erişilebilirlik).
   - **Öncelik** — `P1` mevcut fazı bloke ediyorsa, `P2` bu fazda yapılmalıysa, `P3` iyileştirmeyse. Emin değilsen `P2`.
   - **Dosya** — konuşmadan ve kod tabanından çıkar. Bilmiyorsan `Dosya: (belirsiz)` yaz, uydurma.
   - **Bağlam** — **en önemli alan.** O an ne üzerinde çalışıyordun, fikir neden çıktı, ne denenecek. Kullanıcı iki hafta sonra bu satıra bakıp görevi hatırlayabilmeli. Tek satırlık başlık asla yeterli değildir.

   Format:

   ```
   - [ ] 2026-08-08 · [ÖN YÜZ] · P2 — Slider geçiş hızını yumuşat
         Dosya: components/home/ManseSlider.tsx
         Bağlam: Anasayfa manşetini kurarken fark edildi; şu an 300ms linear, sert duruyor. 500ms ease-out denenecek.
   ```

3. Kullanıcıya **tek satırla** onayla (örn. `Parklandı: [ÖN YÜZ] P2 — Slider geçiş hızını yumuşat`).
4. **Kesintiye uğradığın işe kaldığın yerden devam et.** Park etmek bir duraklama değil, akışı korumak içindir. Yeni göreve geçme, kullanıcıya "şimdi ne yapalım" diye sorma.

### B) `/park` — argüman YOK: kuyruğu göster

1. `PARK.md` oku.
2. `## Park Edilenler` altındaki açık (`- [ ]`) kayıtları **öncelik sırasına göre** (P1 → P2 → P3), eşitlikte eskiden yeniye listele. Her satırda etiket, öncelik, başlık ve dosya görünsün.
3. Kuyruk boşsa bunu söyle ve `## Şu An` bölümündeki mevcut odağı hatırlat.
4. Kullanıcı bir görev seçerse:
   - `## Şu An` bölümünü o göreve göre güncelle,
   - kaydı `- [x]` yapıp tarihle birlikte `## Tamamlananlar` bölümüne taşı — **iş bittiğinde**, başladığında değil,
   - göreve başla.

## Kurallar

- Tamamlanan kaydı **silme**, `[x]` ile `## Tamamlananlar`'a taşı. İlerlemenin görünür kalması gerekiyor.
- **`PROGRESS.md` ile karıştırma.** Orası planlı adımların listesi; burası plan dışı, sonradan aklına gelen işlerin kuyruğu. Kullanıcının park etmek istediği şey aslında planlı bir adımsa (örn. "kampüs sayfasını yap"), park etme — `PROGRESS.md`'de zaten var olduğunu söyle.
- `## Faz 2'ye Ertelenenler` bölümüne dokunma — orası park kuyruğu değil, bilinçli kapsam dışıdır. Bir fikir açıkça Faz 2'ye aitse (veritabanı, auth, panel, mobil) park etmek yerine bunu söyle.
- `PARK.md`'ye kural yazma; kurallar `CLAUDE.md`'de yaşar.
- Bir oturumu bitirirken `## Şu An` bölümünü güncel bırak — sonraki oturum oradan devam edecek.
