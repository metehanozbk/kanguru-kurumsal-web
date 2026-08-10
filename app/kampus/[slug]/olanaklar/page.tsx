import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BolumEtiketi } from "@/components/ui/BolumEtiketi";
import { AKSAN_CUBUK } from "@/lib/renk";
import { KAMPUSLER, kampusBySlug } from "@/lib/data/kampusler";

export function generateStaticParams() {
  return KAMPUSLER.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/kampus/[slug]/olanaklar">): Promise<Metadata> {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  return kampus ? { title: `Olanaklar — ${kampus.ad}` } : {};
}

export default async function KampusOlanaklar({ params }: PageProps<"/kampus/[slug]/olanaklar">) {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  if (!kampus) notFound();

  return (
    <section className="bg-surface">
      <div className="mx-auto max-w-content px-8 py-[88px]">
        <BolumEtiketi className="mb-[18px]">Kampüs Olanakları</BolumEtiketi>
        <h2 className="mb-10 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
          Öğrenme için tasarlanmış alanlar
        </h2>

        <div className="grid grid-cols-4 gap-4">
          {kampus.olanaklar.map((o) => (
            <div key={o.ad} className="kart rounded-xl px-[22px] py-6">
              <span className={`mb-4 block h-[5px] w-[30px] rounded-[3px] ${AKSAN_CUBUK[o.aksan]}`} />
              <span className="block text-[14.5px] font-bold">{o.ad}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
