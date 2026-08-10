"use client";

import { useState } from "react";

/** Kampüs ön kayıt formu — Faz 1'de yalnızca arayüz. */
export function OnKayitFormu({ kademeAdlari }: { kademeAdlari: string[] }) {
  const [gonderildi, setGonderildi] = useState(false);

  return (
    <div className="kart rounded-2xl px-9 pt-[38px] pb-10">
      <span className="mb-5 block h-[5px] w-11 rounded-[3px] bg-yellow" />
      <h2 className="mb-2.5 text-2xl font-extrabold tracking-[-.01em]">Ön Kayıt Formu</h2>
      <p className="mb-[22px] text-sm leading-[1.6] text-faint">
        Bilgilerinizi bırakın, kampüs kayıt birimimiz sizi arasın.
      </p>

      <form
        className="grid gap-3"
        onSubmit={(e) => {
          e.preventDefault();
          setGonderildi(true);
        }}
      >
        <label className="sr-only" htmlFor="kayit-ad">
          Ad Soyad
        </label>
        <input
          id="kayit-ad"
          name="ad"
          required
          placeholder="Ad Soyad"
          className="rounded-lg border border-line-soft bg-card px-[18px] py-[15px] text-sm text-ink outline-none focus:border-brand"
        />

        <label className="sr-only" htmlFor="kayit-telefon">
          Telefon
        </label>
        <input
          id="kayit-telefon"
          name="telefon"
          type="tel"
          required
          placeholder="Telefon"
          className="rounded-lg border border-line-soft bg-card px-[18px] py-[15px] text-sm text-ink outline-none focus:border-brand"
        />

        <label className="sr-only" htmlFor="kayit-kademe">
          Kademe
        </label>
        <select
          id="kayit-kademe"
          name="kademe"
          defaultValue=""
          className="rounded-lg border border-line-soft bg-card px-[18px] py-[15px] text-sm text-ink outline-none focus:border-brand"
        >
          <option value="" disabled>
            Kademe seçin
          </option>
          {kademeAdlari.map((ad) => (
            <option key={ad} value={ad}>
              {ad}
            </option>
          ))}
        </select>

        <button
          type="submit"
          className="cursor-pointer rounded-lg bg-brand p-4 text-[12.5px] font-extrabold tracking-[.06em] text-white hover:opacity-90"
        >
          ÖN KAYIT BIRAK
        </button>

        {gonderildi && (
          <p role="status" className="text-[13px] leading-[1.6] text-muted">
            Form altyapısı henüz bağlanmadı. Kampüsümüze doğrudan{" "}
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
