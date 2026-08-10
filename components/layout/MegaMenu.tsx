"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { MenuOgesi } from "@/lib/types";

/**
 * Ana navigasyon ve açılır menüler.
 *
 * İki seviye destekler: `alt` birinci açılır panel, `altAlt` ise ilk alt
 * öğenin üzerine gelindiğinde sağda açılan ikinci panel (tasarımda
 * EĞİTİM › YAŞAM BECERİLERİ MERKEZİ › atölyeler).
 *
 * Açılma hem `mouseenter` hem `focus` ile tetiklenir; klavyeyle gezen
 * kullanıcı da panelleri görebilsin diye.
 */
export function MegaMenu({ menu }: { menu: MenuOgesi[] }) {
  const [acik, setAcik] = useState<string | null>(null);
  const [altAcik, setAltAcik] = useState(false);

  function kapat() {
    setAcik(null);
    setAltAcik(false);
  }

  return (
    <nav
      // `-my-5` header'ın dikey dolgusunu yutar; içeride ayrıca `py-5`
      // olmadığı için menü öğeleri header'ın tam yüksekliğine uzanır ve
      // açılır panel (`top-full`) canlı sitedeki gibi alt kenardan başlar.
      className="-my-5 ml-auto flex min-w-0 items-stretch justify-end gap-x-[clamp(12px,1.8vw,34px)] overflow-visible text-sm font-extrabold tracking-[.04em] whitespace-nowrap text-brand"
      onMouseLeave={kapat}
    >
      {menu.map((oge) => {
        const acilirVar = Boolean(oge.alt?.length);
        const bu = acik === oge.ad;

        if (!acilirVar) {
          return (
            <Link
              key={oge.ad}
              href={oge.href}
              className="flex items-center text-brand hover:text-gold"
              onFocus={kapat}
            >
              {oge.ad}
            </Link>
          );
        }

        return (
          <span
            key={oge.ad}
            className="relative z-60 flex items-center self-stretch"
            onMouseEnter={() => {
              setAcik(oge.ad);
              setAltAcik(false);
            }}
          >
            <Link
              href={oge.href}
              className="flex items-center text-brand hover:text-gold"
              aria-expanded={bu}
              onFocus={() => {
                setAcik(oge.ad);
                setAltAcik(false);
              }}
            >
              {oge.ad}
            </Link>

            <span
              className="absolute top-full left-0 flex items-start gap-1.5 transition-opacity duration-200"
              style={{ opacity: bu ? 1 : 0, visibility: bu ? "visible" : "hidden" }}
            >
              {/* Birinci seviye */}
              <span className="grid min-w-[230px] self-start bg-brand-deep">
                {oge.alt!.map((a, i) => {
                  const ikinciSeviyeTetigi = i === 0 && Boolean(oge.altAlt?.length);
                  return (
                    <Link
                      key={a.ad}
                      href={a.href}
                      onMouseEnter={() => setAltAcik(ikinciSeviyeTetigi)}
                      onFocus={() => setAltAcik(ikinciSeviyeTetigi)}
                      className="flex items-center justify-between gap-3.5 border-b border-white/15 px-[18px] py-[11px] text-[13px] font-bold tracking-[.03em] text-white last:border-b-0 hover:text-gold"
                    >
                      <span>{a.ad}</span>
                      {ikinciSeviyeTetigi && <Icon ad="ok-sag" size={13} />}
                    </Link>
                  );
                })}
              </span>

              {/* İkinci seviye */}
              {oge.altAlt?.length ? (
                <span
                  className="min-w-[225px] self-start bg-brand-deep transition-opacity duration-200"
                  style={{ display: altAcik ? "grid" : "none", opacity: altAcik ? 1 : 0 }}
                  onMouseEnter={() => setAltAcik(true)}
                >
                  {oge.altAlt.map((a) => (
                    <Link
                      key={a.ad}
                      href={a.href}
                      className="border-b border-white/15 px-[18px] py-[11px] text-[13px] font-bold tracking-[.03em] text-white last:border-b-0 hover:text-gold"
                    >
                      {a.ad}
                    </Link>
                  ))}
                </span>
              ) : null}
            </span>
          </span>
        );
      })}
    </nav>
  );
}
