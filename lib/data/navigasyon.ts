import type { MenuOgesi } from "../types";
import { EGITIM_MODELLERI } from "./egitim";
import { KADEMELER } from "./kademeler";
import { KAMPUSLER } from "./kampusler";

/**
 * Ana navigasyon — kademe ve kampüs listeleri **veriden türetilir.**
 *
 * Kademeler ve kampüsler birbirinden bağımsız iki açılır menüdür: yeni bir
 * kampüs eklendiğinde kademe menüsü, yeni bir kademe eklendiğinde kampüs
 * menüsü değişmez. İkisi de elle güncellenmez.
 */

const yasamBecerileri = EGITIM_MODELLERI.find((m) => m.slug === "yasam-becerileri-merkezi");

export const ANA_MENU: MenuOgesi[] = [
  {
    ad: "HAKKIMIZDA",
    href: "/hakkimizda",
    alt: [
      { ad: "VİZYON MİSYON", href: "/hakkimizda/vizyon-misyon" },
      { ad: "KURUMSAL LOGOMUZ", href: "/hakkimizda" },
    ],
  },
  {
    ad: "EĞİTİM",
    href: "/egitim",
    // Önce eğitim modelinin bileşenleri, ardından kademeler. Kademeler canlı
    // sitede olmayan bir kırılım; kendi başına menü öğesiyken buraya taşındı.
    alt: [
      ...EGITIM_MODELLERI.map((m) => ({
        ad: m.ad.toLocaleUpperCase("tr-TR"),
        href: `/egitim#${m.slug}`,
      })),
      ...[...KADEMELER]
        .sort((a, b) => a.sira - b.sira)
        .map((k) => ({ ad: k.ad.toLocaleUpperCase("tr-TR"), href: `/kademe/${k.slug}` })),
    ],
    // İkinci seviye: Yaşam Becerileri Merkezi'nin atölyeleri.
    altAlt: (yasamBecerileri?.atolyeler ?? []).map((a) => ({
      ad: a.toLocaleUpperCase("tr-TR"),
      href: "/egitim#yasam-becerileri-merkezi",
    })),
  },
  {
    ad: "NEDEN KANGURU",
    href: "/neden-kanguru",
    alt: [{ ad: "BAŞARILARIMIZ", href: "/neden-kanguru/basarilarimiz" }],
  },
  {
    ad: "KAMPÜS",
    href: "/kampusler",
    alt: KAMPUSLER.map((k) => ({
      ad: `${k.sehir.toLocaleUpperCase("tr-TR")} — ${k.ad.toLocaleUpperCase("tr-TR")}`,
      href: `/kampus/${k.slug}`,
    })),
  },
  { ad: "DUYURULAR", href: "/duyurular" },
  { ad: "HABERLER", href: "/haberler" },
  {
    ad: "İLETİŞİM",
    href: "/iletisim",
    alt: [
      { ad: "İNSAN KAYNAKLARI", href: "/kariyer" },
      { ad: "FRANCHISE", href: "/franchise" },
    ],
  },
];

/** Footer'daki sade menü — açılır seviyesi yok. */
export const FOOTER_MENU: MenuOgesi[] = [
  { ad: "HAKKIMIZDA", href: "/hakkimizda" },
  { ad: "EĞİTİM", href: "/egitim" },
  { ad: "KAMPÜSLER", href: "/kampusler" },
  { ad: "DUYURULAR", href: "/duyurular" },
  { ad: "HABERLER", href: "/haberler" },
  { ad: "KARİYER", href: "/kariyer" },
  { ad: "İLETİŞİM", href: "/iletisim" },
];

/** Kampüs sayfalarının alt navigasyonu — `/kampus/[slug]` altında route'lanır. */
export const KAMPUS_ALT_MENU = [
  { ad: "Genel Bakış", segment: "" },
  { ad: "Olanaklar", segment: "olanaklar" },
  { ad: "Galeri", segment: "galeri" },
  { ad: "İletişim", segment: "iletisim" },
] as const;
