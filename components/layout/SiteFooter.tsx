import Image from "next/image";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { KURUM, SOSYAL_HESAPLAR } from "@/lib/data/kurum";
import { FOOTER_MENU } from "@/lib/data/navigasyon";
import { icerikler } from "@/lib/data/icerikler";

/**
 * "Son Haber ve Duyurular" ve "Menü" kolonlarındaki liste bağlantıları.
 *
 * Hover'da satır bir bütün olarak 6px sağa kayar ve metin altına döner. Kayma
 * `translate` ile yapıldığı için ok ile metin arasındaki hiza bozulmaz —
 * `margin`/`padding` ile yapılsaydı ok yerinde kalır, metin kayardı.
 * `transition-all` hem rengi hem konumu aynı eğriyle yumuşatır.
 */
const LISTE_BAGLANTISI =
  "flex items-baseline gap-2.5 text-white transition-all duration-300 ease-in-out hover:translate-x-1.5 hover:text-gold";

/**
 * Site altı — ölçüler canlı siteden alındı.
 *
 * Kolonlar eşit değil: 370 / 270 / 170 / 270 px, aralarında 30px boşluk.
 * `fr` oranları bu piksellerle birebir örtüşüyor çünkü kapsayıcı 1170px
 * (1200px kutu − 2×15px dolgu) ve boşluklar düşüldüğünde kalan 1080px tam
 * olarak bu dört sayının toplamı.
 */
export function SiteFooter() {
  const sonIcerikler = icerikler().slice(0, 8);

  return (
    <footer className="bg-brand-soft text-white">
      <div className="mx-auto grid max-w-[1200px] grid-cols-[370fr_270fr_170fr_270fr] items-start gap-x-[30px] px-[15px] pt-20 pb-[70px]">
        {/* Künye */}
        <div className="min-w-0">
          <Image
            src="/logo-light.svg"
            alt={KURUM.ad}
            width={200}
            height={89}
            className="block h-[89px] w-auto"
          />
          <p className="mt-5 max-w-[320px] text-base leading-[28px] text-pretty">
            {KURUM.aciklama}
          </p>
          <span className="mt-5 flex gap-[19px]">
            {SOSYAL_HESAPLAR.map((s) => (
              <a
                key={s.ad}
                href={s.href}
                aria-label={s.ad}
                target="_blank"
                rel="noreferrer"
                className="flex size-[35px] items-center justify-center rounded-full bg-ink-navy text-white transition-colors hover:bg-gold hover:text-white"
              >
                <Icon ad={s.ikon} size={15} />
              </a>
            ))}
          </span>
        </div>

        {/* Son haber ve duyurular */}
        <div className="min-w-0">
          <h2 className="mb-[25px] text-[18px] font-bold">Son Haber ve Duyurular</h2>
          <span className="grid text-base leading-[35px]">
            {sonIcerikler.map((i) => (
              <Link
                key={i.slug}
                href={i.tur === "Haber" ? "/haberler" : "/duyurular"}
                className={LISTE_BAGLANTISI}
              >
                <span className="shrink-0 text-amber">›</span>
                {i.baslik}
              </Link>
            ))}
          </span>
        </div>

        {/* Menü */}
        <div className="min-w-0">
          <h2 className="mb-[25px] text-[18px] font-bold">Menü</h2>
          <span className="grid text-base leading-[35px]">
            {FOOTER_MENU.map((m) => (
              <Link
                key={m.ad}
                href={m.href}
                className={LISTE_BAGLANTISI}
              >
                <span className="shrink-0 text-amber">›</span>
                {m.ad}
              </Link>
            ))}
          </span>
        </div>

        {/* İletişim */}
        <div className="min-w-0">
          <h2 className="mb-[25px] text-[18px] font-bold">İletişim</h2>
          <span className="grid gap-2.5 text-base leading-6 break-words">
            <span className="grid grid-cols-[30px_1fr] items-start gap-2.5">
              <Icon ad="konum" size={18} className="text-amber" />
              <span>{KURUM.adres}</span>
            </span>
            <a
              href={KURUM.telefonHref}
              className="grid grid-cols-[30px_1fr] items-center gap-2.5 text-white hover:text-gold"
            >
              <Icon ad="telefon" size={18} className="text-amber" />
              <span>{KURUM.telefon}</span>
            </a>
            <a
              href={`mailto:${KURUM.eposta}`}
              className="grid min-w-0 grid-cols-[30px_1fr] items-center gap-2.5 text-white hover:text-gold"
            >
              <Icon ad="eposta" size={18} className="text-amber" />
              <span>{KURUM.eposta}</span>
            </a>
          </span>
        </div>
      </div>

      {/* Telif şeridi */}
      <div className="bg-ink-navy">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-6 px-[15px] pt-2.5 pb-[25px] text-base text-white">
          <span>Copyrights © {new Date().getFullYear()} {KURUM.uzunAd}.</span>
          <a
            href="https://mandalinajans.com/"
            target="_blank"
            rel="noreferrer"
            title="Mandalin Ajans"
            className="opacity-90 transition-opacity hover:opacity-100"
          >
            <Image src="/mandalin-logo.svg" alt="Mandalin Ajans" width={88} height={27} />
          </a>
        </div>
      </div>
    </footer>
  );
}
