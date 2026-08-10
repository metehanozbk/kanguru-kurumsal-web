import Image from "next/image";
import { Placeholder } from "@/components/ui/Placeholder";

/**
 * Kart üstündeki görsel alanı.
 *
 * Görsel varsa `next/image` ile `object-cover`, yoksa ölçü notlu yer tutucu
 * basar. Aynı kararı üç ayrı kart bileşeninde tekrarlamamak için burada duruyor.
 */
export function KartGorseli({
  gorsel,
  alt,
  not,
  sizes,
  className = "",
}: {
  gorsel?: string;
  alt: string;
  /** Görsel yokken yer tutucuda gösterilecek ölçü notu. */
  not: string;
  /** `next/image` boyut ipucu; kartın gerçek genişliğine yakın olmalı. */
  sizes: string;
  className?: string;
}) {
  if (!gorsel) return <Placeholder not={not} className={className} />;

  return (
    <span className={`relative block overflow-hidden bg-placeholder ${className}`}>
      <Image src={gorsel} alt={alt} fill sizes={sizes} className="object-cover" />
    </span>
  );
}
