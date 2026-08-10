import { Icon } from "@/components/ui/Icon";
import { KURUM, SOSYAL_HESAPLAR } from "@/lib/data/kurum";

/**
 * Header'ın üstündeki magenta iletişim şeridi.
 *
 * Ölçüler canlı siteden: tam genişlik, 50px yan boşluk, 10px dikey dolgu,
 * 15px metin, 400 ağırlık, öğeler arası 45px. Kenardan kenara uzanır —
 * içerik kapsayıcısına hizalanmaz.
 *
 * Metin rengi saf beyaz değil `#dee2e6`; magenta zemin üzerinde bir tık
 * yumuşak duruyor ve canlıdaki değer bu. Token tablosuna girmedi çünkü
 * yalnızca bu şeritte kullanılıyor.
 */
export function TopBar() {
  return (
    <div className="bg-brand-soft text-[15px] leading-normal font-normal tracking-normal text-[#dee2e6]">
      <div className="flex flex-wrap items-center gap-[45px] px-[50px] py-2.5">
        <a href={KURUM.telefonHref} className="flex items-center gap-2.5 hover:text-gold">
          <Icon ad="telefon" size={16} className="text-gold" />
          {KURUM.telefon}
        </a>

        <a href={`mailto:${KURUM.eposta}`} className="flex items-center gap-2.5 hover:text-gold">
          <Icon ad="eposta" size={16} className="text-gold" />
          {KURUM.eposta}
        </a>

        <span className="flex items-center gap-2.5">
          <Icon ad="konum" size={16} className="text-gold" />
          {KURUM.adres}
        </span>

        <span className="ml-auto flex items-center gap-[14px]">
          {SOSYAL_HESAPLAR.map((s) => (
            <a
              key={s.ad}
              href={s.href}
              aria-label={s.ad}
              target="_blank"
              rel="noreferrer"
              className="hover:text-gold"
            >
              <Icon ad={s.ikon} size={14} />
            </a>
          ))}
        </span>
      </div>
    </div>
  );
}
