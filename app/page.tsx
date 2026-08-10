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
        {/* Canlı sitedeki dekoratif öğrenci grubu — sol alt köşe, 332×263 */}
        <Image
          src="/dekor/ogrenci-grubu.png"
          alt=""
          aria-hidden
          width={332}
          height={263}
          className="pointer-events-none absolute bottom-0 left-0 select-none"
        />
        {/* Alt boşluk dekoratif görselin bandını açıyor — canlıda bölüm daha uzun
            olduğu için görsel metnin altında kalıyor, burada elle yer açılmalı. */}
        <div className="relative mx-auto grid max-w-content grid-cols-2 items-start gap-20 px-8 pt-24 pb-[240px]">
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

          <div className="rounded-lg border border-[#f0eef1] bg-card px-[34px] py-9 shadow-[0_8px_30px_rgb(33_29_36_/_0.07)]">
            <div className="mb-[26px] flex items-baseline justify-between gap-5">
              <h2 className="text-[32px] font-extrabold tracking-[-.01em] text-gold">Etkinlikler</h2>
              <Link href="/haberler" className="text-[13.5px] font-semibold text-gold hover:text-brand">
                Tüm Etkinlikleri Gör
              </Link>
            </div>
            <div className="grid gap-[22px]">
              {ETKINLIKLER.map((e) => (
                <Link
                  key={e.baslik}
                  href="/haberler"
                  className="group grid grid-cols-[96px_1fr] items-start gap-5 border-b border-[#f0eef1] pb-5"
                >
                  <KartGorseli
                    gorsel={e.gorsel}
                    alt={e.baslik}
                    not=""
                    sizes="96px"
                    className="h-[76px] rounded-md"
                  />
                  <span>
                    <span className="mb-[7px] flex gap-4 text-[12.5px] font-semibold text-faint">
                      <span className="text-gold">{tarihiBicimle(e.tarih)}</span>
                      <span>Kanguru Okulları</span>
                    </span>
                    <span className="mb-[5px] block text-[16.5px] font-extrabold tracking-[.02em] text-brand transition-colors duration-[400ms] ease-linear group-hover:text-amber">
                      {e.baslik}
                    </span>
                    <span className="block text-[13px] leading-[1.6] text-faint">{e.ozet}</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <HaberSeridi icerikler={icerikler()} />

      {/* Video + Biz Sizi Arayalım */}
      <section className="bg-ink-navy">
        <div className="grid min-h-[640px] grid-cols-2">
          <div className="ph relative flex items-center justify-center">
            <span className="absolute bottom-4 left-5 font-mono text-[11.5px] text-faint">
              tanıtım videosu kapağı / kampüs fotoğrafı
            </span>
            <span className="flex flex-col items-center gap-[34px]">
              <a
                href="https://www.youtube.com/@Kanguruokullari"
                target="_blank"
                rel="noreferrer"
                aria-label="Tanıtım videosunu oynat"
                className="flex size-[130px] items-center justify-center rounded-full bg-gold text-[38px] text-brand shadow-[0_12px_40px_rgb(33_29_36_/_0.25)] transition-transform hover:scale-105 hover:text-brand"
              >
                ▶
              </a>
              <a
                href="https://www.youtube.com/@Kanguruokullari"
                target="_blank"
                rel="noreferrer"
                className="rounded-md bg-gold px-[30px] py-4 text-[15px] font-bold text-white hover:text-white hover:opacity-90"
              >
                Tüm Videolar
              </a>
            </span>
          </div>

          <div className="flex items-center justify-center px-[60px] py-[70px]">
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
