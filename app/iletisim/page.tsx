import type { Metadata } from "next";
import Link from "next/link";
import { BilgiAlFormu } from "@/components/form/BilgiAlFormu";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { Icon } from "@/components/ui/Icon";
import { Placeholder } from "@/components/ui/Placeholder";
import { SayfaBasligi } from "@/components/ui/SayfaBasligi";
import { KAMPUSLER } from "@/lib/data/kampusler";
import { KURUM } from "@/lib/data/kurum";
import type { IkonAdi } from "@/lib/types";

export const metadata: Metadata = {
  title: "İletişim",
  description:
    "Kanguru Okulları Genel Müdürlük iletişim bilgileri, kampüs adresleri ve bilgi talep formu.",
};

const KANALLAR: { ikon: IkonAdi; etiket: string; deger: string; href?: string }[] = [
  { ikon: "konum", etiket: "Adres", deger: KURUM.adres },
  { ikon: "telefon", etiket: "Telefon", deger: KURUM.telefon, href: KURUM.telefonHref },
  { ikon: "eposta", etiket: "E-posta", deger: KURUM.eposta, href: `mailto:${KURUM.eposta}` },
];

export default function IletisimSayfasi() {
  return (
    <>
      <SayfaBasligi
        etiket="İletişim"
        baslik="Bize ulaşın"
        aciklama="Genel Müdürlüğümüze ya da doğrudan size en yakın kampüse ulaşabilirsiniz."
      />

      <section className="bg-surface">
        <div className="mx-auto grid max-w-content grid-cols-2 items-start gap-16 px-8 py-[88px]">
          <div>
            <BolumEtiketi className="mb-[18px]">Genel Müdürlük</BolumEtiketi>
            <h2 className="mb-8 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
              İletişim kanallarımız
            </h2>

            <div className="mb-10 grid gap-3">
              {KANALLAR.map((k) => {
                const govde = (
                  <>
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-brand text-white">
                      <Icon ad={k.ikon} size={19} />
                    </span>
                    <span>
                      <span className="mb-1 block text-[11.5px] font-extrabold tracking-[.14em] text-faint uppercase">
                        {k.etiket}
                      </span>
                      <span className="block text-[15.5px] leading-[1.6]">{k.deger}</span>
                    </span>
                  </>
                );
                return k.href ? (
                  <a key={k.etiket} href={k.href} className="kart flex items-center gap-4 rounded-xl p-5">
                    {govde}
                  </a>
                ) : (
                  <div key={k.etiket} className="kart flex items-center gap-4 rounded-xl p-5">
                    {govde}
                  </div>
                );
              })}
            </div>

            <BolumEtiketi className="mb-4">Kampüsler</BolumEtiketi>
            <div className="grid gap-2.5">
              {KAMPUSLER.map((c) => (
                <Link
                  key={c.slug}
                  href={`/kampus/${c.slug}/iletisim`}
                  className="kart flex items-center justify-between gap-5 rounded-xl px-5 py-4"
                >
                  <span>
                    <span className="block text-[15px] font-extrabold">{c.ad}</span>
                    <span className="block text-[13px] text-muted">
                      {c.sehir} — {c.adres}
                    </span>
                  </span>
                  <span className="shrink-0 text-xs font-extrabold tracking-[.06em] text-brand">
                    →
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <BilgiAlFormu kampusSecimi />
        </div>
      </section>

      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <h2 className="mb-9 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Genel Müdürlük konumu
          </h2>
          <Placeholder
            not="harita — Bostanbaşı Mah. Turgut Özal Blv. No:98, Yeşilyurt / Malatya"
            className="h-[420px] rounded-2xl border border-line"
          />
        </div>
      </section>
    </>
  );
}
