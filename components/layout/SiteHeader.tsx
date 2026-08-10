import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MegaMenu } from "./MegaMenu";
import { TopBar } from "./TopBar";
import { ANA_MENU } from "@/lib/data/navigasyon";
import { KURUM } from "@/lib/data/kurum";

/**
 * Üst bar + sticky beyaz header.
 *
 * Sadece açılır menü etkileşimi client'ta çalışır (`MegaMenu`); logo, arama
 * ve kabuk sunucu bileşeni olarak kalır.
 */
export function SiteHeader() {
  return (
    <>
      <TopBar />
      <header className="sticky top-0 z-50 bg-card shadow-[0_1px_0_rgb(33_29_36_/_0.07)]">
        <div className="mx-auto flex max-w-wide items-stretch gap-10 px-8 py-5">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${KURUM.ad} — Anasayfa`}>
            <Image
              src="/logo.svg"
              alt={KURUM.ad}
              width={210}
              height={64}
              priority
              className="block h-16 w-auto"
            />
          </Link>

          <MegaMenu menu={ANA_MENU} />

          <Link
            href="/haberler"
            aria-label="Ara"
            className="flex shrink-0 items-center text-brand hover:text-gold"
          >
            <Icon ad="ara" size={22} />
          </Link>
        </div>
      </header>
    </>
  );
}
