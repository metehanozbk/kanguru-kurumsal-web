import type { Metadata } from "next";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { HAKKIMIZDA_ETIKETLERI, HAKKIMIZDA_PARAGRAFLARI } from "@/lib/data/kurumsal";

export const metadata: Metadata = {
  title: "Hakkımızda",
  description:
    "1996'dan beri eğitimde: Kanguru Okulları'nın kuruluş hikâyesi, eğitim anlayışı ve Pi Konsept modeli.",
};

const VURGU_SINIFI = {
  koyu: "font-bold text-ink",
  marka: "font-bold text-brand",
} as const;

export default function HakkimizdaSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Kurumsal"
        baslik="1996'dan beri yeni bir geleceğin inşası için"
        aciklama="Yaklaşık otuz yıllık eğitim tecrübesiyle, çocukların yalnızca sınavlarda değil hayatta da başarılı olmaları için çalışan bir eğitim ekibiyiz."
      />

      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <div className="max-w-[880px]">
            {HAKKIMIZDA_PARAGRAFLARI.map((p, i) => (
              <p
                key={i}
                className={`mb-[22px] text-base leading-[1.9] text-pretty last:mb-0 ${
                  p.vurgu ? VURGU_SINIFI[p.vurgu] : "text-[#4a4550]"
                }`}
              >
                {p.metin}
              </p>
            ))}
          </div>

          <div className="mt-14 flex flex-wrap gap-2 border-t border-line pt-9">
            {HAKKIMIZDA_ETIKETLERI.map((e) => (
              <span
                key={e}
                className="rounded-md bg-card px-3.5 py-2 text-[12px] font-bold text-muted"
              >
                {e}
              </span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
