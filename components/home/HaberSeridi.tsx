"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { KartGorseli } from "@/components/ui/KartGorseli";
import { tarihiBicimle } from "@/lib/tarih";
import type { Icerik } from "@/lib/types";

const SAYFA_BOYU = 3;

/** Anasayfadaki üçlü haber şeridi; ok tuşlarıyla sayfa değiştirir. */
export function HaberSeridi({ icerikler }: { icerikler: Icerik[] }) {
  const [sayfa, setSayfa] = useState(0);
  const sayfaSayisi = Math.max(1, Math.ceil(icerikler.length / SAYFA_BOYU));
  const gorunen = icerikler.slice(sayfa * SAYFA_BOYU, sayfa * SAYFA_BOYU + SAYFA_BOYU);

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-content px-8 pt-[88px] pb-24">
        <div className="mb-11 flex items-start justify-between gap-10">
          <div>
            <h2 className="mb-3 text-[46px] leading-[1.12] font-extrabold tracking-[-.02em] text-brand">
              Haber ve Duyurular
            </h2>
            <span className="flex items-center gap-2.5 text-[13.5px] font-semibold text-gold">
              <Link href="/haberler" className="text-gold hover:text-brand">
                Tüm Haberleri Gör
              </Link>
              <span>—</span>
              <Link href="/duyurular" className="text-gold hover:text-brand">
                Tüm Duyuruları Gör
              </Link>
            </span>
          </div>

          <span className="flex gap-3">
            <button
              type="button"
              onClick={() => setSayfa((s) => (s - 1 + sayfaSayisi) % sayfaSayisi)}
              aria-label="Önceki haberler"
              className="flex size-[52px] cursor-pointer items-center justify-center rounded-lg border border-line-soft bg-card text-ink hover:border-brand"
            >
              <Icon ad="ok-sol" size={18} />
            </button>
            <button
              type="button"
              onClick={() => setSayfa((s) => (s + 1) % sayfaSayisi)}
              aria-label="Sonraki haberler"
              className="flex size-[52px] cursor-pointer items-center justify-center rounded-lg border border-line-soft bg-card text-ink hover:border-brand"
            >
              <Icon ad="ok-sag" size={18} />
            </button>
          </span>
        </div>

        <div className="grid grid-cols-3 gap-7">
          {gorunen.map((h) => (
            <Link
              key={h.slug}
              href={h.tur === "Haber" ? "/haberler" : "/duyurular"}
              className="group block overflow-hidden rounded-lg bg-card shadow-[0_6px_24px_rgb(33_29_36_/_0.06)]"
            >
              <KartGorseli
                gorsel={h.gorsel}
                alt={h.baslik}
                not="haber görseli — 800×560"
                sizes="440px"
                zoom="cok"
                className="h-[230px]"
              />
              <span className="block px-7 pt-[26px] pb-[30px]">
                <span className="mb-3.5 flex flex-wrap gap-x-5 gap-y-2.5 text-[13px] font-semibold text-muted">
                  <span className="whitespace-nowrap">
                    <span className="mr-[7px] text-gold">▦</span>
                    {tarihiBicimle(h.tarih)}
                  </span>
                  <span className="whitespace-nowrap">
                    <span className="mr-[7px] text-gold">▤</span>
                    {h.tur}
                  </span>
                </span>
                <span
                  // Başlıklar içeriğin aksan rengini değil tek renk magentayı
                  // kullanır; hover'da turuncuya döner. İçerik başına renk
                  // verildiğinde altın aksanlı kartlarda hover farkı
                  // görünmüyordu — iki ton birbirine fazla yakın.
                  className="mb-2.5 block text-xl leading-[1.35] font-extrabold tracking-[-.01em] text-brand transition-colors duration-[400ms] ease-linear group-hover:text-amber"
                >
                  {h.baslik}
                </span>
                <span className="block text-sm leading-[1.75] text-muted">{h.ozet}</span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
