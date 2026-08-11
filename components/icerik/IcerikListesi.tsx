"use client";

import Link from "next/link";
import { useState } from "react";
import { KartGorseli } from "@/components/ui/KartGorseli";
import { tarihiBicimle } from "@/lib/tarih";
import type { Icerik } from "@/lib/types";

const SAYFA_BOYU = 6;

/** Haberler ve duyurular sayfalarının paylaştığı sayfalanmış kart listesi. */
export function IcerikListesi({ icerikler }: { icerikler: Icerik[] }) {
  const [sayfa, setSayfa] = useState(0);
  const toplam = Math.max(1, Math.ceil(icerikler.length / SAYFA_BOYU));
  const gorunen = icerikler.slice(sayfa * SAYFA_BOYU, sayfa * SAYFA_BOYU + SAYFA_BOYU);

  return (
    <>
      <div className="grid grid-cols-3 gap-7">
        {gorunen.map((i) => (
          <Link
            key={i.slug}
            href={i.tur === "Haber" ? "/haberler" : "/duyurular"}
            className="kart group block overflow-hidden rounded-lg"
          >
            <KartGorseli
              gorsel={i.gorsel}
              alt={i.baslik}
              not="görsel — 800×560"
              sizes="440px"
              zoom="cok"
              className="h-[210px]"
            />
            <span className="block px-7 pt-6 pb-7">
              <span className="mb-3.5 flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] font-semibold text-muted">
                <span className="whitespace-nowrap">
                  <span className="mr-[7px] text-gold">▦</span>
                  {tarihiBicimle(i.tarih)}
                </span>
                <span className="whitespace-nowrap">
                  <span className="mr-[7px] text-gold">▤</span>
                  {i.tur}
                </span>
              </span>
              <span
                // Anasayfadaki haber şeridiyle aynı kural: tek renk magenta,
                // hover'da turuncu.
                className="mb-2.5 block text-[19px] leading-[1.35] font-extrabold tracking-[-.01em] text-brand transition-colors duration-[400ms] ease-linear group-hover:text-amber"
              >
                {i.baslik}
              </span>
              <span className="block text-sm leading-[1.75] text-muted">{i.ozet}</span>
            </span>
          </Link>
        ))}
      </div>

      {toplam > 1 && (
        <nav aria-label="Sayfalama" className="mt-11 flex gap-2.5">
          {Array.from({ length: toplam }, (_, i) => {
            const aktif = i === sayfa;
            return (
              <button
                key={i}
                type="button"
                onClick={() => setSayfa(i)}
                aria-current={aktif ? "page" : undefined}
                aria-label={`${i + 1}. sayfa`}
                // Tüm sayfa düğmeleri magenta durur, hover'da altına döner.
                // Bulunulan sayfa koyu magenta (`brand-deep`) ile ayrışır ve
                // hover tepkisi vermez — tıklanacak bir yer olmadığı belli olsun.
                className={`size-11 rounded-lg border text-[13px] font-bold transition-colors duration-[400ms] ease-in-out ${
                  aktif
                    ? "cursor-default border-brand-deep bg-brand-deep text-white"
                    : "cursor-pointer border-brand bg-brand text-white hover:border-gold hover:bg-gold hover:text-white"
                }`}
              >
                {i + 1}
              </button>
            );
          })}
        </nav>
      )}
    </>
  );
}
