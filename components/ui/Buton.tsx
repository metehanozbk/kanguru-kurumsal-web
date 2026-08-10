import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

const TABAN =
  "inline-block rounded-md px-[26px] py-[15px] text-[13.5px] font-bold transition-opacity";

const TONLAR = {
  altin: "bg-gold text-white hover:text-white hover:opacity-90",
  marka: "bg-brand text-white hover:text-white hover:opacity-90",
  beyaz: "bg-card text-brand hover:text-brand hover:opacity-90",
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
