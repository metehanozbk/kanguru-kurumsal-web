import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";

/**
 * Kart üstündeki görsel alanı.
 *
 * Görsel varsa `next/image` ile `object-cover`, yoksa ölçü notlu yer tutucu
 * basar. Aynı kararı üç ayrı kart bileşeninde tekrarlamamak için burada duruyor.
 */
/**
 * Kartın üzerine gelindiğinde görselin büyüme miktarı — canlı sitedeki iki
 * ayrı değer. Kartın kendisinde `group` sınıfı olmalı.
 */
const ZOOM = {
  yok: "",
  az: "transition-transform duration-300 ease-linear group-hover:scale-[1.05]",
  cok: "transition-transform duration-[400ms] ease-linear group-hover:scale-[1.1]",
} as const;

export function KartGorseli({
  gorsel,
  alt,
  not,
  sizes,
  zoom = "yok",
  className = "",
}: {
  gorsel?: string;
  alt: string;
  /** Görsel yokken yer tutucuda gösterilecek ölçü notu. */
  not: string;
  /** `next/image` boyut ipucu; kartın gerçek genişliğine yakın olmalı. */
  sizes: string;
  /** Hover büyümesi: kademe kartlarında `az`, haber kartlarında `cok`. */
  zoom?: keyof typeof ZOOM;
  className?: string;
}) {
  if (!gorsel) return <Placeholder not={not} className={className} />;

  return (
    <span className={`relative block overflow-hidden bg-placeholder ${className}`}>
      <Image
        src={gorsel}
        alt={alt}
        fill
        sizes={sizes}
        className={`object-cover ${ZOOM[zoom]}`}
      />
    </span>
  );
}
