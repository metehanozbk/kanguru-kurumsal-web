"use client";

import { useState } from "react";
import { KAMPUSLER } from "@/lib/data/kampusler";

/**
 * "Biz Sizi Arayalım" formu.
 *
 * Faz 1'de yalnızca arayüz (CLAUDE.md › Mimari Kararlar): gönderim engellenir
 * ve kullanıcıya formun henüz aktif olmadığı söylenir. Sessizce hiçbir şey
 * yapmayan bir buton, çalıştığını sanan kullanıcıyı yanıltırdı.
 */
export function BilgiAlFormu({ kampusSecimi = false }: { kampusSecimi?: boolean }) {
  const [gonderildi, setGonderildi] = useState(false);

  return (
    <div className="w-full max-w-[560px] overflow-hidden rounded-lg bg-card shadow-[0_16px_50px_rgb(0_0_0_/_0.25)]">
      <div className="bg-gold px-10 py-[38px] text-center text-white">
        <span className="mb-2.5 block text-[32px] font-extrabold tracking-[-.01em]">
          Biz Sizi Arayalım!
        </span>
        <span className="block text-[15px] leading-[1.6] opacity-95">
          Okulumuz hakkında bilgi almak için bilgilerinizi bırakın
        </span>
      </div>

      <form
        className="grid gap-[18px] px-11 pt-11 pb-12"
        onSubmit={(e) => {
          e.preventDefault();
          setGonderildi(true);
        }}
      >
        <label className="sr-only" htmlFor="bilgi-ad">
          Adınız Soyadınız
        </label>
        <input
          id="bilgi-ad"
          name="ad"
          required
          placeholder="Adınız Soyadınız"
          className="rounded-md border border-line-soft bg-card px-[18px] py-[17px] text-[14.5px] text-ink outline-none focus:border-brand"
        />

        <label className="sr-only" htmlFor="bilgi-telefon">
          Telefon Numaranız
        </label>
        <input
          id="bilgi-telefon"
          name="telefon"
          type="tel"
          required
          placeholder="Telefon Numaranız"
          className="rounded-md border border-line-soft bg-card px-[18px] py-[17px] text-[14.5px] text-ink outline-none focus:border-brand"
        />

        {kampusSecimi && (
          <>
            <label className="sr-only" htmlFor="bilgi-kampus">
              Kampüs
            </label>
            <select
              id="bilgi-kampus"
              name="kampus"
              defaultValue=""
              className="rounded-md border border-line-soft bg-card px-[18px] py-[17px] text-[14.5px] text-ink outline-none focus:border-brand"
            >
              <option value="" disabled>
                Kampüs seçin
              </option>
              {KAMPUSLER.map((k) => (
                <option key={k.slug} value={k.slug}>
                  {k.sehir} — {k.ad}
                </option>
              ))}
            </select>
          </>
        )}

        <button
          type="submit"
          className="mt-2 cursor-pointer rounded-md bg-gold p-[18px] text-sm font-extrabold tracking-[.08em] text-white hover:opacity-90"
        >
          BİLGİ AL
        </button>

        {gonderildi && (
          <p role="status" className="text-center text-[13px] leading-[1.6] text-muted">
            Form altyapısı henüz bağlanmadı. Bize doğrudan{" "}
            <a href="tel:4442014" className="font-semibold text-brand">
              444 2014
            </a>{" "}
            numarasından ulaşabilirsiniz.
          </p>
        )}
      </form>
    </div>
  );
}
