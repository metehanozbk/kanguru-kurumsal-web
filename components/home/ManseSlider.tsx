"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Slide } from "@/lib/types";

/**
 * Manşet slider — çapraz geçişli, otomatik dönen.
 *
 * Görseller gelmediği için her slayt magenta yer tutucu + dosya notu gösterir.
 * Otomatik geçiş kullanıcı ok tuşlarına bastığında yeniden başlar; sürekli
 * dönen bir zamanlayıcının tıklamanın hemen ardından slayt değiştirmesi
 * rahatsız edici oluyor.
 *
 * Navigasyon yalnızca iki çıplak ok — tasarım paketinde nokta göstergesi yok,
 * canlı sitede ise hiç kontrol yok. Ortası paket lehine karara bağlandı.
 * Gerçek görseller 1920×640 ve yazıları içine gömülü geliyor; bu yüzden
 * canlı sitedeki %40 koyu katman uygulanmıyor.
 */
export function ManseSlider({
  slides,
  otomatikOynat = true,
  gecisSuresiSn = 6,
}: {
  slides: Slide[];
  otomatikOynat?: boolean;
  gecisSuresiSn?: number;
}) {
  const [aktif, setAktif] = useState(0);
  const zamanlayici = useRef<ReturnType<typeof setInterval> | null>(null);

  const baslat = useCallback(() => {
    if (zamanlayici.current) clearInterval(zamanlayici.current);
    if (!otomatikOynat || slides.length < 2) return;
    const sn = Math.max(2, gecisSuresiSn);
    zamanlayici.current = setInterval(
      () => setAktif((a) => (a + 1) % slides.length),
      sn * 1000,
    );
  }, [otomatikOynat, gecisSuresiSn, slides.length]);

  useEffect(() => {
    baslat();
    return () => {
      if (zamanlayici.current) clearInterval(zamanlayici.current);
    };
  }, [baslat]);

  function gec(i: number) {
    setAktif((i + slides.length) % slides.length);
    baslat();
  }

  return (
    <section aria-label="Manşet" className="relative h-[640px] overflow-hidden bg-brand">
      {slides.map((s, i) => (
        <Link
          key={s.gorselNotu}
          href={s.href}
          aria-hidden={i !== aktif}
          tabIndex={i === aktif ? 0 : -1}
          className="absolute inset-0 flex items-center justify-center bg-brand transition-opacity duration-[550ms] ease-out"
          style={{ opacity: i === aktif ? 1 : 0, pointerEvents: i === aktif ? "auto" : "none" }}
        >
          {s.gorsel ? (
            <Image
              src={s.gorsel}
              alt={s.alt ?? ""}
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover object-center"
            />
          ) : (
            <span className="font-mono text-xs text-white/60">{s.gorselNotu}</span>
          )}
        </Link>
      ))}

      <button
        type="button"
        onClick={() => gec(aktif - 1)}
        aria-label="Önceki manşet"
        className="absolute top-1/2 left-[34px] z-10 h-[66px] w-[46px] -translate-y-1/2 cursor-pointer text-[44px] leading-none text-white transition-opacity hover:opacity-70"
      >
        ‹
      </button>
      <button
        type="button"
        onClick={() => gec(aktif + 1)}
        aria-label="Sonraki manşet"
        className="absolute top-1/2 right-[34px] z-10 h-[66px] w-[46px] -translate-y-1/2 cursor-pointer text-[44px] leading-none text-white transition-opacity hover:opacity-70"
      >
        ›
      </button>
    </section>
  );
}
