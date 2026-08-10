import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { KURUM, SOSYAL_HESAPLAR } from "@/lib/data/kurum";
import { FOOTER_MENU } from "@/lib/data/navigasyon";
import { icerikler } from "@/lib/data/icerikler";

export function SiteFooter() {
  const sonIcerikler = icerikler().slice(0, 8);

  return (
    <footer className="bg-brand-soft text-white">
      <div className="mx-auto grid max-w-[1560px] grid-cols-[repeat(auto-fit,minmax(250px,1fr))] items-start gap-12 px-[42px] pt-[76px] pb-[66px]">
        {/* Künye */}
        <div className="min-w-0">
          <Image
            src="/logo-light.svg"
            alt={KURUM.ad}
            width={290}
            height={88}
            className="mb-[26px] block h-[88px] w-auto"
          />
          <p className="mb-[34px] max-w-[420px] text-[17px] leading-[1.95] text-pretty">
            {KURUM.aciklama}
          </p>
          <span className="flex gap-3.5">
            {SOSYAL_HESAPLAR.map((s) => (
              <a
                key={s.ad}
                href={s.href}
                aria-label={s.ad}
                target="_blank"
                rel="noreferrer"
                className="flex size-11 items-center justify-center rounded-full bg-ink-navy text-white transition-colors hover:bg-gold hover:text-white"
              >
                <Icon ad={s.ikon} size={17} />
              </a>
            ))}
          </span>
        </div>

        {/* Son haber ve duyurular */}
        <div className="min-w-0">
          <span className="mb-[30px] block text-[21px] font-extrabold">Son Haber ve Duyurular</span>
          <span className="grid gap-5 text-base leading-[1.5]">
            {sonIcerikler.map((i) => (
              <Link
                key={i.slug}
                href={i.tur === "Haber" ? "/haberler" : "/duyurular"}
                className="flex items-baseline gap-2.5 text-white hover:text-gold"
              >
                <span className="shrink-0 text-gold">›</span>
                {i.baslik}
              </Link>
            ))}
          </span>
        </div>

        {/* Menü */}
        <div className="min-w-0">
          <span className="mb-[30px] block text-[21px] font-extrabold">Menü</span>
          <span className="grid gap-5 text-base">
            {FOOTER_MENU.map((m) => (
              <Link
                key={m.ad}
                href={m.href}
                className="flex items-baseline gap-2.5 text-white hover:text-gold"
              >
                <span className="shrink-0 text-gold">›</span>
                {m.ad}
              </Link>
            ))}
          </span>
        </div>

        {/* İletişim */}
        <div className="min-w-0">
          <span className="mb-[30px] block text-[21px] font-extrabold">İletişim</span>
          <span className="grid gap-6 text-[17px] leading-[1.7] break-words">
            <span className="grid grid-cols-[32px_1fr] items-start gap-3.5">
              <Icon ad="konum" size={18} className="text-gold" />
              <span>{KURUM.adres}</span>
            </span>
            <a
              href={KURUM.telefonHref}
              className="grid grid-cols-[32px_1fr] items-center gap-3.5 text-white hover:text-gold"
            >
              <Icon ad="telefon" size={18} className="text-gold" />
              <span>{KURUM.telefon}</span>
            </a>
            <a
              href={`mailto:${KURUM.eposta}`}
              className="grid min-w-0 grid-cols-[32px_1fr] items-center gap-3.5 text-white hover:text-gold"
            >
              <Icon ad="eposta" size={18} className="text-gold" />
              <span>{KURUM.eposta}</span>
            </a>
          </span>
        </div>
      </div>

      {/* Telif şeridi */}
      <div className="bg-ink-navy">
        <div className="mx-auto flex max-w-[1560px] flex-wrap items-center justify-between gap-6 px-[42px] py-[26px] text-[17px] text-white">
          <span>Copyrights © {new Date().getFullYear()} {KURUM.uzunAd}.</span>
          <span className="flex items-center gap-2.5 text-sm text-white/80">
            <span className="size-[22px] shrink-0 rounded-full bg-[linear-gradient(90deg,#f5921e_50%,#4a2c6b_50%)]" />
            <span className="leading-[1.15]">
              <span className="block font-semibold">Mandalin</span>
              <span className="block text-[11px] opacity-80">Ajans</span>
            </span>
          </span>
        </div>
      </div>
    </footer>
  );
}
