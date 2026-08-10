"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { KAMPUS_ALT_MENU } from "@/lib/data/navigasyon";

/**
 * Kampüs sayfalarının alt navigasyonu — global header'ın altında yaşar.
 *
 * Genel Müdürlük ↔ Kampüs ayrımı buradan okunur: kullanıcı bir kampüsün
 * içindeyken hangi bölümde olduğunu bu şerit gösterir.
 */
export function KampusAltNav({ slug }: { slug: string }) {
  const pathname = usePathname();
  const kok = `/kampus/${slug}`;

  return (
    <nav aria-label="Kampüs bölümleri" className="border-b border-line bg-card">
      <div className="mx-auto flex max-w-content gap-8 px-8">
        {KAMPUS_ALT_MENU.map((m) => {
          const href = m.segment ? `${kok}/${m.segment}` : kok;
          const aktif = pathname === href;
          return (
            <Link
              key={m.ad}
              href={href}
              aria-current={aktif ? "page" : undefined}
              className={`border-b-2 py-4 text-[13px] font-extrabold tracking-[.04em] uppercase transition-colors ${
                aktif
                  ? "border-brand text-brand"
                  : "border-transparent text-muted hover:border-line-soft hover:text-brand"
              }`}
            >
              {m.ad}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
