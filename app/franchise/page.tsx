import type { Metadata } from "next";
import { BasvuruFormu } from "@/components/form/BasvuruFormu";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { AKSAN_CUBUK } from "@/lib/renk";
import { FRANCHISE_ADIMLARI, FRANCHISE_DESTEKLERI } from "@/lib/data/franchise";

export const metadata: Metadata = {
  title: "Franchise",
  description:
    "Kanguru Okulları franchise modeli: marka, akademik model, öğretmen akademisi, pazarlama ve yönetim sistemleri desteğiyle bölgenizin ilk Kanguru Okulunu kurun.",
};

export default function FranchiseSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="Franchise"
        baslik="Bölgenizin ilk Kanguru Okulunu siz kurun"
        aciklama="Kurulu bir akademik model, denenmiş bir yönetim sistemi ve büyüyen bir marka ile yatırımınızı ilk günden güvenceye alın."
      />

      {/* Destek paketi */}
      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Destek Paketi</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Yalnız bırakılmayan bir yatırım
          </h2>
          <div className="grid grid-cols-3 gap-5">
            {FRANCHISE_DESTEKLERI.map((d) => (
              <div key={d.ad} className="kart rounded-xl px-[26px] py-7">
                <span className={`mb-4 block h-[5px] w-[30px] rounded-[3px] ${AKSAN_CUBUK[d.aksan]}`} />
                <span className="mb-2.5 block text-[18px] font-extrabold">{d.ad}</span>
                <span className="block text-sm leading-[1.7] text-muted">{d.metin}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Süreç — sarı bant, koyu metin (kontrast kuralı) */}
      <section className="bg-yellow">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <span className="mb-[18px] block text-[11.5px] font-extrabold tracking-[.2em] text-[#5c4a10] uppercase">
            Süreç
          </span>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em] text-ink">
            Başvurudan açılışa dört adım
          </h2>
          <div className="grid grid-cols-4 gap-5">
            {FRANCHISE_ADIMLARI.map((a) => (
              <div key={a.no} className="rounded-xl bg-card px-[26px] py-7">
                <span className="mb-3 block text-[32px] leading-none font-extrabold text-brand">
                  {a.no}
                </span>
                <span className="mb-2.5 block text-[17px] font-extrabold text-ink">{a.ad}</span>
                <span className="block text-sm leading-[1.7] text-muted">{a.metin}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Başvuru */}
      <section className="bg-surface">
        <div className="mx-auto grid max-w-content grid-cols-2 items-start gap-16 px-8 py-[88px]">
          <div>
            <BolumEtiketi className="mb-[18px]">Başvuru</BolumEtiketi>
            <h2 className="mb-5 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
              Görüşmeye başlayalım
            </h2>
            <p className="text-base leading-[1.8] text-pretty text-muted">
              Başvurunuzu aldıktan sonra bölge müsaitlik analizini paylaşır, uygunsa fizibilite
              çalışmasına geçeriz.
            </p>
          </div>

          <BasvuruFormu
            baslik="Franchise Başvurusu"
            aciklama="Yatırım yapmayı düşündüğünüz şehri ve iletişim bilgilerinizi bırakın."
            kampusSecimi={false}
            butonMetni="FRANCHISE BAŞVURUSU GÖNDER"
            alanlar={[
              { ad: "ad", etiket: "Ad Soyad" },
              { ad: "eposta", etiket: "E-posta", tur: "email" },
              { ad: "telefon", etiket: "Telefon", tur: "tel" },
              { ad: "sehir", etiket: "Yatırım düşünülen şehir" },
              { ad: "not", etiket: "Eklemek istedikleriniz", cokSatir: true },
            ]}
          />
        </div>
      </section>
    </>
  );
}
