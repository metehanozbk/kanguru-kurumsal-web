import type { Metadata } from "next";
import { BasvuruFormu } from "@/components/form/BasvuruFormu";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { AKSAN_CUBUK } from "@/lib/renk";
import { KARIYER_AVANTAJLARI, POZISYONLAR } from "@/lib/data/kariyer";
import { kampusBySlug } from "@/lib/data/kampusler";

export const metadata: Metadata = {
  title: "Kariyer",
  description:
    "Kanguru Okulları'nda açık pozisyonlar ve genel başvuru — eğitmen akademisi, tanımlı kariyer yolu ve kampüsler arası fırsatlar.",
};

export default function KariyerSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="İnsan Kaynakları"
        baslik="Kanguru'da öğretmen olmak"
        aciklama={`Büyüyen kampüs ağımızda şu an ${POZISYONLAR.length} açık pozisyon var. Aramızda yerinizi alın.`}
      />

      {/* Neden Kanguru'da */}
      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Neden Kanguru&apos;da</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Öğretmenimize sunduklarımız
          </h2>
          <div className="grid grid-cols-4 gap-5">
            {KARIYER_AVANTAJLARI.map((a) => (
              <div key={a.ad} className="kart rounded-xl px-[26px] py-7">
                <span className={`mb-4 block h-[5px] w-[30px] rounded-[3px] ${AKSAN_CUBUK[a.aksan]}`} />
                <span className="mb-2.5 block text-[17px] font-extrabold">{a.ad}</span>
                <span className="block text-sm leading-[1.7] text-muted">{a.metin}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Açık pozisyonlar */}
      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Açık Pozisyonlar</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            {POZISYONLAR.length} açık pozisyon
          </h2>

          <div className="grid gap-3">
            {POZISYONLAR.map((p) => {
              const kampus = p.kampusSlug ? kampusBySlug(p.kampusSlug) : null;
              return (
                <div
                  key={p.slug}
                  className="kart flex flex-wrap items-center justify-between gap-6 rounded-xl px-7 py-6"
                >
                  <span>
                    <span className="mb-1.5 block text-[18px] font-extrabold">{p.ad}</span>
                    <span className="block text-[13.5px] text-muted">
                      {kampus ? `${kampus.sehir} — ${kampus.ad}` : "Genel Müdürlük"}
                    </span>
                  </span>
                  <span className="rounded-md bg-navy px-3.5 py-2 text-[11.5px] font-extrabold tracking-[.04em] text-white uppercase">
                    {p.tur}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Genel başvuru */}
      <section className="border-t border-line bg-surface">
        <div className="mx-auto grid max-w-content grid-cols-2 items-start gap-16 px-8 py-[88px]">
          <div>
            <BolumEtiketi className="mb-[18px]">Genel Başvuru</BolumEtiketi>
            <h2 className="mb-5 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
              Aradığınız pozisyon listede yok mu?
            </h2>
            <p className="text-base leading-[1.8] text-pretty text-muted">
              Genel başvuru bırakın; kadromuzda uygun bir pozisyon açıldığında insan kaynakları
              ekibimiz sizinle iletişime geçsin.
            </p>
          </div>
          <BasvuruFormu />
        </div>
      </section>
    </>
  );
}
