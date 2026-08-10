import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const TABAN =
  "inline-block rounded-md border px-[26px] py-[15px] text-[13.5px] font-bold transition-colors duration-[400ms] ease-in-out";

/**
 * Hover'da opaklık değil **renk** değişir — canlı sitedeki `.main-btn:hover`
 * kuralı zemini ve kenarlığı birlikte magentaya (`#9e1f63`) çeviriyor.
 * Kenarlık taban sınıfta duruyor ki geçiş sırasında kutu boyutu oynamasın.
 */
const TONLAR = {
  altin:
    "border-gold bg-gold text-white hover:border-brand-soft hover:bg-brand-soft hover:text-white",
  marka: "border-brand bg-brand text-white hover:border-gold hover:bg-gold hover:text-white",
  beyaz:
    "border-card bg-card text-brand hover:border-brand-soft hover:bg-brand-soft hover:text-white",
} as const;

type Ton = keyof typeof TONLAR;

/** Tasarımdaki birincil buton — çoğunlukla altın zemin, beyaz metin. */
export function Buton({
  href,
  ton = "altin",
  className = "",
  children,
  ...rest
}: {
  href: string;
  ton?: Ton;
  className?: string;
  children: ReactNode;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">) {
  return (
    <Link href={href} className={`${TABAN} ${TONLAR[ton]} ${className}`} {...rest}>
      {children}
    </Link>
  );
}
