import { Icon } from "@/components/ui/Icon";
import { KURUM, SOSYAL_HESAPLAR } from "@/lib/data/kurum";

/**
 * Header'ın üstündeki magenta iletişim şeridi.
 *
 * Ölçüler canlı siteden: tam genişlik, 50px yan boşluk, 10px dikey dolgu,
 * 15px metin. Kenardan kenara uzanır — içerik kapsayıcısına hizalanmaz.
 */
export function TopBar() {
  return (
    <div className="bg-brand-soft text-[15px] tracking-[.01em] text-white">
      <div className="flex flex-wrap items-center gap-[30px] px-[50px] py-2.5">
        <a href={KURUM.telefonHref} className="flex items-center gap-[9px] font-bold hover:text-gold">
          <Icon ad="telefon" size={15} className="text-gold" />
          {KURUM.telefon}
        </a>

        <a href={`mailto:${KURUM.eposta}`} className="flex items-center gap-[9px] hover:text-gold">
          <Icon ad="eposta" size={15} className="text-gold" />
          {KURUM.eposta}
        </a>

        <span className="flex items-center gap-[9px]">
          <Icon ad="konum" size={15} className="text-gold" />
          {KURUM.adres}
        </span>

        <span className="ml-auto flex items-center gap-[18px]">
          {SOSYAL_HESAPLAR.map((s) => (
            <a
              key={s.ad}
              href={s.href}
              aria-label={s.ad}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              <Icon ad={s.ikon} size={17} />
            </a>
          ))}
        </span>
      </div>
    </div>
  );
}
