"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/Icon";
import type { Slide } from "@/lib/types";

/**
 * Manşet slider — çapraz geçişli, otomatik dönen.
 *
 * Görseller gelmediği için her slayt çizgili yer tutucu + dosya notu gösterir.
 * Otomatik geçiş kullanıcı ok tuşlarına bastığında yeniden başlar; sürekli
 * dönen bir zamanlayıcının tıklamanın hemen ardından slayt değiştirmesi
 * rahatsız edici oluyor.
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
    <section aria-label="Manşet" className="relative h-[640px] overflow-hidden bg-placeholder">
      {slides.map((s, i) => (
        <Link
          key={s.gorselNotu}
          href={s.href}
          aria-hidden={i !== aktif}
          tabIndex={i === aktif ? 0 : -1}
          className="ph absolute inset-0 flex items-end p-6 transition-opacity duration-500"
          style={{ opacity: i === aktif ? 1 : 0, pointerEvents: i === aktif ? "auto" : "none" }}
        >
          <span className="font-mono text-[11.5px] text-faint">{s.gorselNotu}</span>
        </Link>
      ))}

      <button
        type="button"
        onClick={() => gec(aktif - 1)}
        aria-label="Önceki manşet"
        className="absolute top-1/2 left-6 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-ink transition-colors hover:bg-white"
      >
        <Icon ad="ok-sol" size={20} />
      </button>
      <button
        type="button"
        onClick={() => gec(aktif + 1)}
        aria-label="Sonraki manşet"
        className="absolute top-1/2 right-6 z-10 flex size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/85 text-ink transition-colors hover:bg-white"
      >
        <Icon ad="ok-sag" size={20} />
      </button>

      <span className="absolute bottom-6 left-1/2 z-10 flex -translate-x-1/2 gap-2.5">
        {slides.map((s, i) => (
          <button
            key={s.gorselNotu}
            type="button"
            onClick={() => gec(i)}
            aria-label={`${i + 1}. manşete git`}
            aria-current={i === aktif}
            className={`h-2.5 cursor-pointer rounded-full transition-all ${
              i === aktif ? "w-7 bg-brand" : "w-2.5 bg-white/70 hover:bg-white"
            }`}
          />
        ))}
      </span>
    </section>
  );
}
