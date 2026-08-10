import type { Metadata } from "next";
import Image from "next/image";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { BASARILAR } from "@/lib/data/egitim";
import { MANSET_SLIDELARI } from "@/lib/data/kurumsal";

export const metadata: Metadata = {
  title: "Başarılarımız",
  description:
    "YKS, LGS, İOKBS ve MSÜ sınavlarında Türkiye ve Malatya derecesi alan Kanguru Okulları öğrencileri.",
};

export default function BasarilarimizSayfasi() {
  // Manşet görselleri zaten birer başarı afişi; sayfa onların galerisi.
  const afisler = MANSET_SLIDELARI.filter((s) => s.gorsel);

  return (
    <>
      <SayfaBasligi
        etiket="Neden Kanguru"
        baslik="Başarılarımız"
        aciklama="Öğrencilerimizin YKS, LGS, İOKBS ve MSÜ sınavlarında aldığı Türkiye ve Malatya dereceleri."
      />

      <section className="bg-brand">
        <div className="mx-auto grid max-w-content grid-cols-4 gap-8 px-8 py-14">
          {BASARILAR.map((b) => (
            <div key={b.etiket} className="text-center text-white">
              <span className="block text-[46px] leading-none font-extrabold tracking-[-.02em]">
                {b.sayi}
              </span>
              <span className="mt-3 block text-[15px] font-semibold tracking-[.04em]">
                {b.etiket}
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <div className="grid gap-7">
            {afisler.map((a) => (
              <figure
                key={a.gorsel}
                className="overflow-hidden rounded-xl border border-line bg-placeholder"
              >
                <Image
                  src={a.gorsel!}
                  alt={a.alt ?? ""}
                  width={1920}
                  height={640}
                  sizes="1376px"
                  className="block h-auto w-full"
                />
                <figcaption className="px-7 py-5 text-[15.5px] leading-[1.7] text-muted">
                  {a.alt}
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
