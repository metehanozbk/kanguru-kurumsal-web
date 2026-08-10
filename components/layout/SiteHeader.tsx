import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { MegaMenu } from "./MegaMenu";
import { TopBar } from "./TopBar";
import { YapiskanHeader } from "./YapiskanHeader";
import { ANA_MENU } from "@/lib/data/navigasyon";
import { KURUM } from "@/lib/data/kurum";

/**
 * Üst bar + aşağı kaydırınca yapışan beyaz header.
 *
 * Yalnızca açılır menü ve yapışma davranışı client'ta çalışır (`MegaMenu`,
 * `YapiskanHeader`); logo, arama ve kabuk sunucu bileşeni olarak kalır.
 */
export function SiteHeader() {
  return (
    <>
      <TopBar />
      <YapiskanHeader>
        {/* Canlı sitedeki gibi tam genişlik, 50px yan boşluk, 86px yükseklik. */}
        <div className="flex h-[86px] items-stretch px-[50px]">
          <Link href="/" className="flex shrink-0 items-center" aria-label={`${KURUM.ad} — Anasayfa`}>
            <Image
              src="/logo.svg"
              alt={KURUM.ad}
              width={180}
              height={75}
              priority
              className="block h-[75px] w-auto"
            />
          </Link>

          <MegaMenu menu={ANA_MENU} />

          <Link
            href="/haberler"
            aria-label="Ara"
            // 125px, canlıda menünün bitişiyle arama ikonu arasındaki mesafe.
            className="ml-[125px] flex shrink-0 items-center text-brand-deep hover:text-gold"
          >
            <Icon ad="ara" size={22} />
          </Link>
        </div>
      </YapiskanHeader>
    </>
  );
}
