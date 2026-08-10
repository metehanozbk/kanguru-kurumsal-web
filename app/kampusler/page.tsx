import type { Metadata } from "next";
import Link from "next/link";
import { KampusListesi } from "./KampusListesi";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { KAMPUSLER, kullanilanBolgeler } from "@/lib/data/kampusler";

export const metadata: Metadata = {
  title: "Kampüsler",
  description:
    "Kanguru Okulları kampüsleri — şehir ve bölgeye göre size en yakın kampüsü bulun, ön kayıt için bilgi bırakın.",
};

export default function KampuslerSayfasi() {
  const sehirSayisi = new Set(KAMPUSLER.map((k) => k.sehir)).size;

  return (
    <>
      <SayfaBasligi
        etiket="Kampüsler"
        baslik={`${sehirSayisi} şehirde ${KAMPUSLER.length} kampüs, tek Kanguru standardı`}
        aciklama="Her kampüs Genel Müdürlüğün belirlediği akademik model, rehberlik sistemi ve kalite standardıyla yönetilir. Size en yakın kampüsü seçin, ön kayıt için bilgi bırakın."
      />

      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 pt-20 pb-24">
          <KampusListesi kampusler={KAMPUSLER} bolgeler={kullanilanBolgeler()} />
        </div>
      </section>

      {/* Franchise CTA — sarı zemin, koyu metin (kontrast kuralı) */}
      <section className="bg-yellow">
        <div className="mx-auto flex max-w-content flex-wrap items-center justify-between gap-10 px-8 py-16">
          <div>
            <h2 className="mb-2 text-[28px] font-extrabold tracking-[-.02em] text-balance text-ink">
              Şehrinizde Kanguru kampüsü yok mu?
            </h2>
            <p className="text-[15px] leading-[1.6] text-[#5c4a10]">
              Franchise modelimizle bölgenizin ilk Kanguru Okulunu siz kurun.
            </p>
          </div>
          <Link
            href="/franchise"
            className="shrink-0 rounded-[7px] bg-ink px-7 py-4 text-[13px] font-extrabold tracking-[.04em] text-white hover:text-yellow"
          >
            FRANCHISE BAŞVURUSU
          </Link>
        </div>
      </section>
    </>
  );
}
