"use client";

import { useState } from "react";
import { KAMPUSLER } from "@/lib/data/kampusler";

type Alan = { ad: string; etiket: string; tur?: string; cokSatir?: boolean };

const TABAN_ALANLAR: Alan[] = [
  { ad: "ad", etiket: "Ad Soyad" },
  { ad: "eposta", etiket: "E-posta", tur: "email" },
  { ad: "telefon", etiket: "Telefon", tur: "tel" },
  { ad: "brans", etiket: "Branş / Pozisyon" },
];

/**
 * Kariyer ve franchise sayfalarının paylaştığı başvuru formu.
 * Faz 1'de yalnızca arayüz — gönderim engellenir, kullanıcı bilgilendirilir.
 */
export function BasvuruFormu({
  baslik = "Genel Başvuru",
  aciklama = "Bilgilerinizi bırakın, uygun pozisyon açıldığında sizinle iletişime geçelim.",
  kampusSecimi = true,
  butonMetni = "BAŞVURUYU GÖNDER",
  alanlar = TABAN_ALANLAR,
}: {
  baslik?: string;
  aciklama?: string;
  kampusSecimi?: boolean;
  butonMetni?: string;
  alanlar?: Alan[];
}) {
  const [gonderildi, setGonderildi] = useState(false);

  return (
    <div className="kart rounded-2xl px-9 pt-9 pb-10">
      <h3 className="mb-2.5 text-2xl font-extrabold tracking-[-.01em]">{baslik}</h3>
      <p className="mb-6 text-sm leading-[1.6] text-faint">{aciklama}</p>

      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setGonderildi(true);
        }}
      >
        {alanlar.map((a) => (
          <div key={a.ad} className="grid">
            <label className="sr-only" htmlFor={`basvuru-${a.ad}`}>
              {a.etiket}
            </label>
            {a.cokSatir ? (
              <textarea
                id={`basvuru-${a.ad}`}
                name={a.ad}
                rows={4}
                placeholder={a.etiket}
                className="resize-y rounded-lg border border-line-soft bg-card px-[18px] py-[15px] text-sm text-ink outline-none focus:border-brand"
              />
            ) : (
              <input
                id={`basvuru-${a.ad}`}
                name={a.ad}
                type={a.tur ?? "text"}
                required
                placeholder={a.etiket}
                className="rounded-lg border border-line-soft bg-card px-[18px] py-[15px] text-sm text-ink outline-none focus:border-brand"
              />
            )}
          </div>
        ))}

        {kampusSecimi && (
          <>
            <label className="sr-only" htmlFor="basvuru-kampus">
              Tercih edilen kampüs
            </label>
            <select
              id="basvuru-kampus"
              name="kampus"
              defaultValue=""
              className="rounded-lg border border-line-soft bg-card px-[18px] py-[15px] text-sm text-ink outline-none focus:border-brand"
            >
              <option value="" disabled>
                Tercih ettiğiniz kampüs
              </option>
              {KAMPUSLER.map((k) => (
                <option key={k.slug} value={k.slug}>
                  {k.sehir} — {k.ad}
                </option>
              ))}
              <option value="genel-mudurluk">Genel Müdürlük</option>
            </select>
          </>
        )}

        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-brand p-4 text-[12.5px] font-extrabold tracking-[.06em] text-white hover:opacity-90"
        >
          {butonMetni}
        </button>

        {gonderildi && (
          <p role="status" className="text-[13px] leading-[1.6] text-muted">
            Form altyapısı henüz bağlanmadı. Başvurunuzu{" "}
            <a href="mailto:bilgi@kanguruokullari.k12.tr" className="font-semibold text-brand">
              bilgi@kanguruokullari.k12.tr
            </a>{" "}
            adresine iletebilirsiniz.
          </p>
        )}
      </form>
    </div>
  );
}
