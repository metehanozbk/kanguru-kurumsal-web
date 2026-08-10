import Link from "next/link";
import { notFound } from "next/navigation";
import { KampusAltNav } from "@/components/kampus/KampusAltNav";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { Placeholder } from "@/components/ui/Placeholder";
import { AKSAN_ZEMIN } from "@/lib/renk";
import { kademeBySlug } from "@/lib/data/kademeler";
import { KAMPUSLER, kampusBySlug } from "@/lib/data/kampusler";

/** Kampüs sayfaları build sırasında üretilir — liste veri dosyasından gelir. */
export function generateStaticParams() {
  return KAMPUSLER.map((k) => ({ slug: k.slug }));
}

/**
 * Kampüs kabuğu: hero + alt navigasyon. Alt sayfalar (`page.tsx`,
 * `olanaklar`, `galeri`, `iletisim`) yalnızca kendi bölümünü render eder.
 */
export default async function KampusLayout({ children, params }: LayoutProps<"/kampus/[slug]">) {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  if (!kampus) notFound();

  const kademeler = kampus.kademeSluglari
    .map((s) => kademeBySlug(s))
    .filter((k) => k !== undefined);

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-content grid-cols-2 items-center gap-16 px-8 pt-20 pb-[72px]">
          <div>
            <Link
              href="/kampusler"
              className="mb-[22px] inline-flex text-xs font-bold tracking-[.06em] text-faint hover:text-brand"
            >
              ← TÜM KAMPÜSLER
            </Link>
            <BolumEtiketi className="mb-4">{kampus.sehir}</BolumEtiketi>
            <h1 className="mb-[18px] text-5xl leading-[1.1] font-extrabold tracking-[-.025em]">
              {kampus.ad}
            </h1>
            <p className="mb-[26px] max-w-[480px] text-base leading-[1.7] text-pretty text-muted">
              {kampus.sehir} {kampus.ad}; Genel Müdürlüğün belirlediği akademik model ve kalite
              standardıyla {kademeler.length} kademede eğitim verir.
            </p>

            <div className="mb-[30px] flex flex-wrap gap-1.5">
              {kademeler.map((k) => (
                <Link
                  key={k.slug}
                  href={`/kademe/${k.slug}`}
                  className={`rounded-md px-3.5 py-2 text-[11.5px] font-extrabold tracking-[.04em] ${AKSAN_ZEMIN[k.aksan]} hover:opacity-90`}
                >
                  {k.ad.toLocaleUpperCase("tr-TR")}
                </Link>
              ))}
            </div>

            <div className="flex flex-wrap gap-[13px]">
              <Link
                href={`/kampus/${kampus.slug}/iletisim`}
                className="rounded-[7px] bg-brand px-7 py-4 text-[13px] font-extrabold tracking-[.04em] text-white hover:text-white hover:opacity-90"
              >
                ÖN KAYIT
              </Link>
              <a
                href="tel:4442014"
                className="rounded-[7px] border-[1.5px] border-line-soft px-7 py-4 text-[13px] font-extrabold tracking-[.04em] hover:border-brand"
              >
                {kampus.telefon}
              </a>
            </div>
          </div>

          <Placeholder
            not="kampüs binası fotoğrafı — 1100×880"
            className="h-[400px] rounded-2xl border border-line"
          />
        </div>
      </section>

      <KampusAltNav slug={kampus.slug} />

      {children}
    </>
  );
}
