import type { Metadata } from "next";
import Link from "next/link";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { AKSAN_CUBUK, AKSAN_ZEMIN } from "@/lib/renk";
import { EGITIM_MODELLERI, OLCME_ADIMLARI } from "@/lib/data/egitim";
import { KADEMELER } from "@/lib/data/kademeler";

export const metadata: Metadata = {
  title: "Eğitim",
  description:
    "Kanguru Okulları eğitim modeli: kademeler, yaşam becerileri merkezi, yabancı dil, değerler eğitimi, rehberlik ve merkezî ölçme değerlendirme.",
};

export default function EgitimSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Eğitim"
        baslik="Akademik başarıyı karakterle tamamlayan bir model"
        aciklama="Anaokulundan liseye her kademede aynı akademik model, aynı rehberlik sistemi ve aynı ölçme değerlendirme altyapısı uygulanır."
      />

      {/* Kademeler */}
      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Kademeler</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Her yaşa uygun program
          </h2>

          <div className="grid grid-cols-3 gap-5">
            {[...KADEMELER]
              .sort((a, b) => a.sira - b.sira)
              .map((k) => (
                <Link
                  key={k.slug}
                  href={`/kademe/${k.slug}`}
                  className={`flex flex-col justify-between rounded-2xl px-8 py-9 transition-opacity hover:opacity-95 ${AKSAN_ZEMIN[k.aksan]}`}
                >
                  <span>
                    <span className="mb-1.5 block text-[22px] font-extrabold tracking-[-.01em]">
                      {k.ad}
                    </span>
                    <span className="mb-4 block text-[13px] font-bold opacity-80">{k.aralik}</span>
                    <span className="block text-sm leading-[1.7] opacity-90">{k.ozet}</span>
                  </span>
                  <span className="mt-7 inline-flex text-xs font-extrabold tracking-[.06em]">
                    İNCELE →
                  </span>
                </Link>
              ))}
          </div>
        </div>
      </section>

      {/* Model bileşenleri */}
      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Model Bileşenleri</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Eğitim modelimizi oluşturan altı alan
          </h2>

          <div className="grid grid-cols-3 gap-5">
            {EGITIM_MODELLERI.map((m) => (
              <div key={m.slug} id={m.slug} className="kart scroll-mt-32 rounded-xl px-[26px] py-7">
                <span className={`mb-4 block h-[5px] w-[30px] rounded-[3px] ${AKSAN_CUBUK[m.aksan]}`} />
                <span className="mb-2.5 block text-[18px] font-extrabold">{m.ad}</span>
                <span className="block text-sm leading-[1.7] text-muted">{m.metin}</span>

                {m.atolyeler && (
                  <span className="mt-4 flex flex-wrap gap-1.5">
                    {m.atolyeler.map((a) => (
                      <span
                        key={a}
                        className="rounded-[5px] bg-placeholder px-[9px] py-[5px] text-[10.5px] font-bold tracking-[.04em] text-muted"
                      >
                        {a}
                      </span>
                    ))}
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ölçme değerlendirme */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Ölçme Değerlendirme</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Merkezî takip sistemi
          </h2>

          <div className="grid grid-cols-4 gap-5">
            {OLCME_ADIMLARI.map((o) => (
              <div key={o.no} className="kart rounded-xl px-[26px] py-7">
                <span className="mb-3 block text-[32px] leading-none font-extrabold text-brand">
                  {o.no}
                </span>
                <span className="mb-2.5 block text-[17px] font-extrabold">{o.ad}</span>
                <span className="block text-sm leading-[1.7] text-muted">{o.metin}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-brand">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-10 px-8 py-16 text-white">
          <div>
            <h2 className="mb-2 text-[28px] font-extrabold tracking-[-.02em] text-balance">
              Kampüsümüzü yerinde görmek ister misiniz?
            </h2>
            <p className="text-[15px] leading-[1.6] text-white/90">
              Size en yakın kampüsü seçin, kayıt birimimiz sizi arasın.
            </p>
          </div>
          <Link
            href="/kampusler"
            className="shrink-0 rounded-[7px] bg-gold px-7 py-4 text-[13px] font-extrabold tracking-[.04em] text-white hover:text-white hover:opacity-90"
          >
            KAMPÜSLERİ GÖR
          </Link>
        </div>
      </section>
    </>
  );
}
