import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { Placeholder } from "@/components/ui/Placeholder";
import { AKSAN_CUBUK, AKSAN_ZEMIN } from "@/lib/renk";
import { EGITIM_MODELLERI } from "@/lib/data/egitim";
import { KADEMELER, kademeBySlug } from "@/lib/data/kademeler";
import { kampuslerByKademe } from "@/lib/data/kampusler";

/**
 * Kademe sayfası — kampüsten bağımsız bir varlık olarak kendi route'unda.
 * Hangi kampüslerde açık olduğu `kampuslerByKademe` ile tek yönlü türetilir.
 */
export function generateStaticParams() {
  return KADEMELER.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/kademe/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const kademe = kademeBySlug(slug);
  if (!kademe) return {};
  return { title: kademe.ad, description: kademe.ozet };
}

export default async function KademeSayfasi({ params }: PageProps<"/kademe/[slug]">) {
  const { slug } = await params;
  const kademe = kademeBySlug(slug);
  if (!kademe) notFound();

  const kampusler = kampuslerByKademe(kademe.slug);

  return (
    <>
      <section className="border-b border-line bg-card">
        <div className="mx-auto grid max-w-content grid-cols-2 items-center gap-16 px-8 pt-20 pb-[72px]">
          <div>
            <Link
              href="/egitim"
              className="mb-[22px] inline-flex text-xs font-bold tracking-[.06em] text-faint hover:text-brand"
            >
              ← TÜM KADEMELER
            </Link>
            <BolumEtiketi className="mb-4">Kademe</BolumEtiketi>
            <h1 className="mb-4 text-5xl leading-[1.1] font-extrabold tracking-[-.025em]">
              {kademe.ad}
            </h1>
            <span
              className={`mb-[18px] inline-block rounded-md px-3.5 py-2 text-[11.5px] font-extrabold tracking-[.04em] ${AKSAN_ZEMIN[kademe.aksan]}`}
            >
              {kademe.aralik.toLocaleUpperCase("tr-TR")}
            </span>
            <p className="max-w-[480px] text-base leading-[1.7] text-pretty text-muted">
              {kademe.ozet}
            </p>
          </div>

          <Placeholder
            not={`${kademe.ad.toLocaleLowerCase("tr-TR")} fotoğrafı — 1100×880`}
            className="h-[400px] rounded-2xl border border-line"
          />
        </div>
      </section>

      {/* Bu kademede uygulanan model bileşenleri */}
      <section className="bg-surface">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Program</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            Bu kademede uygulanan bileşenler
          </h2>
          <div className="grid grid-cols-3 gap-5">
            {EGITIM_MODELLERI.map((m) => (
              <Link key={m.slug} href={`/egitim#${m.slug}`} className="kart rounded-xl px-[26px] py-7">
                <span className={`mb-4 block h-[5px] w-[30px] rounded-[3px] ${AKSAN_CUBUK[m.aksan]}`} />
                <span className="mb-2.5 block text-[18px] font-extrabold">{m.ad}</span>
                <span className="block text-sm leading-[1.7] text-muted">{m.metin}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Bu kademenin açık olduğu kampüsler */}
      <section className="border-t border-line bg-card">
        <div className="mx-auto max-w-content px-8 py-[88px]">
          <BolumEtiketi className="mb-[18px]">Kampüsler</BolumEtiketi>
          <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
            {kademe.ad} hangi kampüslerde var?
          </h2>

          {kampusler.length > 0 ? (
            <div className="grid grid-cols-3 gap-5">
              {kampusler.map((c) => (
                <Link key={c.slug} href={`/kampus/${c.slug}`} className="kart rounded-xl px-[26px] py-7">
                  <span className="mb-2 block text-[10.5px] font-extrabold tracking-[.16em] text-brand uppercase">
                    {c.sehir}
                  </span>
                  <span className="mb-2.5 block text-[19px] font-extrabold tracking-[-.01em]">
                    {c.ad}
                  </span>
                  <span className="mb-3.5 block text-[13px] leading-[1.55] text-faint">
                    {c.adres}
                  </span>
                  <span className="inline-flex text-xs font-extrabold tracking-[.06em] text-brand">
                    KAMPÜSÜ İNCELE →
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <p className="text-[15px] text-muted">
              Bu kademe henüz hiçbir kampüste açılmadı.{" "}
              <Link href="/iletisim" className="font-semibold text-brand">
                Bize ulaşın
              </Link>
              , planlarımızı paylaşalım.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
