import type { Metadata } from "next";
import { Buton } from "@/components/ui/Buton";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { AKSAN_CUBUK } from "@/lib/renk";
import { BASARILAR, EGITIM_MODELLERI } from "@/lib/data/egitim";
import { KAMPUSLER } from "@/lib/data/kampusler";

export const metadata: Metadata = {
  title: "Neden Kanguru",
  description:
    "Kanguru Okulları'nı ayıran nedenler: akademik başarı, karakter eğitimi, ölçme–değerlendirme sistemi ve dört şehirdeki kampüs ağı.",
};

export default function NedenKanguruSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Neden Kanguru"
        baslik="Başarıyı karakterle tamamlayan bir eğitim"
        aciklama="Akademik hedeflerle değerler eğitimini aynı programın parçası sayıyoruz; öğrencinin sınav başarısı kadar nasıl bir insan olduğu da bizim işimiz."
      />

      {/* Sayılarla Kanguru */}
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

      {/* Eğitim modelinin bileşenleri */}
      <section className="bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <h2 className="mb-3 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em] text-brand">
            Programı oluşturan altı bileşen
          </h2>
          <p className="mb-11 max-w-[760px] text-[16.5px] leading-[1.85] text-pretty text-muted">
            Her bileşenin kendi öğretmen kadrosu, kendi takvimi ve kendi ölçütü var. Hiçbiri
            &quot;ek etkinlik&quot; değil; haftalık programın içinde yer alıyor.
          </p>

          <div className="grid grid-cols-3 gap-5">
            {EGITIM_MODELLERI.map((m) => (
              <div key={m.slug} className="kart rounded-2xl px-9 pt-9 pb-10">
                <span className={`mb-5 block h-[5px] w-11 rounded-[3px] ${AKSAN_CUBUK[m.aksan]}`} />
                <h3 className="mb-4 text-[19px] font-extrabold tracking-[.02em] text-brand">
                  {m.ad}
                </h3>
                <p className="text-[15.5px] leading-[1.8] text-pretty text-muted">{m.metin}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kampüs ağı + yönlendirme */}
      <section className="bg-surface">
        <div className="mx-auto flex max-w-content items-center justify-between gap-16 px-8 py-[72px]">
          <div>
            <h2 className="mb-4 text-[32px] leading-[1.2] font-extrabold tracking-[-.02em] text-brand">
              {KAMPUSLER.length} kampüs, tek bir eğitim programı
            </h2>
            <p className="max-w-[640px] text-[16.5px] leading-[1.85] text-pretty text-muted">
              Hangi kampüste okursa okusun her öğrenci aynı müfredatı, aynı ölçme takvimini ve aynı
              değerler programını görüyor. Kampüsler yalnızca lokasyonda ve olanaklarda ayrışıyor.
            </p>
          </div>
          <div className="flex shrink-0 gap-3.5">
            <Buton href="/neden-kanguru/basarilarimiz">Başarılarımız</Buton>
            <Buton href="/kampusler" ton="marka">
              Kampüsleri Gör
            </Buton>
          </div>
        </div>
      </section>
    </>
  );
}
