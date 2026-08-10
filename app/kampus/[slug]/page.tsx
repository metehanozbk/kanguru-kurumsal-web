import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { AKSAN_CUBUK } from "@/lib/renk";
import { kademeBySlug } from "@/lib/data/kademeler";
import { kampusBySlug } from "@/lib/data/kampusler";

export async function generateMetadata({
  params,
}: PageProps<"/kampus/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  if (!kampus) return {};
  return {
    title: `${kampus.ad} — ${kampus.sehir}`,
    description: `Kanguru Okulları ${kampus.sehir} ${kampus.ad}: adres, kademeler, olanaklar ve ön kayıt.`,
  };
}

export default async function KampusGenelBakis({ params }: PageProps<"/kampus/[slug]">) {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  if (!kampus) notFound();

  const kademeler = kampus.kademeSluglari
    .map((s) => kademeBySlug(s))
    .filter((k) => k !== undefined);

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-content px-8 py-[88px]">
        <BolumEtiketi className="mb-[18px]">Bu Kampüste</BolumEtiketi>
        <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
          Açık kademeler
        </h2>

        <div className="mb-16 grid grid-cols-3 gap-5">
          {kademeler.map((k) => (
            <Link key={k.slug} href={`/kademe/${k.slug}`} className="kart rounded-xl px-[22px] py-6">
              <span className={`mb-4 block h-[5px] w-[30px] rounded-[3px] ${AKSAN_CUBUK[k.aksan]}`} />
              <span className="mb-1.5 block text-[19px] font-extrabold tracking-[-.01em]">
                {k.ad}
              </span>
              <span className="mb-3 block text-[13px] font-bold text-faint">{k.aralik}</span>
              <span className="block text-sm leading-[1.7] text-muted">{k.ozet}</span>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-5">
          <div className="kart rounded-2xl px-9 pt-[38px] pb-10">
            <h3 className="mb-[22px] text-2xl font-extrabold tracking-[-.01em]">Kısa Künye</h3>
            <div className="grid gap-4 text-[14.5px] leading-[1.6] text-muted">
              <span>
                <strong className="text-ink">Şehir:</strong> {kampus.sehir}
              </span>
              <span>
                <strong className="text-ink">Bölge:</strong> {kampus.bolge}
              </span>
              <span>
                <strong className="text-ink">Adres:</strong> {kampus.adres}
              </span>
              <span>
                <strong className="text-ink">Telefon:</strong> {kampus.telefon}
              </span>
            </div>
          </div>

          <div className="kart rounded-2xl px-9 pt-[38px] pb-10">
            <h3 className="mb-2.5 text-2xl font-extrabold tracking-[-.01em]">Kampüsü Keşfedin</h3>
            <p className="mb-6 text-sm leading-[1.6] text-faint">
              Olanakları inceleyin, kampüsten kareleri görün ya da doğrudan ön kayıt bırakın.
            </p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href={`/kampus/${kampus.slug}/olanaklar`}
                className="rounded-[7px] border border-line-soft px-5 py-3 text-[12.5px] font-bold hover:border-brand"
              >
                Olanaklar
              </Link>
              <Link
                href={`/kampus/${kampus.slug}/galeri`}
                className="rounded-[7px] border border-line-soft px-5 py-3 text-[12.5px] font-bold hover:border-brand"
              >
                Galeri
              </Link>
              <Link
                href={`/kampus/${kampus.slug}/iletisim`}
                className="rounded-[7px] bg-brand px-5 py-3 text-[12.5px] font-bold text-white hover:text-white hover:opacity-90"
              >
                Ön Kayıt
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
