import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Placeholder } from "@/components/ui/Placeholder";
import { KAMPUSLER, kampusBySlug } from "@/lib/data/kampusler";

export function generateStaticParams() {
  return KAMPUSLER.map((k) => ({ slug: k.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/kampus/[slug]/galeri">): Promise<Metadata> {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  return kampus ? { title: `Galeri — ${kampus.ad}` } : {};
}

export default async function KampusGaleri({ params }: PageProps<"/kampus/[slug]/galeri">) {
  const { slug } = await params;
  const kampus = kampusBySlug(slug);
  if (!kampus) notFound();

  return (
    <section className="bg-card">
      <div className="mx-auto max-w-content px-8 py-[88px]">
        <h2 className="mb-9 text-[38px] leading-[1.15] font-extrabold tracking-[-.02em]">
          Kampüsten Kareler
        </h2>
        <div className="grid grid-cols-3 gap-4">
          {kampus.galeri.map((g) => (
            <Placeholder key={g} not={g} className="h-[220px] rounded-xl border border-line" />
          ))}
        </div>
      </div>
    </section>
  );
}
