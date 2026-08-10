import type { Metadata } from "next";
import { Placeholder } from "@/components/ui/Placeholder";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { VIZYON_MISYON_BLOKLARI } from "@/lib/data/kurumsal";

export const metadata: Metadata = {
  title: "Vizyon ve Misyon",
  description:
    "Kanguru Okulları'nın misyonu, vizyonu ve kurumsal duruşu — başarıyı karakterle tamamlayan bir eğitim anlayışı.",
};

export default function VizyonMisyonSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Kurumsal"
        baslik="Vizyon ve Misyonumuz"
        aciklama="Eğitimi, geleceği inşa etmenin en güçlü yolu olarak görüyoruz."
      />

      <section className="bg-card">
        <div className="mx-auto max-w-content px-8 pt-12">
          <Placeholder
            not="vizyon-misyon kapak görseli — 1920×620"
            className="h-[420px] rounded-2xl border border-line"
          />
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <div className="grid grid-cols-3 gap-5">
            {VIZYON_MISYON_BLOKLARI.map((b) => (
              <div key={b.baslik} className="kart rounded-2xl px-9 pt-9 pb-10">
                <span className="mb-5 block h-[5px] w-11 rounded-[3px] bg-brand" />
                <h2 className="mb-4 text-[21px] font-extrabold tracking-[.04em] text-brand">
                  {b.baslik}
                </h2>
                <p className="text-[15.5px] leading-[1.8] text-pretty text-muted">{b.metin}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
