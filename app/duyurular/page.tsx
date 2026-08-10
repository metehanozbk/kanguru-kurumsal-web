import type { Metadata } from "next";
import { IcerikListesi } from "@/components/icerik/IcerikListesi";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { icerikler } from "@/lib/data/icerikler";

export const metadata: Metadata = {
  title: "Duyurular",
  description:
    "Kayıt dönemi, yemek listeleri, servis güzergâhları ve sınav takvimi — Kanguru Okulları duyuruları.",
};

export default function DuyurularSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Duyurular"
        baslik="Veli ve öğrencilerimize duyurular"
        aciklama="Kayıt dönemi, yemek listeleri, servis güzergâhları ve sınav takvimine dair güncel bilgiler."
      />
      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <IcerikListesi icerikler={icerikler("Duyuru")} />
        </div>
      </section>
    </>
  );
}
