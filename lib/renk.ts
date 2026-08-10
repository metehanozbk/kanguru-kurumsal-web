import type { Aksan } from "./types";

/**
 * Aksan → Tailwind sınıfı eşlemesi.
 *
 * Tailwind sınıf adlarını çalışma zamanında birleştiremez (`bg-${x}` derlenmez),
 * bu yüzden tam sınıf adları burada sabit olarak duruyor.
 *
 * `metin` alanı zemin üzerine gelen yazı rengidir. Sarı zeminde beyaz metin
 * yasak olduğu için (CLAUDE.md › kontrast) sarı ve altın koyu metin alır.
 */
export const AKSAN_ZEMIN: Record<Aksan, string> = {
  brand: "bg-brand text-white",
  orange: "bg-orange text-white",
  yellow: "bg-yellow text-ink",
  cyan: "bg-cyan text-white",
  navy: "bg-navy text-white",
  red: "bg-red text-white",
  gold: "bg-gold text-ink",
};

/** Kart üstündeki ince renk çubuğu için yalnızca zemin. */
export const AKSAN_CUBUK: Record<Aksan, string> = {
  brand: "bg-brand",
  orange: "bg-orange",
  yellow: "bg-yellow",
  cyan: "bg-cyan",
  navy: "bg-navy",
  red: "bg-red",
  gold: "bg-gold",
};

/** Etiket ve sayı gibi yalnız metin renginin gerektiği yerler. */
export const AKSAN_METIN: Record<Aksan, string> = {
  brand: "text-brand",
  orange: "text-orange",
  yellow: "text-yellow",
  cyan: "text-cyan",
  navy: "text-navy",
  red: "text-red",
  gold: "text-gold",
};
