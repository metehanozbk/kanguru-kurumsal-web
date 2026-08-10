"use client";

import Link from "next/link";
import { useState } from "react";
import { Placeholder } from "@/components/ui/Placeholder";
import { kademeBySlug } from "@/lib/data/kademeler";
import type { Bolge, Kampus } from "@/lib/types";

const TUMU = "Tümü" as const;

/** Bölge çipleriyle süzülen kampüs kartları. */
export function KampusListesi({
  kampusler,
  bolgeler,
}: {
  kampusler: Kampus[];
  bolgeler: Bolge[];
}) {
  const [secili, setSecili] = useState<Bolge | typeof TUMU>(TUMU);
  const gorunen = secili === TUMU ? kampusler : kampusler.filter((k) => k.bolge === secili);

  return (
    <>
      <div className="mb-[34px] flex flex-wrap gap-2.5">
        {[TUMU, ...bolgeler].map((b) => {
          const aktif = b === secili;
          return (
            <button
              key={b}
              type="button"
              onClick={() => setSecili(b)}
              aria-pressed={aktif}
              className={`cursor-pointer rounded-full border-[1.5px] px-[18px] py-2.5 text-[12.5px] font-bold tracking-[.03em] transition-colors ${
                aktif
                  ? "border-brand bg-brand text-white"
                  : "border-line-soft bg-card text-muted hover:border-brand"
              }`}
            >
              {b}
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-3 gap-5">
        {gorunen.map((c) => (
          <Link key={c.slug} href={`/kampus/${c.slug}`} className="kart block overflow-hidden rounded-2xl">
            <Placeholder not="kampüs görseli — 800×480" className="h-[170px]" />
            <span className="block px-6 pt-6 pb-[26px]">
              <span className="mb-2 block text-[10.5px] font-extrabold tracking-[.16em] text-brand uppercase">
                {c.sehir}
              </span>
              <span className="mb-2.5 block text-[19px] font-extrabold tracking-[-.01em]">{c.ad}</span>
              <span className="mb-2 block text-[13px] leading-[1.55] text-faint">{c.adres}</span>
              <span className="mb-3.5 block text-[13px] font-bold text-ink">{c.telefon}</span>
              <span className="flex flex-wrap gap-1.5">
                {c.kademeSluglari.map((ks) => (
                  <span
                    key={ks}
                    className="rounded-[5px] bg-placeholder px-[9px] py-[5px] text-[10.5px] font-bold tracking-[.04em] text-muted"
                  >
                    {kademeBySlug(ks)?.ad ?? ks}
                  </span>
                ))}
              </span>
              <span className="mt-[18px] inline-flex text-xs font-extrabold tracking-[.06em] text-brand">
                KAMPÜSÜ İNCELE →
              </span>
            </span>
          </Link>
        ))}
      </div>

      {gorunen.length === 0 && (
        <p className="text-[15px] text-muted">Bu bölgede henüz kampüsümüz bulunmuyor.</p>
      )}
    </>
  );
}
