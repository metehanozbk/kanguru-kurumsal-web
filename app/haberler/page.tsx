import type { Metadata } from "next";
import { IcerikListesi } from "@/components/icerik/IcerikListesi";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { icerikler } from "@/lib/data/icerikler";

export const metadata: Metadata = {
  title: "Haberler",
  description: "Kanguru Okulları kampüslerinden haberler, etkinlikler ve öğrenci başarıları.",
};

export default function HaberlerSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Haberler"
        baslik="Kampüslerimizden haberler"
        aciklama="Öğrenci başarıları, etkinlikler ve kampüslerimizden güncel gelişmeler."
      />
      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <IcerikListesi icerikler={icerikler("Haber")} />
        </div>
      </section>
    </>
  );
}
