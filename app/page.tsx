import Image from "next/image";
import Link from "next/link";
import { HaberSeridi } from "@/components/home/HaberSeridi";
import { ManseSlider } from "@/components/home/ManseSlider";
import { BilgiAlFormu } from "@/components/form/BilgiAlFormu";
import { Buton } from "@/components/ui/Buton";
import { Icon } from "@/components/ui/Icon";
import { KartGorseli } from "@/components/ui/KartGorseli";
import { Placeholder } from "@/components/ui/Placeholder";
import { HIZLI_BAGLANTILAR } from "@/lib/data/kurum";
import { ETKINLIKLER, icerikler } from "@/lib/data/icerikler";
import { KADEMELER, VITRIN_KADEMELERI } from "@/lib/data/kademeler";
import { MANSET_SLIDELARI } from "@/lib/data/kurumsal";
import { tarihiBicimle } from "@/lib/tarih";

export default function Anasayfa() {
  const vitrin = VITRIN_KADEMELERI.map((s) => KADEMELER.find((k) => k.slug === s)!);

  return (
    <>
      <ManseSlider slides={MANSET_SLIDELARI} />

      {/* Kademe kartları — magenta bandın üzerine taşarak oturur */}
      <section className="bg-card">
        <div className="h-[220px] bg-brand" />
        <div className="mx-auto -mt-40 grid max-w-content grid-cols-4 gap-[26px] px-8">
          {vitrin.map((k) => (
            <Link
              key={k.slug}
              href={`/kademe/${k.slug}`}
              className="group flex h-full flex-col overflow-hidden rounded-md bg-card shadow-[0_10px_34px_rgb(33_29_36_/_0.16)]"
            >
              {k.gorsel ? (
                <span className="relative block min-h-[300px] flex-1 overflow-hidden">
                  <Image
                    src={k.gorsel}
                    alt={`${k.ad} öğrencisi`}
                    fill
                    sizes="340px"
                    className="object-cover transition-transform duration-300 ease-linear group-hover:scale-[1.05]"
                    priority
                  />
                </span>
              ) : (
                <Placeholder
                  not={`${k.ad.toLocaleLowerCase("tr-TR")} öğrenci fotoğrafı — 600×720`}
                  className="min-h-[300px] flex-1"
                />
              )}
              <span className="flex min-h-[84px] items-center justify-center bg-brand px-3 py-4 text-center text-[17px] leading-[1.3] font-extrabold tracking-[.05em] text-white transition-colors duration-200 ease-in-out group-hover:bg-amber">
                {k.ad.toLocaleUpperCase("tr-TR")}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Parlak Bir Gelecek + Etkinlikler */}
      <section className="relative overflow-hidden bg-card">
        {/* Canlıdaki `.about-bg`: bölümün sağ alt köşesine yaslanan %52
            genişliğinde öğrenci fotoğrafı. Etkinlik kartının arkasından geçer,
            alt %40'ı beyaza eriyerek bölüm zeminine karışır. */}
        <div
          aria-hidden
          className="pointer-events-none absolute right-0 bottom-0 w-[52%] select-none"
        >
          <Image
            src="/dekor/ogrenci-grubu.png"
            alt=""
            width={922}
            height={731}
            sizes="52vw"
            className="w-full"
          />
          {/* `from-transparent` yerine `from-card/0` — saydam siyahtan beyaza
              geçiş oklab'da griye sapıyor, saydam beyazdan geçiş temiz eriyor. */}
          <span className="absolute inset-0 bg-linear-to-b from-card/0 from-60% to-card" />
        </div>
        {/* İçerik görselin üstünde kalsın diye `relative` — negatif z-index
            kullanılmıyor, bölümün kendi beyaz zemini görseli yutardı. */}
        <div className="relative mx-auto grid max-w-content grid-cols-2 items-start gap-20 px-8 pt-24 pb-[120px]">
          <div>
            <h2 className="mb-[30px] text-[46px] leading-[1.12] font-extrabold tracking-[-.02em] text-brand">
              Parlak Bir Gelecek
            </h2>
            <p className="mb-[22px] text-base leading-[1.9] text-pretty text-[#4a4550]">
              Kanguru Koleji; girişimcilik vizyonu ile ön plana çıkmış, eğitime önem veren kişilerin
              bir araya gelerek oluşturduğu yapılanmadır. Toplumsal kimliği ile örnek gösterilen
              yöneticilerin ülkemizin eğitim ihtiyaçlarına cevap veren bir eğitim kurumudur.
            </p>
            <p className="text-base leading-[1.9] text-pretty text-[#4a4550]">
              Kanguru Koleji&apos;nde dinamik, heyecanlı, üretken, bireysel hedefleri olan, bu
              hedeflerini evrensel vizyon ile birleştirebilen gelişime açık bireyler yetiştirme
              konusundaki coşkumuzu hissederek geleceğini bizimle paylaşacak öğrencilerimize itibarlı
              bir gelecek sunmaya hazırız.
            </p>
            <Buton href="/hakkimizda" className="mt-[30px]">
              Devamını Gör
            </Buton>
          </div>

          {/* Canlıdaki `.about-event` kartı: köşe yarıçapı ve kenarlık yok, tek
              işi geniş ve çok yumuşak bir gölge (191px yayılma). Zemin %95 opak
              beyaz — arkadaki dekoratif görsel karttan hafifçe sızıyor.

              Genişlik canlının 570px'ine sabit: arkadaki fotoğraf ekran kenarına
              yaslı olduğu için kart ızgara kolonunu (648px) doldurursa fotoğrafın
              üstüne canlıdan 100px fazla biniyor ve sağdaki figürü örtüyordu.
              Sabit genişlik hem örtüşmeyi hem de kart içi ölçüleri (70px dolgu +
              430px içerik) canlıyla eşitliyor. */}
          <div className="w-full max-w-[570px] bg-card/95 px-[70px] pt-[65px] pb-[37px] shadow-[0_0_191px_rgb(0_0_0_/_0.06)]">
            <div className="flex flex-wrap items-center justify-between gap-5 pb-[5px]">
              <h2 className="text-[36px] leading-[1.2] font-bold text-amber">Etkinlikler</h2>
              <Link
                href="/haberler"
                className="text-sm text-amber transition-colors duration-150 ease-linear hover:text-brand-soft hover:underline"
              >
                Tüm Etkinlikleri Gör
              </Link>
            </div>
            {/* Ayraç `li` üzerinde: bağlantı kendi `li`'sinin tek çocuğu olduğu
                için `last:` varyantı bağlantıda her satıra uyar, sonuncuya değil. */}
            <ul>
              {ETKINLIKLER.map((e) => (
                <li key={e.baslik} className="border-b border-[#cecece] last:border-b-0">
                  <Link href="/haberler" className="group flex items-center py-[25px]">
                    <KartGorseli
                      gorsel={e.gorsel}
                      alt={e.baslik}
                      not=""
                      sizes="100px"
                      className="size-[100px] shrink-0"
                    />
                    <span className="block pl-[25px]">
                      <span className="flex flex-wrap items-center text-sm text-[#8a8a8a]">
                        {/* Canlıda ikonlar 20px'lik sabit bir kutuda ortalanıyor —
                            takvim ve pin farklı genişlikte olduğu için metinler hizalı kalsın. */}
                        <span className="inline-flex items-center gap-[3px]">
                          <Icon ad="takvim" size={14} className="w-5 shrink-0 text-amber" />
                          {tarihiBicimle(e.tarih)}
                        </span>
                        <span className="inline-flex items-center gap-[3px] pl-4">
                          <Icon ad="konum" size={14} className="w-5 shrink-0 text-amber" />
                          Kanguru Okulları
                        </span>
                      </span>
                      <span className="block pt-[5px] pb-[10px] text-[18px] leading-[1.2] font-bold text-brand-soft transition-colors duration-[400ms] ease-linear group-hover:text-amber">
                        {e.baslik}
                      </span>
                      <span className="block text-sm leading-[20px] text-[#505050]">{e.ozet}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <HaberSeridi icerikler={icerikler()} />

      {/* Video + Biz Sizi Arayalım
          Canlıdaki `.bg_cover` bölümü: kampüs binası fotoğrafı bölümün tamamına
          `cover` yayılıyor, üzerinde koyu katman yok. Oynat düğmesi ve form
          doğrudan fotoğrafın üstünde duruyor. */}
      <section className="relative">
        <Image
          src="/dekor/kampus-binasi.jpg"
          alt=""
          aria-hidden
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Canlıdaki `.feature-bg`: bölümün sağ yarısını kaplayan koyu lacivert
            katman — form fotoğrafın parlak kısmının üstünde kalmasın diye.
            Renk `ink-navy` (#021d3a) değil, canlının kendi tonu #07294d. */}
        <div
          aria-hidden
          className="absolute top-0 right-0 h-full w-1/2 bg-[rgb(7_41_77_/_0.9)]"
        />
        {/* Yükseklik canlının 755px'ine sabit: `cover` kırpması bölüm boyuna
            bağlı, daha alçak bir bölümde bina fotoğrafı yanlardan değil boydan
            kırpılıp farklı kadrajlanıyordu. */}
        <div className="relative mx-auto grid min-h-[755px] max-w-content grid-cols-2 items-center px-8 pt-[60px] pb-[110px]">
          {/* Canlıda blok kolonun solundan 80px içeride; oynat düğmesi bunun
              üstüne 30px daha alıyor, "Tüm Videolar" düğmesi almıyor. */}
          <div className="flex flex-col items-start gap-[30px] pl-[80px]">
            <a
              href="https://www.youtube.com/@Kanguruokullari"
              target="_blank"
              rel="noreferrer"
              aria-label="Tanıtım videosunu oynat"
              className="ml-[30px] flex size-[120px] items-center justify-center rounded-full bg-amber text-[28px] text-brand-soft shadow-[0_12px_40px_rgb(33_29_36_/_0.25)] transition-transform hover:scale-105 hover:text-brand-soft"
            >
              ▶
            </a>
            <a
              href="https://www.youtube.com/@Kanguruokullari"
              target="_blank"
              rel="noreferrer"
              className="rounded-[5px] border border-amber bg-amber px-5 text-sm leading-[45px] font-bold text-white transition-colors duration-[400ms] ease-in-out hover:border-brand-soft hover:bg-brand-soft hover:text-white"
            >
              Tüm Videolar
            </a>
          </div>

          <div className="flex items-center justify-center">
            <BilgiAlFormu />
          </div>
        </div>
      </section>

      {/* Akademik Eğitim + Başarılar */}
      <section id="neden" className="bg-card">
        <div className="mx-auto max-w-content px-8 py-24">
          <div className="grid grid-cols-2 overflow-hidden rounded-lg">
            <div className="bg-brand px-[60px] pt-16 pb-[68px] text-white">
              <h2 className="mb-[18px] text-[32px] font-extrabold tracking-[-.01em]">
                Akademik Eğitim
              </h2>
              <p className="mb-[34px] text-[15.5px] leading-[1.8] text-pretty text-white/90">
                Eğitim sistemimizle; anlayan, saygı gösteren örf adet ve geleneklere sahip çıkabilen,
                küçük yetişkinler eğitmek amaçlanır.
              </p>
              <Buton href="/egitim">Devamını Gör</Buton>
            </div>
            <div className="bg-brand-deep px-[60px] pt-16 pb-[68px] text-white">
              <h2 className="mb-[18px] text-[32px] font-extrabold tracking-[-.01em]">
                Kanguru Başarıları
              </h2>
              <p className="mb-[34px] text-[15.5px] leading-[1.8] text-pretty text-white/90">
                Kanguru Okulları kurulduğu günden itibaren birçok alanda başarılı öğrenci yetiştirmiş,
                alanlarında en iyi üniversitelere yerleştirmiştir.
              </p>
              <Buton href="/hakkimizda">Devamını Gör</Buton>
            </div>
          </div>
        </div>
      </section>

      {/* Hızlı bağlantılar */}
      <section className="bg-card">
        <div className="mx-auto max-w-content px-8 pt-5 pb-[110px]">
          <h2 className="mb-14 text-center text-[46px] leading-[1.12] font-extrabold tracking-[-.02em] text-brand">
            Hızlı Bağlantılar
          </h2>
          <div className="grid grid-cols-6 gap-[26px]">
            {HIZLI_BAGLANTILAR.map((q) => {
              const icerik = (
                <>
                  <span className="flex min-h-[118px] flex-1 items-center justify-center text-amber transition-colors duration-200 ease-in-out group-hover:text-white">
                    <Icon ad={q.ikon} size={40} />
                  </span>
                  <span className="flex min-h-[60px] items-center justify-center bg-amber px-2.5 py-3.5 text-center text-[15px] leading-[1.35] font-bold text-white">
                    {q.ad}
                  </span>
                </>
              );
              // Canlı sitedeki `.baglanti:hover` — zemin magentaya döner,
              // ikon beyazlar. Alt şerit turuncu kalır.
              const sinif =
                "group flex h-full flex-col overflow-hidden rounded-sm bg-card shadow-[0_2px_12px_rgb(33_29_36_/_0.1)] transition-colors duration-200 ease-in-out hover:bg-brand";

              return q.dis ? (
                <a key={q.ad} href={q.href} target="_blank" rel="noreferrer" className={sinif}>
                  {icerik}
                </a>
              ) : (
                <Link key={q.ad} href={q.href} className={sinif}>
                  {icerik}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
