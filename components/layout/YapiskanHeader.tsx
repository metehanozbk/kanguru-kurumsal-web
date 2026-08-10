"use client";

import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

/** Header'ın yapışması için gereken kaydırma miktarı — üst barın yüksekliği. */
const ESIK = 140;

/**
 * Header'ı canlı sitedeki gibi davrandırır: sayfa başında akışın içinde durur,
 * aşağı kaydırılınca üstten kayarak gelip ekrana yapışır.
 *
 * Yapıştığı anda akıştan çıktığı için altına kendi yüksekliğinde bir boşluk
 * bırakılır; yoksa içerik header kadar yukarı sıçrar.
 *
 * Yalnızca yapışma durumunu yönetir — header'ın içeriği sunucu bileşeni olarak
 * kalır, `children` olarak gelir.
 */
export function YapiskanHeader({ children }: { children: ReactNode }) {
  const [yapisik, setYapisik] = useState(false);
  const [yukseklik, setYukseklik] = useState(0);
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const olc = () => {
      if (ref.current) setYukseklik(ref.current.offsetHeight);
    };
    const kaydir = () => setYapisik(window.scrollY > ESIK);

    olc();
    kaydir();
    window.addEventListener("scroll", kaydir, { passive: true });
    window.addEventListener("resize", olc);
    return () => {
      window.removeEventListener("scroll", kaydir);
      window.removeEventListener("resize", olc);
    };
  }, []);

  return (
    <>
      <header
        ref={ref}
        className={`z-50 bg-card shadow-[0_1px_0_rgb(33_29_36_/_0.07)] ${
          yapisik
            ? "animate-header-in fixed top-0 left-0 w-full shadow-[0_2px_18px_rgb(33_29_36_/_0.1)]"
            : "relative"
        }`}
      >
        {children}
      </header>
      {yapisik && <div aria-hidden style={{ height: yukseklik }} />}
    </>
  );
}
