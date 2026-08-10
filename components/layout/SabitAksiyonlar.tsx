"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/ui/Icon";

/** Yukarı çık düğmesinin belirmesi için gereken kaydırma miktarı. */
const ESIK = 400;

/**
 * Sağ altta sabit duran WhatsApp ve yukarı çık düğmeleri.
 *
 * WhatsApp her zaman görünür; yukarı çık düğmesi canlı sitedeki gibi sayfa
 * başında gizli, aşağı kaydırılınca yumuşakça belirir.
 */
export function SabitAksiyonlar() {
  const [gorunur, setGorunur] = useState(false);

  useEffect(() => {
    const kaydir = () => setGorunur(window.scrollY > ESIK);
    kaydir();
    window.addEventListener("scroll", kaydir, { passive: true });
    return () => window.removeEventListener("scroll", kaydir);
  }, []);

  return (
    <div className="fixed right-[26px] bottom-[26px] z-60 flex flex-col items-center gap-3.5">
      <span className="relative flex size-[62px] items-center justify-center">
        <span className="animate-wa-pulse absolute inset-0 rounded-full bg-[#25D366]" />
        <a
          href="https://wa.me/904442014"
          aria-label="WhatsApp ile yazın"
          target="_blank"
          rel="noreferrer"
          className="relative z-10 flex size-[62px] items-center justify-center rounded-full bg-[#25D366] shadow-[0_10px_30px_rgb(33_29_36_/_0.25)] transition-transform hover:scale-105"
        >
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <path
              d="M16.02 3C9.4 3 4 8.4 4 15.02c0 2.36.66 4.56 1.8 6.44L3 29l7.72-2.02a12.9 12.9 0 0 0 5.3 1.13h.01c6.62 0 12.02-5.4 12.02-12.02C28.05 8.47 22.65 3 16.02 3Zm0 21.99h-.01a10 10 0 0 1-5.1-1.4l-.37-.22-3.8 1 1.01-3.7-.24-.38a9.9 9.9 0 0 1-1.52-5.27C6 9.98 10.5 5.48 16.03 5.48c2.66 0 5.16 1.04 7.04 2.93a9.9 9.9 0 0 1 2.92 7.04c0 5.52-4.5 10.54-9.97 10.54Zm5.46-7.4c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.25-.46-2.38-1.47-.88-.78-1.47-1.75-1.65-2.05-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.5-.17-.01-.37-.01-.57-.01-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.5s1.08 2.9 1.23 3.1c.15.2 2.12 3.24 5.14 4.54.72.31 1.28.5 1.72.63.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z"
              fill="#fff"
            />
          </svg>
        </a>
      </span>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Sayfanın başına dön"
        tabIndex={gorunur ? 0 : -1}
        aria-hidden={!gorunur}
        className={`flex size-[46px] cursor-pointer items-center justify-center rounded-lg bg-amber text-white shadow-[0_8px_24px_rgb(33_29_36_/_0.2)] transition-all duration-[400ms] ease-linear hover:bg-ink-navy ${
          gorunur ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0"
        }`}
      >
        <Icon ad="yukari" size={19} />
      </button>
    </div>
  );
}
